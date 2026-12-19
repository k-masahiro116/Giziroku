// トップページの一覧を、タイトル・日付・出席者・本文で絞り込む
(async () => {
  const src = document.currentScript.dataset.index;
  const input = document.getElementById("q");
  const status = document.getElementById("status");
  const rows = [...document.querySelectorAll("li[data-url]")];
  if (!rows.length) return;

  const norm = (s) => s.normalize("NFKC").toLowerCase();
  const res = await fetch(src);
  if (!res.ok) return;
  const texts = new Map((await res.json()).map((d) => [d.url, norm(d.text)]));

  const filter = () => {
    const words = norm(input.value).split(/\s+/).filter(Boolean);
    let hits = 0;
    for (const row of rows) {
      const text = texts.get(row.dataset.url) || "";
      row.hidden = !words.every((w) => text.includes(w));
      if (!row.hidden) hits++;
    }
    for (const month of document.querySelectorAll(".month")) {
      month.hidden = !month.querySelector("li:not([hidden])");
    }
    status.textContent = !words.length ? "" : hits ? `${hits}件見つかりました` : "一致する議事録はありません";
  };
  input.addEventListener("input", filter);
  // 月別リンクを押したら、絞り込みを解除して移動先を表示する
  window.addEventListener("hashchange", () => {
    input.value = "";
    filter();
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  });
  input.hidden = false;
})();
