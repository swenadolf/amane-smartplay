# Amane SmartPlay

面向 [Amane](https://github.com/sqzw-x/amane) Windows 桌面端与局域网手机浏览器的智能播放增强套件（**MIT 开源协议**）。

## 核心特性

1. **按设备真实解码能力智能分流（`local.smartplay` v2.0.0）**
   - **原生 H.264 / VP9 / AV1（MP4/WebM/MOV/OGV）**：HTTP Range 直出（零 FFmpeg、零 CPU、秒开）。
   - **HEVC / H.265（MP4/MOV）**：纯 Python 毫秒级 MP4 `stsd` 编码探测；同时提供 `[HEVC]` 直链（支持硬解的手机/Safari 无损直连）与 `[转码]` HLS（不支持硬解的浏览器自动走 FFmpeg 转码）。
   - **MKV / AVI / WMV / TS / FLV / RMVB / MPG 等**：同时提供原始直链（供外部播放器）与 FFmpeg 实时 HLS 转码流（浏览器内直接播）。
   - **`.strm` 支持**：自动解析 `.strm` 文件内的 HTTP/HTTPS 或 `.m3u8` 直链。
   - **外挂字幕**：自动挂载同目录 `.srt` / `.vtt` / `.ass` / `.ssa` 字幕。
   - **可配置开关（插件设置页直接调整）**：
     - `show_external_button`：控制封面播放菜单是否显示「外部播放」按钮
     - `enable_ffmpeg_hls`：启用/关闭 FFmpeg 实时 HLS 转码
     - `expose_external_formats`：是否为非原生格式提供原始直链
     - `enable_strm`：启用/关闭 `.strm` 解析
     - `ffmpeg_path` / `transcode_cache_dir` / `crf` / `audio_boost_db`（默认 `+3 dB` 带限幅防破音）/ `idle_timeout`（默认 `180s` 自动清理缓存）

2. **封面原位播放与多 P 选集（前端 `importmap` 补丁，零修改原文件）**
   - 保留原版封面图与居中播放按钮，自动隐藏下方重复的「播放」卡片。
   - 点击封面居中播放按钮优先显示 **「完整视频」** + **「预告片」**；当设置开启且为非原生/HEVC 格式时额外显示 **「外部播放」**。
   - **多 P 选集**：底部控制栏音量图标左侧内置紧凑 `CD1`/`CD2` 按钮（`61×31px`），点击弹出选集列表并保持驻留（点击目标分 P 或再次点击当前按钮收起），切换直接起播、不跳回封面；**全屏模式下随控制栏同步显示与隐去**。

3. **外部播放器无感唤起**
   - **Win10 本地协议启动器（`amaneplay://`）**：使用 `wscript.exe` + `launch_player.vbs` 静默启动 PotPlayer / MPV / VLC，**零 PowerShell/CMD 黑框闪窗**，0 MB 常驻内存，支持中文/日文路径 UTF-8 解码。
   - **Android 手机 VLC / MX Player**：使用官方规范 `intent://...#Intent;action=android.intent.action.VIEW;...` 与隐藏 `<a href>` 模拟点击唤起，兼容 ColorOS / Chrome。

## 目录结构

```text
amane-smartplay/
├── releases/
│   ├── local.smartplay.zip           # Amane 播放源插件 v2.0.0（后台直接上传安装）
│   └── amane-win10-launcher.zip      # Win10 amaneplay:// 静默启动器
├── plugin/
│   └── local.smartplay/
│       └── plugin.py                 # 插件源码
├── win10-launcher/
│   ├── install_protocol.bat          # 一键注册 amaneplay://（HKCU，免管理员）
│   ├── uninstall_protocol.bat        # 一键卸载协议
│   ├── launch_player.vbs             # 静默无闪窗启动脚本
│   └── launch_player.ps1             # 备用 PowerShell 启动脚本
├── web-patch/
│   ├── index.html                    # 通过 ES importmap 无侵入重定向（防强缓存）
│   └── assets/
│       ├── meta._metadataId-D5RsJXZL-sp7.js
│       └── playback-player-CKqDUjGQ-sp6.js
├── userscript/
│   └── amane-external-player.user.js # 备用油猴脚本（可选）
├── LICENSE                           # MIT License
└── README.md
```

## 快速部署

1. **安装后端插件**：打开 Amane 网页端「插件」页，上传 `releases/local.smartplay.zip` 并启用。
2. **（可选）部署 FFmpeg**：如需在浏览器内直接播放 MKV 或无硬解 HEVC，将 Windows 版 `ffmpeg.exe` 放到 `D:\Amane\ffmpeg\ffmpeg.exe`（或在插件设置里填写 `ffmpeg_path`）。
3. **部署 Win10 外部启动器**：解压 `releases/amane-win10-launcher.zip` 到固定目录（如 `D:\Tools\amane-win10-launcher\`），双击 `install_protocol.bat`（仅写入当前用户 `HKCU`，无需管理员权限）。如需自定义播放器路径，编辑 `launch_player.vbs` 顶部的 `players(...)` 数组。
4. **部署前端封面与分 P 补丁**（适用于对应版本 Amane Windows 客户端）：
   - 将 `web-patch/assets/*.js` 复制到 `<Amane安装目录>\web\dist\assets\`
   - 先备份原 `<Amane安装目录>\web\dist\index.html`，再用 `web-patch/index.html` 替换。
5. **刷新浏览器**即可生效。

## 局域网与安全说明

- 若在手机浏览器通过局域网访问并调用外部播放器打开 Amane 的 HTTP 直链，外部 App 无法读取浏览器 `HttpOnly` Cookie；如需在 `desktop.env` 中设置 `AMANE_TOKEN=off`，请务必**仅在可信家庭局域网（Private 网络）内放行端口**，切勿将端口暴露到公网。

## License

[MIT](./LICENSE)
