// 会議メモ: 入力をブラウザ(localStorage)に保存し、最後にテキストで書き出す
(() => {
  const $ = (id) => document.getElementById(id);
  const panel = $("memo"), openButton = $("memo-open"), status = $("memo-status");
  const fields = [...panel.querySelectorAll("textarea")];
  const { key, date, meeting } = panel.dataset;
  const say = (text) => { status.textContent = text; };
  const pad = (n) => String(n).padStart(2, "0");
  const clock = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };

  const load = () => {
    let data = {};
    try { data = JSON.parse(localStorage.getItem(key)) || {}; } catch { /* 読めないときは空で始める */ }
    for (const f of fields) f.value = data[f.name] || "";
  };
  const save = () => {
    try {
      localStorage.setItem(key, JSON.stringify(Object.fromEntries(fields.map((f) => [f.name, f.value]))));
      say(`${clock()} 保存しました`);
    } catch {
      say("このブラウザに保存できません。閉じる前にテキストを書き出してください。");
    }
  };
  const toText = () => [
    "# 会議メモ", "",
    `日付: ${date}`, `会議: ${meeting}`, `ページ: ${location.origin}${location.pathname}`, "",
    ...fields.flatMap((f) => [`## ${f.name}`, "", f.value.trim() || "(記入なし)", ""]),
  ].join("\n");

  const toggle = (open) => {
    panel.hidden = !open;
    openButton.hidden = open;
    openButton.setAttribute("aria-expanded", open);
    document.body.classList.toggle("memo-on", open);
    (open ? fields[0] : openButton).focus({ preventScroll: true });
  };

  load();
  openButton.hidden = false;
  openButton.addEventListener("click", () => toggle(true));
  $("memo-close").addEventListener("click", () => toggle(false));
  $("memo-form").addEventListener("input", save);
  // 同じページを別のタブで開いているとき、古い内容で上書きしないようにそろえる
  window.addEventListener("storage", (e) => { if (e.key === key || e.key === null) load(); });

  $("memo-copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(toText());
      say("コピーしました");
    } catch {
      say("コピーできませんでした。「ファイルに保存」を使ってください。");
    }
  });
  $("memo-save").addEventListener("click", () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([toText()], { type: "text/plain;charset=utf-8" }));
    link.download = `memo-${date}.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    say(`memo-${date}.txt を保存しました`);
  });
  $("memo-clear").addEventListener("click", () => {
    if (!confirm("会議メモをすべて消します。元に戻せません。")) return;
    for (const f of fields) f.value = "";
    try { localStorage.removeItem(key); } catch { /* 保存できない環境では何も残っていない */ }
    say("消しました");
  });
})();
