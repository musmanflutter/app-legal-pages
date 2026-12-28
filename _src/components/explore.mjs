// "See it in action" on the homepage: four tabs, each with a short text and an animated phone. Use as {{explore}}.
// Tabs, pause and the video window: scripts/explore.js. Without JavaScript all four panels are shown one below the other.
import { site } from "../config/site.mjs";
import { icon } from "./icon.mjs";
import { demoPhone } from "./demo-phone.mjs";

const TABS = [
  {
    demo: "models",
    color: "violet",
    icon: "layers",
    label: "AI models",
    title: "Switch AI in one tap",
    text: "Open the model list, pick ChatGPT, Claude, Gemini or any other family, and carry on in the same chat.",
    link: ["See models and plans", "/pricing/"],
  },
  {
    demo: "figure",
    color: "orange",
    icon: "image",
    label: "Images",
    title: "Turn your photo into an action figure",
    text: "Pick a template in Image Studio, add your photo and get the picture back. Or describe any image you want.",
    link: ["AI image generator", "/ai-image-generator/"],
  },
  {
    demo: "search",
    color: "cyan",
    icon: "globe",
    label: "Web search",
    title: "Answers from the web, with sources",
    text: "Ask about something current. The app searches the web and links the pages it used, so you can check.",
    link: ["AI web search", "/ai-web-search/"],
  },
  {
    demo: "keep",
    color: "yellow",
    icon: "bookmark",
    label: "Memory",
    title: "Pin what the AI must not forget",
    text: "Tap Keep Message and it stays in the AI's active memory, even in very long chats.",
    link: ["Best AI memory guide", "/blog/ai-chatbot-with-best-memory/"],
  },
];

const playIcon = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
const pauseIcon = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path class="when-playing" d="M6 4h4v16H6zM14 4h4v16h-4z"/><path class="when-paused" d="M8 5v14l11-7z"/></svg>`;

export function explore() {
  const tabs = TABS.map(
    (t, i) =>
      `<button type="button" role="tab" id="explore-tab-${t.demo}" aria-controls="explore-${t.demo}" aria-selected="${i === 0}" style="--c:var(--c-${t.color})">${icon(t.icon, 18)}${t.label}</button>`,
  ).join("");
  const panels = TABS.map(
    (t, i) => `<div class="explore-panel${i ? " is-off" : ""}" role="tabpanel" id="explore-${t.demo}" aria-labelledby="explore-tab-${t.demo}" style="--c:var(--c-${t.color})">
        <div class="explore-text">
          <h3>${t.title}</h3>
          <p>${t.text}</p>
          <a href="${t.link[1]}">${t.link[0]}</a>
        </div>
        ${demoPhone(t.demo)}
      </div>`,
  ).join("\n      ");
  const dots = TABS.map((t) => `<button type="button" aria-label="Show ${t.label}"><i></i></button>`).join("");
  return `<section class="section container explore" aria-labelledby="action-heading">
    <div class="section-head">
      <span class="eyebrow">See it in action</span>
      <h2 id="action-heading">Explore models, images, web search and memory</h2>
    </div>
    <div class="explore-tabs" role="tablist" aria-label="App demos">${tabs}</div>
    <div class="explore-panels">
      ${panels}
    </div>
    <div class="explore-controls">
      <div class="explore-dots">${dots}</div>
      <button type="button" class="explore-pause" aria-label="Pause">${pauseIcon}</button>
      <a class="btn explore-video" href="https://www.youtube.com/watch?v=${site.launchVideoId}" data-video="${site.launchVideoId}" target="_blank" rel="noopener">${playIcon}Watch the full video (1:11)</a>
    </div>
    <dialog class="video-dialog" aria-label="Launch video"><button type="button" aria-label="Close">✕</button><div></div></dialog>
  </section>`;
}
