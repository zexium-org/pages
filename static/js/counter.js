"use strict";

/**
 * `#visit-counter` にアクセス数（今日 / 昨日 / 累計）を表示する。
 * 集計は Google Apps Script 側。日付は JST 基準。
 */
(() => {
  const ENDPOINT =
    "https://script.google.com/macros/s/AKfycbw8vCfU7uXxWkjeZ1h_yqvOitYqocgENVS1YFa8JVa347a1TpCsqWhs4m05Kpy7p-vCSw/exec";
  // 既存の累計値を引き継ぐため、サーバー側のキー接頭辞は旧名称のまま維持する。
  const KEY_PREFIX = "neoutl-counter";
  const JST_OFFSET_MS = 9 * 3_600_000;
  const DAY_MS = 86_400_000;

  const element = document.getElementById("visit-counter");
  if (!element) return;

  const dayKey = (offsetDays) => {
    const jst = new Date(Date.now() + JST_OFFSET_MS + offsetDays * DAY_MS);
    return `${KEY_PREFIX}-${jst.getUTCFullYear()}-${jst.getUTCMonth() + 1}-${jst.getUTCDate()}`;
  };

  const show = (today, yesterday, total) => {
    element.textContent = `今日: ${today} / 昨日: ${yesterday} / 累計: ${total}`;
  };

  const load = async () => {
    try {
      const query = new URLSearchParams({
        today: dayKey(0),
        yesterday: dayKey(-1),
      });
      const data = await (await fetch(`${ENDPOINT}?${query}`)).json();
      if (data.error) throw new Error(String(data.error));
      show(data.today, data.yesterday, data.total);
    } catch {
      show("?", "?", "?");
    }
  };

  load();
})();
