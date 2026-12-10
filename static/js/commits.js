"use strict";

/**
 * `table[data-commits]` に GitHub リポジトリの最新コミットを描画する。
 * 属性: data-repo (owner/name), data-branch, data-limit。
 * 取得結果は CACHE_TTL_MS の間 localStorage に保持し、API のレート制限を避ける。
 * 外部由来の文字列は textContent のみで挿入する（HTML 注入を防ぐ）。
 */
(() => {
  const CACHE_TTL_MS = 60_000;
  const ROOT_MARGIN = "100px";

  const table = document.querySelector("table[data-commits]");
  if (!table) return;

  const { repo, branch = "main", limit = "3" } = table.dataset;
  const cacheKey = `commits_${repo}_${branch}_${limit}`;
  const body = table.tBodies[0];

  const readCache = () => {
    try {
      const entry = JSON.parse(localStorage.getItem(cacheKey) ?? "null");
      return entry && Date.now() - entry.timestamp < CACHE_TTL_MS
        ? entry.commits
        : null;
    } catch {
      return null;
    }
  };

  const writeCache = (commits) => {
    try {
      localStorage.setItem(
        cacheKey,
        JSON.stringify({ commits, timestamp: Date.now() }),
      );
    } catch {
      /* ストレージ不可の環境ではキャッシュを省略する */
    }
  };

  const messageRow = (text) => {
    const cell = document.createElement("td");
    cell.colSpan = 2;
    cell.textContent = text;
    const row = document.createElement("tr");
    row.append(cell);
    return row;
  };

  const commitRow = ({ sha, html_url: url, commit }) => {
    const date = document.createElement("td");
    date.textContent = new Date(commit.author.date).toLocaleDateString(
      "ja-JP",
      { year: "numeric", month: "2-digit", day: "2-digit" },
    );
    const link = document.createElement("a");
    link.href = url ?? `https://github.com/${repo}/commit/${sha}`;
    link.rel = "noopener";
    link.textContent = commit.message.split("\n")[0];
    const message = document.createElement("td");
    message.append(link);
    const row = document.createElement("tr");
    row.append(date, message);
    return row;
  };

  const render = (commits) => {
    body.replaceChildren(
      ...(commits.length
        ? commits.map(commitRow)
        : [messageRow("コミット履歴がありません。")]),
    );
  };

  const load = async () => {
    try {
      const response = await fetch(
        `https://api.github.com/repos/${repo}/commits?sha=${encodeURIComponent(branch)}&per_page=${limit}`,
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const commits = await response.json();
      writeCache(commits);
      render(commits);
    } catch {
      body.replaceChildren(messageRow("コミット履歴の取得に失敗しました。"));
    }
  };

  const cached = readCache();
  if (cached) {
    render(cached);
    return;
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      load();
    },
    { rootMargin: ROOT_MARGIN },
  );
  observer.observe(table);
})();
