// 議事録の ```mermaid コードブロックを図に置き換える。失敗したときはコードのまま残す
import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@13.0.0/dist/mermaid.esm.min.mjs";

const dark = matchMedia("(prefers-color-scheme: dark)").matches;
const root = getComputedStyle(document.documentElement);
const css = (name) => root.getPropertyValue(name).trim();
const bar = dark ? "#2b6f60" : "#b9ddd3";
const barStrong = dark ? "#7fd0bc" : "#0b6352"; // crit(締切など)を付けた作業
mermaid.initialize({
  startOnLoad: false,
  theme: "base",
  themeVariables: {
    darkMode: dark,
    background: css("--bg"), textColor: css("--ink"), titleColor: css("--ink"),
    primaryColor: css("--side"), primaryTextColor: css("--ink"), primaryBorderColor: css("--sub"), lineColor: css("--sub"),
    sectionBkgColor: css("--side"), sectionBkgColor2: css("--side"), altSectionBkgColor: css("--bg"), gridColor: css("--line"),
    taskBkgColor: bar, taskBorderColor: bar, taskTextColor: css("--ink"), taskTextDarkColor: css("--ink"),
    taskTextLightColor: css("--ink"), taskTextOutsideColor: css("--ink"),
    clusterBkg: css("--bg"), clusterBorder: css("--line"), edgeLabelBackground: css("--bg"),
    critBkgColor: barStrong, critBorderColor: barStrong,
  },
  fontFamily: getComputedStyle(document.body).fontFamily,
  flowchart: { useMaxWidth: false, nodeSpacing: 24, rankSpacing: 45, wrappingWidth: 240 },
  gantt: { useWidth: 800, useMaxWidth: false, barHeight: 26, barGap: 8, fontSize: 13, sectionFontSize: 13, leftPadding: 90, topPadding: 44 },
});

for (const [i, code] of document.querySelectorAll("code.language-mermaid").entries()) {
  try {
    const { svg } = await mermaid.render(`diagram-${i}`, code.textContent);
    const figure = document.createElement("figure");
    figure.className = "diagram";
    figure.tabIndex = 0;
    figure.innerHTML = svg;
    for (const text of figure.querySelectorAll('[class*="critText"]')) {
      text.style.setProperty("fill", css("--bg"), "important");
    }
    (code.closest("div.language-mermaid") || code.closest("pre")).replaceWith(figure);
  } catch (e) {
    console.error("図を表示できませんでした", e);
  }
}
