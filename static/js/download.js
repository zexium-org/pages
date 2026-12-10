"use strict";

/**
 * 閲覧環境に合わせて Madoka Launcher のダウンロードリンクを更新する。
 * 1. 静的 HTML のリンクは全リリースページを指す（JavaScript 無効時の挙動）。
 * 2. OS・アーキテクチャを判定し、既定バージョンの直リンクへ差し替える。
 * 3. GitHub API の最新リリースに存在するアセットで再度差し替える。
 */
(() => {
  const REPOSITORY = "TeamNeoUtl/Madoka-Launcher";
  const RELEASES_URL = `https://github.com/${REPOSITORY}/releases`;
  const LATEST_API = `https://api.github.com/repos/${REPOSITORY}/releases/latest`;
  const FALLBACK_VERSION = "v0.5.5";
  const FALLBACK_LABEL = "Windows / macOS / Linux";

  /** token: アセット名 `Madoka-launcher-<tag>-<token>.<ext>` に含まれる識別子 */
  const PLATFORMS = {
    macosArm64: { label: "macOS (Apple Silicon)", token: "macos-arm64", ext: "zip" },
    macosX86: { label: "macOS (Intel)", token: "macos-x86_64", ext: "zip" },
    windows: { label: "Windows", token: "windows-x86_64", ext: "zip" },
    linux: { label: "Linux", token: "linux-x86_64", ext: "tar.gz" },
  };

  const primary = document.querySelector("#hero .button-primary");
  const notice = document.getElementById("mac-arch-notice");
  if (!primary) return;

  const fallbackUrl = (key, version = FALLBACK_VERSION) => {
    const { token, ext } = PLATFORMS[key];
    return `https://github.com/${REPOSITORY}/releases/download/${version}/Madoka-launcher-${version}-${token}.${ext}`;
  };

  const detectMacArch = async () => {
    const hints = navigator.userAgentData;
    if (typeof hints?.getHighEntropyValues === "function") {
      try {
        const { architecture } = await hints.getHighEntropyValues([
          "architecture",
        ]);
        if (architecture === "arm") return "macosArm64";
        if (architecture === "x86") return "macosX86";
      } catch {
        /* 次の判定手段へ */
      }
    }
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      const info = gl?.getExtension("WEBGL_debug_renderer_info");
      const renderer = info ? (gl.getParameter(info.UNMASKED_RENDERER_WEBGL) ?? "") : "";
      if (/Apple/i.test(renderer)) return "macosArm64";
      if (/Intel|AMD|Radeon/i.test(renderer)) return "macosX86";
    } catch {
      /* 既定値へ */
    }
    return "macosArm64";
  };

  /** @returns {Promise<keyof typeof PLATFORMS | null>} モバイル・不明な環境は null */
  const detectPlatform = async () => {
    const ua = navigator.userAgent.toLowerCase();
    if (/android|iphone|ipad|ipod|mobile/.test(ua)) return null;
    if (/windows|win32|win64/.test(ua)) return "windows";
    const isTouch = (navigator.maxTouchPoints ?? 0) > 1;
    if ((ua.includes("macintosh") || ua.includes("mac os")) && !isTouch) {
      return detectMacArch();
    }
    return ua.includes("linux") ? "linux" : null;
  };

  const platformLinks = Object.fromEntries(
    Object.keys(PLATFORMS).map((key) => [
      key,
      document.querySelector(`a[data-platform="${key}"]`),
    ]),
  );

  const render = ({ detected, version, urls, primaryUrl }) => {
    for (const [key, link] of Object.entries(platformLinks)) {
      if (!link) continue;
      link.href = urls[key];
      link.classList.toggle("is-detected", key === detected);
    }
    const target = detected ? PLATFORMS[detected].label : FALLBACK_LABEL;
    primary.href = primaryUrl;
    primary.textContent = `Madoka Launcher ${version ?? "最新版"} for ${target} をダウンロード`;

    const other = { macosArm64: "macosX86", macosX86: "macosArm64" }[detected];
    if (!notice || !other) return;
    const link = document.createElement("a");
    link.href = urls[other];
    link.textContent = `${PLATFORMS[other].label} をダウンロード (.zip)`;
    notice.replaceChildren(
      other === "macosX86"
        ? "Intel Mac をお使いの方はこちら: "
        : "Apple Silicon (M1/M2/M3/M4) Mac をお使いの方はこちら: ",
      link,
    );
    notice.hidden = false;
  };

  const init = async () => {
    const detected = await detectPlatform();
    const state = {
      detected,
      version: null,
      urls: Object.fromEntries(
        Object.keys(PLATFORMS).map((key) => [key, fallbackUrl(key)]),
      ),
      primaryUrl: detected ? fallbackUrl(detected) : RELEASES_URL,
    };
    render(state);

    try {
      const response = await fetch(LATEST_API);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const release = await response.json();
      const assets = release.assets ?? [];
      const found = {};
      for (const [key, { token }] of Object.entries(PLATFORMS)) {
        const asset = assets.find((a) =>
          a.name.toLowerCase().includes(`-${token}`),
        );
        if (asset) found[key] = asset.browser_download_url;
      }
      render({
        detected,
        version: release.tag_name || FALLBACK_VERSION,
        urls: { ...state.urls, ...found },
        primaryUrl:
          (detected && found[detected]) ?? release.html_url ?? state.primaryUrl,
      });
    } catch {
      /* 取得失敗時は直前の描画（既定バージョンの直リンク）を維持する */
    }
  };

  init();
})();
