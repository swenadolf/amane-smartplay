// ==UserScript==
// @name         Amane External Player (SmartPlay)
// @namespace    local.smartplay.amane
// @version      1.0.0
// @description  在 Amane 作品详情页右下角添加「外部播放」悬浮按钮（Win10 走 PotPlayer 本地路径 / 手机走 VLC、MX Player 或复制直链）
// @match        http://127.0.0.1:18000/*
// @match        http://localhost:18000/*
// @match        http://192.168.*:18000/*
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const BTN_ID = 'amane-ext-play-wrap';
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  let lastPath = '';

  function getMetadataId() {
    const m = location.pathname.match(/^\/meta\/(\d+)/);
    return m ? Number(m[1]) : null;
  }

  function findLocalFilePath() {
    const texts = document.querySelectorAll('div, span, code, p');
    for (const el of texts) {
      if (el.children.length > 0) continue;
      const t = (el.textContent || '').trim();
      if (/^[A-Za-z]:\\.+\.(mp4|m4v|mkv|avi|wmv|mov|webm|ts|m2ts|flv|rmvb|mpg|mpeg|strm)$/i.test(t)) {
        return t;
      }
    }
    return null;
  }

  async function fetchStreamUrl(metaId) {
    try {
      const r = await fetch(`/api/playback/local.smartplay/${metaId}/streams`, { credentials: 'include' });
      if (!r.ok) return null;
      const data = await r.json();
      const item = (data.items || []).find((x) => x.available && x.href) || (data.items || [])[0];
      if (!item || !item.href) return null;
      return new URL(item.href, location.origin).href;
    } catch (_) {
      return null;
    }
  }

  function toast(msg) {
    const t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText =
      'position:fixed;bottom:78px;right:18px;z-index:99999;background:rgba(20,20,20,0.92);color:#fff;padding:8px 14px;border-radius:10px;font-size:13px;box-shadow:0 4px 16px rgba(0,0,0,0.35);';
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  function removeWidget() {
    const old = document.getElementById(BTN_ID);
    if (old) old.remove();
  }

  function mountWidget(metaId) {
    removeWidget();
    const wrap = document.createElement('div');
    wrap.id = BTN_ID;
    wrap.style.cssText = 'position:fixed;bottom:20px;right:18px;z-index:99998;display:flex;flex-direction:column;align-items:flex-end;gap:8px;font-family:system-ui,-apple-system,sans-serif;';

    const menu = document.createElement('div');
    menu.style.cssText = 'display:none;flex-direction:column;gap:6px;background:rgba(24,25,28,0.96);border:1px solid rgba(255,255,255,0.14);border-radius:12px;padding:8px;box-shadow:0 8px 28px rgba(0,0,0,0.45);min-width:168px;';

    function mkItem(label, onClick) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.style.cssText = 'width:100%;text-align:left;padding:8px 12px;border:none;border-radius:8px;background:rgba(255,255,255,0.08);color:#fff;font-size:13px;cursor:pointer;';
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.style.display = 'none';
        onClick();
      });
      return b;
    }

    if (!isMobile) {
      menu.appendChild(
        mkItem('Win10 本地播放 (PotPlayer)', async () => {
          const p = findLocalFilePath();
          if (p) {
            location.href = `amaneplay://play?path=${encodeURIComponent(p)}`;
            toast('正在调用本地播放器...');
            return;
          }
          const url = await fetchStreamUrl(metaId);
          if (!url) return toast('未找到可播放文件或直链');
          location.href = `amaneplay://play?url=${encodeURIComponent(url)}`;
          toast('正在调用播放器打开直链...');
        })
      );
    }

    function triggerUrl(u) {
      const a = document.createElement('a');
      a.href = u;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 100);
    }

    menu.appendChild(
      mkItem('手机 VLC 打开', async () => {
        const url = await fetchStreamUrl(metaId);
        if (!url) return toast('未找到 SmartPlay 直链');
        if (/Android/i.test(navigator.userAgent)) {
          const scheme = url.startsWith('https://') ? 'https' : 'http';
          const stripped = url.replace(/^https?:\/\//, '');
          triggerUrl(`intent://${stripped}#Intent;action=android.intent.action.VIEW;scheme=${scheme};type=video/*;package=org.videolan.vlc;end`);
        } else {
          triggerUrl(`vlc://${url}`);
        }
      })
    );

    menu.appendChild(
      mkItem('手机 MX Player 打开', async () => {
        const url = await fetchStreamUrl(metaId);
        if (!url) return toast('未找到 SmartPlay 直链');
        const scheme = url.startsWith('https://') ? 'https' : 'http';
        const stripped = url.replace(/^https?:\/\//, '');
        triggerUrl(`intent://${stripped}#Intent;action=android.intent.action.VIEW;scheme=${scheme};type=video/*;package=com.mxtech.videoplayer.ad;end`);
      })
    );

    menu.appendChild(
      mkItem('复制播放直链', async () => {
        const url = await fetchStreamUrl(metaId);
        if (!url) return toast('未找到 SmartPlay 直链');
        try {
          await navigator.clipboard.writeText(url);
          toast('已复制直链');
        } catch (_) {
          prompt('请手动复制直链:', url);
        }
      })
    );

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.textContent = '外部播放';
    toggle.style.cssText = 'padding:10px 16px;border:none;border-radius:999px;background:#228be6;color:#fff;font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,0.4);';
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
    });

    document.addEventListener('click', () => {
      menu.style.display = 'none';
    });

    wrap.appendChild(menu);
    wrap.appendChild(toggle);
    document.body.appendChild(wrap);
  }

  function check() {
    if (location.pathname === lastPath) return;
    lastPath = location.pathname;
    const id = getMetadataId();
    if (id != null) {
      mountWidget(id);
    } else {
      removeWidget();
    }
  }

  setInterval(check, 600);
  check();
})();
