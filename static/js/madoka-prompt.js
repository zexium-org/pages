"use strict";

/**
 * ダウンロードページの外部リンクを押した際に Madoka Launcher を案内する。
 * JavaScript 無効時、または dialog 非対応環境では通常のリンクとして動作する。
 */
(() => {
  const dialog = document.getElementById("madoka-dialog");
  if (
    !(dialog instanceof HTMLDialogElement) ||
    typeof dialog.showModal !== "function"
  ) {
    return;
  }

  const text = document.getElementById("madoka-dialog-text");
  const name = document.getElementById("madoka-dialog-name");
  const direct = document.getElementById("madoka-dialog-direct");
  if (!text || !name || !direct) return;

  const isPlainPrimaryClick = (event) =>
    event.button === 0 &&
    !event.defaultPrevented &&
    !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);

  document.addEventListener("click", (event) => {
    if (!isPlainPrimaryClick(event) || !(event.target instanceof Element)) {
      return;
    }
    const link = event.target.closest(
      '[data-downloads-page] a[href^="https://"]',
    );
    if (!link) return;

    const software =
      link
        .closest("[data-edition]")
        ?.querySelector("h2")
        ?.textContent?.trim() || "ソフトウェア";
    const emphasis = document.createElement("strong");
    emphasis.textContent = software;

    text.replaceChildren(
      "Zexium が開発する Madoka Launcher では、",
      emphasis,
      " を含む様々な動画編集ソフトとプラグインを一括管理し、簡単にアップデートを受け取ることができます。",
    );
    name.textContent = software;
    direct.href = link.href;

    event.preventDefault();
    dialog.showModal();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
