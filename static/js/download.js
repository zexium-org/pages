"use strict";

/**
 * 閲覧環境に合わせて Madoka Launcher のダウンロードリンクを更新する。
 * 1. 静的 HTML のリンクは全リリースページを指す（JavaScript 無効時の挙動）。
 * 2. OS・アーキテクチャを判定し、既定バージョンのポータブル形式の直リンクへ差し替える。
 *    インストーラー形式は既定バージョンに存在しない場合があるため、
 *    GitHub API で実在を確認できるまで全リリースページを指す。
 * 3. GitHub API の最新リリースに存在するアセットで再度差し替える。
 *    主ボタンはインストーラー形式を優先し、無ければポータブル形式を使う。
 */
(() => {
  const REPOSITORY = "zexium-org/madoka";
  const RELEASES_URL = `https://github.com/${REPOSITORY}/releases`;
  const LATEST_API = `https://api.github.com/repos/${REPOSITORY}/releases/latest`;
  const FALLBACK_VERSION = "v0.7.4";
  const FALLBACK_LABEL = "Windows / macOS / Linux";

  /**
   * suffix: アセット名 `Madoka-launcher-<tag>-<suffix>` の末尾。
   * インストーラー形式の suffix は自己更新の照合トークン
   * (windows-x86_64 / linux-x86_64 / macos-arm64 / macos-x86_64) を含まない。
   * 含むと自己更新がポータブル形式でなくそちらを選んでしまう。
   */
  const PLATFORMS = {
    macosArm64: {
      label: "macOS (Apple Silicon)",
      formats: {
        installer: { suffix: "macos-apple-silicon.dmg", ext: ".dmg" },
        portable: { suffix: "macos-arm64.zip", ext: ".zip" },
      },
    },
    macosX86: {
      label: "macOS (Intel)",
      formats: {
        installer: { suffix: "macos-intel.dmg", ext: ".dmg" },
        portable: { suffix: "macos-x86_64.zip", ext: ".zip" },
      },
    },
    windows: {
      label: "Windows",
      formats: {
        installer: { suffix: "windows-setup.exe", ext: ".exe" },
        portable: { suffix: "windows-x86_64.zip", ext: ".zip" },
      },
    },
    linux: {
      label: "Linux",
      formats: {
        installer: { suffix: "linux.AppImage", ext: ".AppImage" },
        portable: { suffix: "linux-x86_64.tar.gz", ext: ".tar.gz" },
      },
    },
  };
  const FORMATS = ["installer", "portable"];

  const primary = document.querySelector("#hero .button-primary");
  const notice = document.getElementById("mac-arch-notice");
  if (!primary) return;

  const assetName = (key, format, version) =>
    `Madoka-launcher-${version}-${PLATFORMS[key].formats[format].suffix}`;
  const fallbackUrl = (key, format, version = FALLBACK_VERSION) =>
    `https://github.com/${REPOSITORY}/releases/download/${version}/${assetName(key, format, version)}`;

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

  const formatLinks = Object.fromEntries(
    Object.keys(PLATFORMS).map((key) => [
      key,
      Object.fromEntries(
        FORMATS.map((format) => [
          format,
          document.querySelector(
            `a[data-platform="${key}"][data-format="${format}"]`,
          ),
        ]),
      ),
    ]),
  );
  const platformRows = Object.fromEntries(
    Object.keys(PLATFORMS).map((key) => [
      key,
      document.querySelector(`[data-platform-row="${key}"]`),
    ]),
  );

  /**
   * urls: { [platform]: { installer: string | null, portable: string } }
   * installer が null の間はその形式が最新リリースに無いものとして扱う。
   */
  const render = ({ detected, version, urls }) => {
    for (const [key, links] of Object.entries(formatLinks)) {
      for (const format of FORMATS) {
        const link = links[format];
        if (!link) continue;
        link.href = urls[key][format] ?? RELEASES_URL;
      }
      platformRows[key]?.classList.toggle("is-detected", key === detected);
    }
    const target = detected ? PLATFORMS[detected].label : FALLBACK_LABEL;
    const preferred = detected
      ? (urls[detected].installer ?? urls[detected].portable)
      : RELEASES_URL;
    const ext = detected
      ? PLATFORMS[detected].formats[urls[detected].installer ? "installer" : "portable"].ext
      : "";
    primary.href = preferred;
    primary.textContent = `Madoka Launcher ${version ?? "最新版"} for ${target} をダウンロード${ext ? ` (${ext})` : ""}`;

    const other = { macosArm64: "macosX86", macosX86: "macosArm64" }[detected];
    if (!notice || !other) return;
    const format = urls[other].installer ? "installer" : "portable";
    const link = document.createElement("a");
    link.href = urls[other][format];
    link.textContent = `${PLATFORMS[other].label} をダウンロード (${PLATFORMS[other].formats[format].ext})`;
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
        Object.keys(PLATFORMS).map((key) => [
          key,
          { installer: null, portable: fallbackUrl(key, "portable") },
        ]),
      ),
    };
    render(state);

    try {
      const response = await fetch(LATEST_API);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const release = await response.json();
      const version = release.tag_name || FALLBACK_VERSION;
      const assets = new Map(
        (release.assets ?? []).map((a) => [a.name, a.browser_download_url]),
      );
      const urls = Object.fromEntries(
        Object.keys(PLATFORMS).map((key) => [
          key,
          Object.fromEntries(
            FORMATS.map((format) => [
              format,
              assets.get(assetName(key, format, version)) ??
                (format === "portable" ? state.urls[key].portable : null),
            ]),
          ),
        ]),
      );
      render({ detected, version, urls });
    } catch {
      /* 取得失敗時は直前の描画（既定バージョンの直リンク）を維持する */
    }
  };

  init();
})();
