"""SmartPlay 本机直连 + 按需 FFmpeg HLS 转码插件 v2.0.0.

策略:
- 原生可播格式 (H.264 / VP9 / AV1 MP4/WebM/MOV/OGV): HTTP Range 直出 (零 FFmpeg、零 CPU、秒开).
- HEVC / H.265 MP4/MOV: 同时提供 [HEVC] 直链 (支持硬解的手机/Safari 直连) 与 [转码] HLS (不支持的浏览器无缝播放).
- 非原生容器 (MKV / AVI / WMV / TS / FLV / RMVB / MPG 等): 同时提供 [直链] (供外部播放器) 与 [转码] HLS (网页内直接播).
- .strm 文件: 自动解析 HTTP/HTTPS 或 .m3u8 直链.
- 所有外部播放开关、FFmpeg 路径、缓存目录、音量增益均可在 Amane 插件设置页自由调整.
"""

from __future__ import annotations

import asyncio
import contextlib
import hashlib
import logging
import math
import mimetypes
import os
import re
import secrets
import shutil
import struct
import subprocess
import time
from dataclasses import dataclass, field
from pathlib import Path
from urllib.parse import urlparse

from pydantic import BaseModel, ConfigDict, Field

try:
    from amane.plugin import (  # type: ignore[import-not-found]
        FailureReason,
        FilePlaybackTarget,
        HlsLocator,
        HlsPlaybackTarget,
        HlsPlaylist,
        PlaybackMediaFile,
        PlaybackOffer,
        PlaybackPlugin,
        PlaybackProvider,
        PlaybackQuery,
        PluginContext,
        SourceCapability,
        SourceDescriptor,
        SourceError,
        SubtitleTrack,
        UpstreamPlaybackTarget,
    )
except ImportError:  # pragma: no cover
    from amane.net.errors import FailureReason, SourceError  # type: ignore[no-redef]
    from amane.plugins.api import (  # type: ignore[no-redef]
        FilePlaybackTarget,
        HlsLocator,
        HlsPlaybackTarget,
        HlsPlaylist,
        PlaybackMediaFile,
        PlaybackOffer,
        PlaybackPlugin,
        PlaybackProvider,
        PlaybackQuery,
        PluginContext,
        SubtitleTrack,
        UpstreamPlaybackTarget,
    )
    from amane.plugins.models import (  # type: ignore[no-redef]
        SourceCapability,
        SourceDescriptor,
    )

logger = logging.getLogger(__name__)

SOURCE_ID = "local.smartplay"
HLS_CONTENT_TYPE = "application/vnd.apple.mpegurl"

NATIVE_TYPES: dict[str, str] = {
    ".mp4": "video/mp4",
    ".m4v": "video/mp4",
    ".webm": "video/webm",
    ".mov": "video/quicktime",
    ".ogv": "video/ogg",
}

EXTERNAL_TYPES: dict[str, str] = {
    ".mkv": "video/x-matroska",
    ".avi": "video/x-msvideo",
    ".wmv": "video/x-ms-wmv",
    ".ts": "video/mp2t",
    ".m2ts": "video/mp2t",
    ".flv": "video/x-flv",
    ".rmvb": "application/vnd.rn-realmedia-vbr",
    ".rm": "application/vnd.rn-realmedia",
    ".mpg": "video/mpeg",
    ".mpeg": "video/mpeg",
    ".vob": "video/mpeg",
    ".asf": "video/x-ms-asf",
    ".3gp": "video/3gpp",
}

SUBTITLE_TYPES: dict[str, str] = {
    ".srt": "application/x-subrip",
    ".vtt": "text/vtt",
    ".ass": "text/x-ssa",
    ".ssa": "text/x-ssa",
}

HEVC_VIDEO_FOURCCS = frozenset({"hev1", "hvc1", "hevc", "dvh1", "dvhe"})
OTHER_BAD_VIDEO_FOURCCS = frozenset({"av1x", "mp4v", "xvid", "divx", "wmv1", "wmv2", "wmv3", "vc-1"})
NON_NATIVE_AUDIO_FOURCCS = frozenset({"ac-3", "ec-3", "dtsc", "dtse", "dtsh", "dtsl", "dts ", "mlpa", "alac", "wma1", "wma2"})

SEGMENT_SECONDS = 2.0
INIT_NAME = "init.mp4"
RUN_PLAYLIST = "run.m3u8"
SEGMENT_PATTERN = re.compile(r"^seg(\d{5})\.m4s$")
LOOPBACK = "127.0.0.1"
REQUEST_TIMEOUT_SECONDS = 15.0
WAIT_SEGMENT_SECONDS = 12.0
PROBE_TIMEOUT_SECONDS = 15.0
KILL_AFTER_IDLE_SECONDS = 45.0
SWEEP_SECONDS = 15.0
COVER_LOOKAHEAD_SEGMENTS = 10
MAX_SESSIONS = 2
READ_CHUNK = 262144
NO_WINDOW = getattr(subprocess, "CREATE_NO_WINDOW", 0)

_DURATION_RE = re.compile(r"Duration:\s*(\d+):(\d{2}):(\d{2}(?:\.\d+)?)")
_SIZE_RE = re.compile(r",\s*(\d{2,5})x(\d{2,5})[\s,\[]")
_FPS_RE = re.compile(r"(\d+(?:\.\d+)?)\s*fps")
_VIDEO_RE = re.compile(r"Stream #\d+:\d+[^:]*:\s*Video:\s*([A-Za-z0-9_]+)")
_AUDIO_RE = re.compile(r"Stream #\d+:\d+[^:]*:\s*Audio:\s*([A-Za-z0-9_]+)")


class PluginSettings(BaseModel):
    model_config = ConfigDict(extra="ignore")

    show_external_button: bool = Field(
        default=True,
        title="显示「外部播放」按钮",
        description="开启后在作品封面播放菜单中显示「外部播放」按钮（PotPlayer / VLC / MX Player / 复制直链）",
    )
    enable_ffmpeg_hls: bool = Field(
        default=True,
        title="启用 FFmpeg 实时转码（MKV / H.265 网页直播）",
        description="开启后，当当前设备无法原生解码 MKV 或 H.265/HEVC 时，点击「完整视频」自动走 FFmpeg 转码并在浏览器内播放",
    )
    expose_external_formats: bool = Field(
        default=True,
        title="为非原生格式提供直链（供外部播放器调用）",
        description="开启后 MKV/AVI/WMV/TS 等文件仍提供原始 HTTP Range 直链，供外部播放器无损播放",
    )
    enable_strm: bool = Field(
        default=True,
        title="支持 .strm 文件",
        description="自动解析 .strm 文件内的 HTTP/HTTPS 或 .m3u8 直链",
    )
    ffmpeg_path: str = Field(
        default="",
        title="FFmpeg 路径（留空自动查找）",
        description="留空自动在 D:\\Amane\\ffmpeg\\ffmpeg.exe、插件目录 bin/、系统 PATH 中查找",
    )
    transcode_cache_dir: str = Field(
        default=r"D:\Amane\transcode",
        title="转码缓存目录",
        description="默认放在 D 盘，不占 C 盘空间",
    )
    crf: int = Field(
        default=22,
        ge=14,
        le=35,
        title="转码画质 (CRF)",
        description="越小越清晰（推荐 20-23）",
    )
    audio_boost_db: int = Field(
        default=3,
        ge=-6,
        le=12,
        title="转码音量增益 (dB)",
        description="仅影响 FFmpeg 转码流；带限幅防破音，0 表示不增益",
    )
    idle_timeout: int = Field(
        default=180,
        ge=30,
        le=3600,
        title="转码缓存保留 (秒)",
        description="停播超过该时间后自动删除 D 盘临时分片",
    )


# ---------------------------------------------------------------------------
# MP4/MOV FourCC fast scanner (pure Python, < 1ms, zero external deps)
# ---------------------------------------------------------------------------


def _read_mp4_fourccs(path: Path) -> set[str]:
    codecs: set[str] = set()
    try:
        size = path.stat().st_size
        with path.open("rb") as fh:
            def read_hdr(pos: int) -> tuple[str, int, int] | None:
                if pos + 8 > size:
                    return None
                fh.seek(pos)
                hdr = fh.read(16)
                if len(hdr) < 8:
                    return None
                box_size = struct.unpack(">I", hdr[:4])[0]
                btype = hdr[4:8].decode("ascii", "ignore")
                hdr_len = 8
                if box_size == 1 and len(hdr) >= 16:
                    box_size = struct.unpack(">Q", hdr[8:16])[0]
                    hdr_len = 16
                elif box_size == 0:
                    box_size = size - pos
                if box_size < hdr_len:
                    return None
                return btype, pos + hdr_len, pos + box_size

            def scan(start: int, end: int, depth: int = 0) -> None:
                if depth > 8:
                    return
                pos = start
                while pos + 8 <= end:
                    info = read_hdr(pos)
                    if info is None:
                        break
                    btype, data_start, box_end = info
                    if box_end > end:
                        break
                    if btype in {"moov", "trak", "mdia", "minf", "stbl"}:
                        scan(data_start, box_end, depth + 1)
                    elif btype == "stsd" and data_start + 8 <= box_end:
                        epos = data_start + 8
                        while epos + 8 <= box_end:
                            einfo = read_hdr(epos)
                            if einfo is None:
                                break
                            etype, _, eend = einfo
                            if eend > box_end:
                                break
                            codecs.add(etype.lower())
                            epos = eend
                    pos = box_end

            scan(0, size)
    except OSError:
        return set()
    return codecs


def _classify_mp4(path: Path) -> str:
    """Return 'native', 'hevc', or 'compat'."""
    fourccs = _read_mp4_fourccs(path)
    if fourccs & OTHER_BAD_VIDEO_FOURCCS or fourccs & NON_NATIVE_AUDIO_FOURCCS:
        return "compat"
    if fourccs & HEVC_VIDEO_FOURCCS:
        return "hevc"
    return "native"


def _scan_subtitles(video_path: Path) -> list[SubtitleTrack]:
    tracks: list[SubtitleTrack] = []
    stem = video_path.stem.casefold()
    parent = video_path.parent
    try:
        entries = sorted(parent.iterdir(), key=lambda p: p.name.casefold())
    except OSError:
        return tracks
    idx = 0
    for entry in entries:
        if not entry.is_file():
            continue
        suffix = entry.suffix.casefold()
        if suffix not in SUBTITLE_TYPES:
            continue
        entry_stem = entry.stem.casefold()
        if entry_stem != stem and not entry_stem.startswith(stem + "."):
            continue
        label = entry.name
        lang = None
        if entry_stem.startswith(stem + "."):
            tail = entry.stem[len(video_path.stem) + 1 :]
            if tail:
                lang = tail
                label = f"{tail} ({suffix.lstrip('.')})"
        tracks.append(SubtitleTrack(id=f"s{idx}", label=label, language=lang, content_type=SUBTITLE_TYPES[suffix]))
        idx += 1
    return tracks


def _read_strm_url(path: Path) -> str | None:
    try:
        text = path.read_text(encoding="utf-8", errors="replace")
    except OSError:
        return None
    for line in text.splitlines():
        candidate = line.strip()
        if not candidate or candidate.startswith("#"):
            continue
        parsed = urlparse(candidate)
        if parsed.scheme in {"http", "https"} and parsed.netloc:
            return candidate
    return None


def _guess_stream_mime(url: str) -> str:
    path = urlparse(url).path
    suffix = Path(path).suffix.casefold()
    if suffix in NATIVE_TYPES:
        return NATIVE_TYPES[suffix]
    if suffix in EXTERNAL_TYPES:
        return EXTERNAL_TYPES[suffix]
    if suffix == ".m3u8":
        return HLS_CONTENT_TYPE
    guessed, _ = mimetypes.guess_type(path)
    return guessed or "video/mp4"


# ---------------------------------------------------------------------------
# FFmpeg discovery, probe & lightweight fMP4 HLS loopback server
# ---------------------------------------------------------------------------


def _find_ffmpeg(settings: PluginSettings, data_dir: Path | None) -> Path | None:
    candidates: list[Path] = []
    if settings.ffmpeg_path.strip():
        p = Path(settings.ffmpeg_path.strip().strip('"'))
        if p.is_dir():
            p = p / ("ffmpeg.exe" if os.name == "nt" else "ffmpeg")
        candidates.append(p)
    binary = "ffmpeg.exe" if os.name == "nt" else "ffmpeg"
    candidates.append(Path(r"D:\Amane\ffmpeg") / binary)
    if data_dir is not None:
        candidates.append(data_dir / "bin" / binary)
    found = shutil.which("ffmpeg")
    if found:
        candidates.append(Path(found))
    candidates.append(Path(r"C:\ffmpeg\bin") / binary)
    for c in candidates:
        if c.is_file():
            return c
    return None


@dataclass(frozen=True)
class MediaInfo:
    duration: float
    width: int | None = None
    height: int | None = None
    fps: float | None = None
    has_audio: bool = True


_MEDIA_CACHE: dict[tuple[str, int, int], MediaInfo] = {}


def _probe_media(ffmpeg: Path, path: Path) -> MediaInfo | None:
    try:
        st = path.stat()
        key = (str(path), int(st.st_mtime), st.st_size)
    except OSError:
        return None
    if key in _MEDIA_CACHE:
        return _MEDIA_CACHE[key]
    try:
        res = subprocess.run(
            [str(ffmpeg), "-hide_banner", "-nostdin", "-loglevel", "info", "-i", str(path)],
            capture_output=True,
            timeout=PROBE_TIMEOUT_SECONDS,
            creationflags=NO_WINDOW,
            check=False,
        )
    except (OSError, subprocess.SubprocessError):
        return None
    text = res.stderr.decode("utf-8", "replace")
    dm = _DURATION_RE.search(text)
    if not dm:
        return None
    duration = int(dm.group(1)) * 3600 + int(dm.group(2)) * 60 + float(dm.group(3))
    width = height = None
    fps = None
    has_audio = bool(_AUDIO_RE.search(text))
    for line in text.splitlines():
        if _VIDEO_RE.search(line) and "attached pic" not in line:
            sm = _SIZE_RE.search(line)
            if sm:
                width, height = int(sm.group(1)), int(sm.group(2))
            fm = _FPS_RE.search(line)
            if fm:
                fps = float(fm.group(1))
            break
    info = MediaInfo(duration=duration, width=width, height=height, fps=fps, has_audio=has_audio)
    if len(_MEDIA_CACHE) > 256:
        _MEDIA_CACHE.clear()
    _MEDIA_CACHE[key] = info
    return info


def _parse_range(header: str, size: int) -> tuple[int, int] | None:
    if not header.lower().startswith("bytes="):
        return None
    spec = header[6:].strip()
    if "," in spec or "-" not in spec:
        return None
    a, b = spec.split("-", 1)
    try:
        if a == "":
            length = int(b)
            if length <= 0:
                return None
            return max(0, size - length), size - 1
        start = int(a)
        end = size - 1 if b == "" else min(int(b), size - 1)
        if start < 0 or start > end or start >= size:
            return None
        return start, end
    except ValueError:
        return None


def _track_timescales(init_path: Path) -> dict[int, int]:
    """Read track_id -> timescale from fMP4 init.mp4 (moov/trak/tkhd + mdia/mdhd)."""
    result: dict[int, int] = {}
    try:
        data = init_path.read_bytes()
    except OSError:
        return result

    def iter_boxes(buf: bytes, start: int, end: int):
        pos = start
        while pos + 8 <= end:
            sz = struct.unpack(">I", buf[pos : pos + 4])[0]
            kind = buf[pos + 4 : pos + 8]
            hlen = 8
            if sz == 1 and pos + 16 <= end:
                sz = struct.unpack(">Q", buf[pos + 8 : pos + 16])[0]
                hlen = 16
            elif sz == 0:
                sz = end - pos
            if sz < hlen or pos + sz > end:
                return
            yield kind, pos + hlen, pos + sz
            pos += sz

    for k, ds, de in iter_boxes(data, 0, len(data)):
        if k != b"moov":
            continue
        for tk, tds, tde in iter_boxes(data, ds, de):
            if tk != b"trak":
                continue
            tid = None
            tscale = None
            for ck, cds, cde in iter_boxes(data, tds, tde):
                if ck == b"tkhd" and cds + 24 <= cde:
                    ver = data[cds]
                    off = cds + (20 if ver == 1 else 12)
                    if off + 4 <= cde:
                        tid = struct.unpack(">I", data[off : off + 4])[0]
                elif ck == b"mdia":
                    for mk, mds, mde in iter_boxes(data, cds, cde):
                        if mk == b"mdhd" and mds + 24 <= mde:
                            ver = data[mds]
                            off = mds + (20 if ver == 1 else 12)
                            if off + 4 <= mde:
                                tscale = struct.unpack(">I", data[off : off + 4])[0]
            if tid and tscale:
                result[tid] = tscale
    return result


def _first_tfdt(path: Path) -> tuple[int, int] | None:
    try:
        data = path.read_bytes()
    except OSError:
        return None
    pos = 0
    end = len(data)
    while pos + 8 <= end:
        sz = struct.unpack(">I", data[pos : pos + 4])[0]
        kind = data[pos + 4 : pos + 8]
        if sz < 8 or pos + sz > end:
            break
        if kind == b"moof":
            mpos = pos + 8
            mend = pos + sz
            while mpos + 8 <= mend:
                msz = struct.unpack(">I", data[mpos : mpos + 4])[0]
                mk = data[mpos + 4 : mpos + 8]
                if msz < 8 or mpos + msz > mend:
                    break
                if mk == b"traf":
                    tid = None
                    tfdt_val = None
                    tpos = mpos + 8
                    tend = mpos + msz
                    while tpos + 8 <= tend:
                        tsz = struct.unpack(">I", data[tpos : tpos + 4])[0]
                        tk = data[tpos + 4 : tpos + 8]
                        if tsz < 8 or tpos + tsz > tend:
                            break
                        if tk == b"tfhd" and tpos + 16 <= tend:
                            tid = struct.unpack(">I", data[tpos + 12 : tpos + 16])[0]
                        elif tk == b"tfdt" and tpos + 16 <= tend:
                            ver = data[tpos + 8]
                            if ver == 1 and tpos + 20 <= tend:
                                tfdt_val = struct.unpack(">Q", data[tpos + 12 : tpos + 20])[0]
                            else:
                                tfdt_val = struct.unpack(">I", data[tpos + 12 : tpos + 16])[0]
                        tpos += tsz
                    if tid is not None and tfdt_val is not None:
                        return tid, tfdt_val
                mpos += msz
        pos += sz
    return None


def _shift_fragment(path: Path, shift_sec: float, timescales: dict[int, int]) -> None:
    data = bytearray(path.read_bytes())
    pos = 0
    end = len(data)
    changed = False
    while pos + 8 <= end:
        sz = struct.unpack(">I", data[pos : pos + 4])[0]
        kind = bytes(data[pos + 4 : pos + 8])
        if sz < 8 or pos + sz > end:
            break
        if kind == b"moof":
            mpos = pos + 8
            mend = pos + sz
            while mpos + 8 <= mend:
                msz = struct.unpack(">I", data[mpos : mpos + 4])[0]
                mk = bytes(data[mpos + 4 : mpos + 8])
                if msz < 8 or mpos + msz > mend:
                    break
                if mk == b"traf":
                    tid = None
                    tfdt_off = None
                    tfdt_ver = 0
                    tpos = mpos + 8
                    tend = mpos + msz
                    while tpos + 8 <= tend:
                        tsz = struct.unpack(">I", data[tpos : tpos + 4])[0]
                        tk = bytes(data[tpos + 4 : tpos + 8])
                        if tsz < 8 or tpos + tsz > tend:
                            break
                        if tk == b"tfhd" and tpos + 16 <= tend:
                            tid = struct.unpack(">I", data[tpos + 12 : tpos + 16])[0]
                        elif tk == b"tfdt" and tpos + 16 <= tend:
                            tfdt_ver = data[tpos + 8]
                            tfdt_off = tpos + 12
                        tpos += tsz
                    if tid in timescales and tfdt_off is not None:
                        delta = int(round(shift_sec * timescales[tid]))
                        if tfdt_ver == 1 and tfdt_off + 8 <= tend:
                            cur = struct.unpack(">Q", data[tfdt_off : tfdt_off + 8])[0]
                            struct.pack_into(">Q", data, tfdt_off, max(0, cur + delta))
                            changed = True
                        elif tfdt_off + 4 <= tend:
                            cur = struct.unpack(">I", data[tfdt_off : tfdt_off + 4])[0]
                            struct.pack_into(">I", data, tfdt_off, max(0, min(0xFFFFFFFF, cur + delta)))
                            changed = True
                mpos += msz
        pos += sz
    if changed:
        tmp = path.with_suffix(".m4s.tmp")
        tmp.write_bytes(data)
        tmp.replace(path)


@dataclass
class HlsSession:
    key: str
    source_path: Path
    ffmpeg: Path
    info: MediaInfo
    directory: Path
    settings: PluginSettings
    seg_seconds: float
    total: int
    process: subprocess.Popen[bytes] | None = None
    encoder_start: int = 0
    desired: int | None = None
    last_access: float = field(default_factory=time.monotonic)
    produced: set[int] = field(default_factory=set)
    patched: set[int] = field(default_factory=set)
    timescales: dict[int, int] = field(default_factory=dict)
    lock: asyncio.Lock = field(default_factory=asyncio.Lock)
    stopped: bool = False

    def touch(self) -> None:
        self.last_access = time.monotonic()

    def alive(self) -> bool:
        return self.process is not None and self.process.poll() is None

    def produced_max(self) -> int:
        return max(self.produced) if self.produced else -1

    def segment_path(self, index: int) -> Path:
        return self.directory / f"seg{index:05d}.m4s"

    def covers(self, index: int) -> bool:
        if not self.alive():
            return False
        if index < self.encoder_start:
            return False
        pmax = max(self.produced_max(), self.encoder_start)
        return index <= pmax + COVER_LOOKAHEAD_SEGMENTS

    def refresh_produced(self) -> None:
        run = self.directory / RUN_PLAYLIST
        if not run.is_file():
            return
        try:
            text = run.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            return
        for line in text.splitlines():
            m = SEGMENT_PATTERN.fullmatch(line.strip())
            if m:
                idx = int(m.group(1))
                p = self.segment_path(idx)
                if p.is_file() and p.stat().st_size > 0:
                    self.produced.add(idx)

    def playlist_text(self) -> str:
        target_dur = max(1, math.ceil(self.seg_seconds))
        lines = [
            "#EXTM3U",
            "#EXT-X-VERSION:7",
            f"#EXT-X-TARGETDURATION:{target_dur}",
            "#EXT-X-MEDIA-SEQUENCE:0",
            "#EXT-X-PLAYLIST-TYPE:VOD",
            "#EXT-X-INDEPENDENT-SEGMENTS",
            f'#EXT-X-MAP:URI="{INIT_NAME}"',
        ]
        for i in range(self.total):
            rem = self.info.duration - i * self.seg_seconds
            dur = self.seg_seconds if i < self.total - 1 else max(0.1, min(self.seg_seconds, rem))
            lines.append(f"#EXTINF:{dur:.6f},")
            lines.append(f"seg{i:05d}.m4s")
        lines.append("#EXT-X-ENDLIST")
        return "\n".join(lines) + "\n"

    def master_text(self) -> str:
        audio_codec = ",mp4a.40.2" if self.info.has_audio else ""
        res = f",RESOLUTION={self.info.width}x{self.info.height}" if self.info.width and self.info.height else ""
        return (
            "#EXTM3U\n"
            "#EXT-X-VERSION:7\n"
            "#EXT-X-INDEPENDENT-SEGMENTS\n"
            f'#EXT-X-STREAM-INF:BANDWIDTH=3500000,AVERAGE-BANDWIDTH=2500000{res},CODECS="avc1.640028{audio_codec}"\n'
            "stream.m3u8\n"
        )

    def make_command(self, start_index: int) -> list[str]:
        cmd = [
            str(self.ffmpeg),
            "-hide_banner",
            "-nostdin",
            "-loglevel",
            "error",
            "-y",
            "-probesize",
            "2000000",
            "-analyzeduration",
            "2000000",
        ]
        if start_index > 0:
            seek_to = start_index * self.seg_seconds
            cmd += ["-ss", f"{seek_to:.6f}"]
        cmd += [
            "-i",
            str(self.source_path),
            "-map",
            "0:V:0",
            "-map",
            "0:a:0?",
            "-sn",
            "-dn",
            "-c:v",
            "libx264",
            "-preset",
            "veryfast",
            "-crf",
            str(self.settings.crf),
            "-pix_fmt",
            "yuv420p",
            "-force_key_frames",
            f"expr:gte(t,n_forced*{self.seg_seconds:.6f})",
            "-sc_threshold",
            "0",
        ]
        if self.info.has_audio:
            af_parts = []
            if self.settings.audio_boost_db != 0:
                af_parts.append(f"volume={self.settings.audio_boost_db}dB")
                af_parts.append("alimiter=limit=0.95")
            if af_parts:
                cmd += ["-af", ",".join(af_parts)]
            cmd += ["-c:a", "aac", "-b:a", "192k", "-ac", "2", "-ar", "48000"]
        cmd += [
            "-f",
            "hls",
            "-hls_time",
            f"{self.seg_seconds:.6f}",
            "-hls_list_size",
            "0",
            "-hls_playlist_type",
            "event",
            "-hls_segment_type",
            "fmp4",
            "-hls_fmp4_init_filename",
            INIT_NAME,
            "-hls_flags",
            "independent_segments",
            "-start_number",
            str(start_index),
            "-hls_segment_filename",
            "seg%05d.m4s",
            RUN_PLAYLIST,
        ]
        return cmd


class TranscodeServer:
    def __init__(self) -> None:
        self._server: asyncio.Server | None = None
        self._port: int = 0
        self._sessions: dict[str, HlsSession] = {}
        self._tokens: dict[str, str] = {}
        self._sweeper: asyncio.Task[None] | None = None
        self._start_lock = asyncio.Lock()

    async def ensure_started(self) -> int:
        if self._server is not None and self._port:
            return self._port
        async with self._start_lock:
            if self._server is not None and self._port:
                return self._port
            self._server = await asyncio.start_server(self._handle, LOOPBACK, 0)
            sock = self._server.sockets[0]
            self._port = int(sock.getsockname()[1])
            self._sweeper = asyncio.create_task(self._sweep())
            return self._port

    def _stop_proc(self, sess: HlsSession) -> None:
        if sess.process is not None and sess.process.poll() is None:
            with contextlib.suppress(OSError):
                sess.process.kill()
            with contextlib.suppress(OSError, subprocess.SubprocessError):
                sess.process.wait(timeout=3)
        sess.process = None

    async def _restart(self, sess: HlsSession, index: int) -> None:
        sess.desired = index
        async with sess.lock:
            if sess.stopped:
                return
            target = sess.desired if sess.desired is not None else index
            if sess.covers(target):
                return
            await asyncio.to_thread(self._stop_proc, sess)
            with contextlib.suppress(OSError):
                (sess.directory / RUN_PLAYLIST).unlink()
            cmd = sess.make_command(target)
            log_path = sess.directory / "ffmpeg.log"
            def spawn() -> subprocess.Popen[bytes]:
                with log_path.open("ab") as lf:
                    return subprocess.Popen(
                        cmd,
                        stdin=subprocess.DEVNULL,
                        stdout=subprocess.DEVNULL,
                        stderr=lf,
                        cwd=str(sess.directory),
                        creationflags=NO_WINDOW,
                    )
            sess.process = await asyncio.to_thread(spawn)
            sess.encoder_start = target
            sess.desired = target

    async def _wait_seg(self, sess: HlsSession, index: int, timeout: float) -> bool:
        deadline = time.monotonic() + timeout
        while True:
            await asyncio.to_thread(sess.refresh_produced)
            if index in sess.produced:
                return True
            if sess.stopped:
                return False
            if not sess.alive() and index > sess.produced_max():
                return False
            if time.monotonic() >= deadline:
                return False
            await asyncio.sleep(0.05)

    async def _ensure_init(self, sess: HlsSession) -> Path | None:
        init = sess.directory / INIT_NAME
        if not sess.alive() and not init.is_file():
            await self._restart(sess, 0)
        deadline = time.monotonic() + WAIT_SEGMENT_SECONDS
        while True:
            if init.is_file() and init.stat().st_size > 0:
                sess.touch()
                return init
            if sess.stopped or time.monotonic() >= deadline:
                return init if init.is_file() else None
            await asyncio.sleep(0.05)

    async def _ensure_seg(self, sess: HlsSession, index: int) -> Path | None:
        if index < 0 or index >= sess.total:
            return None
        sess.touch()
        await asyncio.to_thread(sess.refresh_produced)
        if index not in sess.produced:
            if not sess.covers(index):
                await self._restart(sess, index)
            ok = await self._wait_seg(sess, index, WAIT_SEGMENT_SECONDS)
            if not ok:
                return None
        p = sess.segment_path(index)
        if not p.is_file():
            return None
        if index not in sess.patched:
            if not sess.timescales:
                sess.timescales = await asyncio.to_thread(_track_timescales, sess.directory / INIT_NAME)
            if sess.timescales:
                tf = await asyncio.to_thread(_first_tfdt, p)
                if tf and tf[0] in sess.timescales:
                    actual = tf[1] / sess.timescales[tf[0]]
                    expected = index * sess.seg_seconds
                    shift = expected - actual
                    if abs(shift) >= 0.005:
                        with contextlib.suppress(OSError):
                            await asyncio.to_thread(_shift_fragment, p, shift, sess.timescales)
            sess.patched.add(index)
        return p

    async def register(self, path: Path, ffmpeg: Path, settings: PluginSettings) -> tuple[str, str, int]:
        port = await self.ensure_started()
        info = await asyncio.to_thread(_probe_media, ffmpeg, path)
        if info is None:
            raise SourceError("FFmpeg 无法识别该视频文件", reason=FailureReason.UNSUPPORTED)
        st = await asyncio.to_thread(path.stat)
        raw_key = f"{path}|{int(st.st_mtime)}|{st.st_size}|{settings.crf}|{settings.audio_boost_db}"
        key = hashlib.sha256(raw_key.encode("utf-8")).hexdigest()[:16]
        sess = self._sessions.get(key)
        if sess is None:
            # Enforce MAX_SESSIONS
            while len(self._sessions) >= MAX_SESSIONS:
                oldest_k = min(self._sessions, key=lambda k: self._sessions[k].last_access)
                old = self._sessions.pop(oldest_k)
                old.stopped = True
                await asyncio.to_thread(self._stop_proc, old)
                await asyncio.to_thread(shutil.rmtree, old.directory, True)
            cache_root = Path(settings.transcode_cache_dir or r"D:\Amane\transcode")
            sdir = cache_root / key
            sdir.mkdir(parents=True, exist_ok=True)
            fps = info.fps
            seg_sec = (max(1, round(SEGMENT_SECONDS * fps)) / fps) if fps and fps > 0 else SEGMENT_SECONDS
            total = max(1, math.ceil(info.duration / seg_sec - 0.05))
            sess = HlsSession(
                key=key,
                source_path=path,
                ffmpeg=ffmpeg,
                info=info,
                directory=sdir,
                settings=settings,
                seg_seconds=seg_sec,
                total=total,
            )
            self._sessions[key] = sess
        else:
            sess.touch()
        token = secrets.token_urlsafe(12)
        self._tokens[token] = key
        # Pre-warm segment 0 immediately on resolve so first frame is fast
        asyncio.create_task(self._restart(sess, 0))
        base_url = f"http://{LOOPBACK}:{port}/v/{token}/"
        return sess.master_text(), base_url, port

    async def _sweep(self) -> None:
        while True:
            await asyncio.sleep(SWEEP_SECONDS)
            now = time.monotonic()
            for k, sess in list(self._sessions.items()):
                idle = now - sess.last_access
                if idle > KILL_AFTER_IDLE_SECONDS and sess.alive():
                    await asyncio.to_thread(self._stop_proc, sess)
                if idle > sess.settings.idle_timeout:
                    self._sessions.pop(k, None)
                    sess.stopped = True
                    await asyncio.to_thread(self._stop_proc, sess)
                    await asyncio.to_thread(shutil.rmtree, sess.directory, True)
                    for tk, sk in list(self._tokens.items()):
                        if sk == k:
                            self._tokens.pop(tk, None)

    @staticmethod
    async def _respond(writer: asyncio.StreamWriter, status: str, headers: dict[str, str]) -> None:
        lines = [f"HTTP/1.1 {status}"]
        for k, v in headers.items():
            lines.append(f"{k}: {v}")
        lines.append("Connection: close")
        writer.write(("\r\n".join(lines) + "\r\n\r\n").encode("latin-1"))

    async def _handle(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
        try:
            head = await asyncio.wait_for(reader.readuntil(b"\r\n\r\n"), timeout=REQUEST_TIMEOUT_SECONDS)
            lines = head.decode("latin-1").split("\r\n")
            req = lines[0].split(" ")
            if len(req) < 2:
                await self._respond(writer, "400 Bad Request", {})
                return
            method, target = req[0].upper(), req[1]
            range_hdr = None
            for line in lines[1:]:
                n, _, v = line.partition(":")
                if n.strip().casefold() == "range":
                    range_hdr = v.strip()
                    break
            parts = target.split("?", 1)[0].strip("/").split("/")
            if len(parts) < 3 or parts[0] != "v":
                await self._respond(writer, "404 Not Found", {})
                return
            skey = self._tokens.get(parts[1])
            sess = self._sessions.get(skey) if skey else None
            if sess is None:
                await self._respond(writer, "404 Not Found", {})
                return
            sess.touch()
            name = parts[2]
            if name == "master.m3u8":
                body = sess.master_text().encode("utf-8")
                await self._respond(writer, "200 OK", {"Content-Type": HLS_CONTENT_TYPE, "Content-Length": str(len(body))})
                if method == "GET":
                    writer.write(body)
                return
            if name == "stream.m3u8":
                body = sess.playlist_text().encode("utf-8")
                await self._respond(writer, "200 OK", {"Content-Type": HLS_CONTENT_TYPE, "Content-Length": str(len(body))})
                if method == "GET":
                    writer.write(body)
                return
            if name == INIT_NAME:
                p = await self._ensure_init(sess)
            else:
                m = SEGMENT_PATTERN.fullmatch(name)
                if not m:
                    await self._respond(writer, "404 Not Found", {})
                    return
                p = await self._ensure_seg(sess, int(m.group(1)))
            if p is None or not p.is_file():
                body = b"retrying"
                await self._respond(writer, "503 Service Unavailable", {"Content-Type": "text/plain", "Content-Length": str(len(body)), "Retry-After": "1"})
                if method == "GET":
                    writer.write(body)
                return
            size = p.stat().st_size
            start, end, status = 0, size - 1, "200 OK"
            if range_hdr:
                span = _parse_range(range_hdr, size)
                if span is None:
                    await self._respond(writer, "416 Range Not Satisfiable", {"Content-Range": f"bytes */{size}"})
                    return
                start, end = span
                status = "206 Partial Content"
            length = max(0, end - start + 1)
            hdrs = {"Content-Type": "video/mp4", "Content-Length": str(length), "Accept-Ranges": "bytes", "Cache-Control": "no-store"}
            if status.startswith("206"):
                hdrs["Content-Range"] = f"bytes {start}-{end}/{size}"
            await self._respond(writer, status, hdrs)
            if method == "GET" and length > 0:
                def read_slice() -> bytes:
                    with p.open("rb") as fh:
                        fh.seek(start)
                        return fh.read(length)
                data = await asyncio.to_thread(read_slice)
                writer.write(data)
        except Exception:
            with contextlib.suppress(Exception):
                await self._respond(writer, "500 Internal Server Error", {})
        finally:
            with contextlib.suppress(Exception):
                await writer.drain()
                writer.close()
                await writer.wait_closed()


class _LoopbackLocator(HlsLocator):
    def __init__(self, playlist_text: str, base_url: str) -> None:
        self._text = playlist_text
        self._base_url = base_url

    async def load_playlist(self, query: PlaybackQuery) -> HlsPlaylist:
        return HlsPlaylist(text=self._text, base_url=self._base_url)

    async def locate(self, query: PlaybackQuery, uri: str) -> UpstreamPlaybackTarget:
        return UpstreamPlaybackTarget(url=uri, content_type="video/mp4")


_TRANSCODE_SERVER = TranscodeServer()


# ---------------------------------------------------------------------------
# Provider & Plugin
# ---------------------------------------------------------------------------


class SmartPlayProvider(PlaybackProvider):
    def __init__(self, settings: PluginSettings, data_dir: Path | None = None) -> None:
        self._settings = settings
        self._data_dir = data_dir

    @staticmethod
    def _find_file(query: PlaybackQuery, stream_key: str | None) -> tuple[PlaybackMediaFile | None, bool]:
        if not query.files:
            return None, False
        if not stream_key:
            return query.files[0], False
        is_hls = stream_key.startswith("t")
        target_id = stream_key[1:] if stream_key[0] in ("f", "t") else stream_key
        for file in query.files:
            if str(file.id) == target_id:
                return file, is_hls
        return None, False

    async def probe(self, query: PlaybackQuery) -> list[PlaybackOffer]:
        offers: list[PlaybackOffer] = []
        ffmpeg = _find_ffmpeg(self._settings, self._data_dir) if self._settings.enable_ffmpeg_hls else None
        for file in query.files:
            path = Path(file.path)
            suffix = path.suffix.casefold()
            fkey = f"f{file.id}"
            tkey = f"t{file.id}"

            if suffix == ".strm":
                if not self._settings.enable_strm:
                    continue
                url = await asyncio.to_thread(_read_strm_url, path)
                if not url:
                    continue
                is_hls = urlparse(url).path.lower().endswith(".m3u8")
                tag = "[STRM·HLS]" if is_hls else "[STRM]"
                offers.append(PlaybackOffer(key=fkey, name=f"{tag} {path.name}", content_type=_guess_stream_mime(url), seekable=True))
                continue

            exists = await asyncio.to_thread(path.is_file)
            if not exists:
                continue
            subs = await asyncio.to_thread(_scan_subtitles, path)

            if suffix in NATIVE_TYPES:
                kind = await asyncio.to_thread(_classify_mp4, path) if suffix in {".mp4", ".m4v", ".mov"} else "native"
                if kind == "native":
                    offers.append(PlaybackOffer(key=fkey, name=f"[内置] {path.name}", content_type=NATIVE_TYPES[suffix], seekable=True, subtitles=subs))
                elif kind == "hevc":
                    # Direct offer for HEVC-capable devices & external players (0 FFmpeg)
                    offers.append(PlaybackOffer(key=fkey, name=f"[HEVC] {path.name}", content_type=NATIVE_TYPES[suffix], seekable=True, subtitles=subs))
                    # FFmpeg HLS fallback for browsers without HEVC hardware decoding
                    if ffmpeg is not None:
                        offers.append(PlaybackOffer(key=tkey, name=f"[转码] {path.name}", content_type=HLS_CONTENT_TYPE, seekable=True, subtitles=subs))
                else:
                    if self._settings.expose_external_formats:
                        offers.append(PlaybackOffer(key=fkey, name=f"[直链] {path.name}", content_type="video/x-matroska", seekable=True, subtitles=subs))
                    if ffmpeg is not None:
                        offers.append(PlaybackOffer(key=tkey, name=f"[转码] {path.name}", content_type=HLS_CONTENT_TYPE, seekable=True, subtitles=subs))
                continue

            if suffix in EXTERNAL_TYPES:
                if self._settings.expose_external_formats:
                    offers.append(PlaybackOffer(key=fkey, name=f"[直链] {path.name}", content_type=EXTERNAL_TYPES[suffix], seekable=True, subtitles=subs))
                if ffmpeg is not None:
                    offers.append(PlaybackOffer(key=tkey, name=f"[转码] {path.name}", content_type=HLS_CONTENT_TYPE, seekable=True, subtitles=subs))
        return offers

    async def resolve(
        self,
        query: PlaybackQuery,
        stream_key: str | None = None,
    ) -> FilePlaybackTarget | UpstreamPlaybackTarget | HlsPlaybackTarget:
        actual_key = getattr(query, "selected_key", None) or stream_key
        file, want_hls = self._find_file(query, actual_key)
        if file is None:
            raise SourceError("未找到对应的媒体文件", reason=FailureReason.NOT_FOUND)
        path = Path(file.path)
        suffix = path.suffix.casefold()

        if suffix == ".strm":
            if not self._settings.enable_strm:
                raise SourceError("未启用 .strm 支持", reason=FailureReason.UNSUPPORTED)
            url = await asyncio.to_thread(_read_strm_url, path)
            if not url:
                raise SourceError(".strm 文件中无有效直链", reason=FailureReason.NOT_FOUND)
            if urlparse(url).path.lower().endswith(".m3u8"):
                return HlsPlaybackTarget(url=url)
            return UpstreamPlaybackTarget(url=url, content_type=_guess_stream_mime(url), seekable=True)

        if not await asyncio.to_thread(path.is_file):
            raise SourceError("本机文件不存在或不可读", reason=FailureReason.NOT_FOUND)

        if want_hls:
            ffmpeg = _find_ffmpeg(self._settings, self._data_dir)
            if ffmpeg is None:
                raise SourceError("未找到 ffmpeg.exe，请先部署或填写 ffmpeg_path", reason=FailureReason.UNSUPPORTED)
            playlist_text, base_url, port = await _TRANSCODE_SERVER.register(path, ffmpeg, self._settings)
            return HlsPlaybackTarget(
                locator=_LoopbackLocator(playlist_text, base_url),
                playlist=HlsPlaylist(text=playlist_text, base_url=base_url),
                seekable=True,
            )

        if suffix in NATIVE_TYPES:
            return FilePlaybackTarget(path=path, content_type=NATIVE_TYPES[suffix])
        if suffix in EXTERNAL_TYPES and self._settings.expose_external_formats:
            return FilePlaybackTarget(path=path, content_type=EXTERNAL_TYPES[suffix])
        raise SourceError(f"不支持的文件格式: {suffix}", reason=FailureReason.UNSUPPORTED)


class Plugin(PlaybackPlugin):
    config_model = PluginSettings

    def descriptor(self) -> SourceDescriptor:
        return SourceDescriptor(
            id=SOURCE_ID,
            name="SmartPlay 本机直连",
            capabilities=frozenset({SourceCapability.PLAYBACK}),
            version="2.0.0",
        )

    def build_playback(self, context: PluginContext | None = None, settings: PluginSettings | None = None) -> PlaybackProvider:
        cfg = settings if isinstance(settings, PluginSettings) else PluginSettings()
        data_dir = getattr(context, "data_dir", None) if context is not None else None
        return SmartPlayProvider(cfg, data_dir=data_dir)


PLUGIN_CLASS = Plugin
