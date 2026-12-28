// The app, redrawn in HTML inside the same phone frame as the screenshots, and animated by
// _src/scripts/demo-phones.js. Use as {{demo:models}}, {{demo:figure}}, {{demo:search}}, {{demo:keep}} or {{demo:picker}}.
// Without JavaScript, or when a visitor has animations turned off, it is a still picture of the app.
// Styles: _src/styles/demo-phone.css.
import { modelFamilies } from "../config/models.mjs";

const line = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const solid = (d, fill = "currentColor") => `<svg viewBox="0 0 24 24" fill="${fill}">${d}</svg>`;

const I = {
  menu: line('<path d="M4 6h16M4 12h16M4 18h10"/>'),
  back: line('<path d="M20 12H5M11 5l-7 7 7 7"/>'),
  chevron: line('<path d="M6 9l6 6 6-6"/>'),
  bolt: solid('<path d="M13 2L6 13h5l-1 9 8-12h-6z"/>', "#6b7cff"),
  keep: line('<path d="M6 4h8M6 4v17l6-4 6 4V12M15 6l2.5 2.5L22 4"/>'),
  newChat: line('<path d="M21 12a9 9 0 1 0-3.5 7L21 20zM12 8.5v7M8.5 12h7"/>'),
  plus: line('<path d="M12 5v14M5 12h14"/>'),
  mic: line('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 18v3"/>'),
  send: line('<path d="M12 20V5M5 12l7-7 7 7"/>'),
  stop: solid('<rect x="7" y="7" width="10" height="10" rx="2"/>', "#fff"),
  copy: line('<rect x="8" y="3" width="12" height="14" rx="2"/><path d="M16 21H5a1 1 0 0 1-1-1V7"/>'),
  share: line('<circle cx="18" cy="5" r="2.2"/><circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="19" r="2.2"/><path d="M8 11l8-5M8 13l8 5"/>'),
  bookmark: line('<path d="M7 4h10v16l-5-3.5L7 20z"/>'),
  bookmarkOn: solid('<path d="M6 3h12v18l-6-4-6 4z"/>'),
  redo: line('<path d="M19 12a7 7 0 1 1-2-5M19 3v5h-5"/>'),
  close: line('<path d="M6 6l12 12M18 6L6 18"/>'),
  filter: line('<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3M15 5v4M9 10v4M15 15v4"/>'),
  edit: line('<path d="M4 20l1-4L16 5l3 3L8 19z"/>'),
  text: line('<path d="M4 6h10M9 6v12M14 11h7M17.5 11v7"/>'),
  info: line('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>'),
  globe: line('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
};

// The ChatGPT and Grok logos are black, so they are turned white on the dark app screen.
const logo = (name) =>
  `<img src="/assets/models/${name}.svg" alt="" width="24" height="24"${name === "chatgpt" || name === "grok" ? ' class="inv"' : ""} />`;
const picture = (name, cls = "") =>
  `<img src="/assets/demo/${name}.webp" alt="" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ""} />`;

// ---- Pieces every screen shares
const statusBar = `<div class="sb"><span>8:01</span><i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M3 9.5a13 13 0 0 1 18 0M6.5 13.2a8 8 0 0 1 11 0M10 17a3 3 0 0 1 4 0"/></svg>${solid('<path d="M3 17h3v4H3zM8 13h3v8H8zM13 9h3v12h-3zM18 4h3v17h-3z"/>', "#fff")}<b>65</b></i></div>`;
const navBar = `<div class="nb">${line('<path d="M3 6h18M3 12h18M3 18h18"/>')}${line('<rect x="4" y="4" width="16" height="16" rx="3"/>')}${line('<path d="M19 4v16L5 12z"/>')}</div>`;
const topBar = `<div class="hd"><span class="cir">${I.menu}</span><span class="pill"><em class="l0">${I.bolt}Auto</em><em class="l1">${logo("claude")}Auto (Claude)</em>${I.chevron}</span><span class="cir keep-btn">${I.keep}</span><span class="cir">${I.newChat}</span></div>`;
const hello = `<div class="hello"><p>Hi there</p><div class="t4">What's on your mind?</div></div>`;
const composer = (typed = "", hint = "Type a message...") =>
  `<div class="cmp">${I.plus}<span class="ph">${hint}</span><span class="typ">${typed}</span>${I.mic}<span class="send"><b class="go">${I.send}</b><b class="halt">${I.stop}</b></span></div>`;
const answerFooter = (family, model, cls = "") =>
  `<div class="ft ${cls}">${logo(family)}<span>${model}</span>${I.copy}${I.share}${I.bookmark}${I.redo}</div>`;

// ---- The "Select Model Engine" sheet, built from config/models.mjs
// The labels the app shows next to each model. A new model needs one here too.
const TAGS = {
  "GPT-6.1 Sol": "Smartest",
  "GPT-6.1 Terra": "Balanced",
  "GPT-6 Luna": "Fastest",
  "Claude Opus 5.5": "Smartest",
  "Claude Sonnet 5.5": "Balanced",
  "Claude Haiku 5.5": "Fastest",
  "Gemini 3.1 Pro": "Smartest",
  "Gemini 3.8 Flash": "Balanced",
  "Gemini 3.5 Flash-Lite": "Quick",
  "Gemini 3.1 Flash-Lite": "Fastest",
  "Gemini 2.5 Flash-Lite": "Basic",
  "DeepSeek V4 Pro": "Smartest",
  "DeepSeek Flash": "Fastest",
  "Grok 4.7": "Smartest",
  "Grok 4.3": "Fastest",
  "Qwen 3.7 Max": "Smartest",
  "Qwen 3.7 Plus": "Balanced",
  "Qwen 3.8 Flash": "Fastest",
  "Perplexity Sonar": "Web search",
};
const PLAN_ORDER = { max: 0, pro: 1, free: 2 };
const recommended = `<small class="rec">Recommended ${I.info}</small>`;

function modelRow(model, family) {
  if (!TAGS[model.name]) throw new Error(`Add the app's label for "${model.name}" to TAGS in components/demo-phone.mjs`);
  const plan = model.plan === "free" ? "" : `<small class="plan">${model.plan.toUpperCase()}</small>`;
  return `<div class="rw">${logo(family.logo)}<span>${model.name}</span><small class="tag">${TAGS[model.name]}</small>${plan}<i class="rad"></i></div>`;
}

function modelSheet() {
  const chips = modelFamilies
    .map((f, i) => `<span class="cp${i ? "" : " on"}" data-chip="${i}">${logo(f.logo)}${f.name}</span>`)
    .join("");
  const lists = modelFamilies
    .map((f, i) => {
      const models = [...f.models].sort((a, b) => PLAN_ORDER[a.plan] - PLAN_ORDER[b.plan]);
      return `<div class="ls${i ? "" : " on"}" data-list="${i}"><div class="rw" data-auto="${i}">${I.bolt}<span>Auto (${f.name})</span>${recommended}<i class="rad"></i></div>${models.map((m) => modelRow(m, f)).join("")}</div>`;
    })
    .join("");
  return `<div class="dim"></div><div class="sheet"><i class="grab"></i><div class="t5">Select Model Engine <span class="max">MAX</span></div><p>Pick an exact engine or let Auto cascade smartly</p><div class="rw auto">${I.bolt}<span>Auto-Detect</span>${recommended}<i class="rad on"></i></div><div class="chips"><div class="strip"><span class="cp">${I.filter}</span>${chips}</div></div><hr /><div class="lists">${lists}</div></div>`;
}

// ---- The scenes. Each has a timeline with the same name in scripts/demo-phones.js.
const TEMPLATES = [
  ["headshot", "Pro Headshot"],
  ["action-figure", "Action Figure"],
  ["anime-portrait", "Anime Portrait"],
  ["vintage-photo", "80s Vintage Photo"],
  ["logo", "Logo Design"],
  ["product-ad", "Product Ad"],
];
const FIGURE_PROMPT = "Turn the person in my photo into a realistic collectible action figure";
const KEPT = "I'm a vegetarian and I travel with two kids";

const SCENES = {
  picker: {
    alt: "The model list in Hubnex AI with ChatGPT, Claude, Gemini, DeepSeek, Grok, Qwen and Perplexity",
    cls: "open big",
    body: () => `${topBar}${hello}${modelSheet()}`,
  },
  models: {
    alt: "Switching from Auto to Claude in the middle of a chat in Hubnex AI",
    body: () => `${topBar}<div class="chat"><div class="in"><p class="me">plan a 2 day trip to Istanbul</p><div class="ai"><div class="t6">Day 1: Historic Istanbul</div><ul><li>Visit the <b>Hagia Sophia Grand Mosque</b></li><li>Walk to the nearby <b>Blue Mosque</b></li><li>Explore <b>Topkapı Palace</b> and the <b>Grand Bazaar</b></li></ul></div>${answerFooter("chatgpt", "GPT-6.1 Terra")}<p class="me q2">make it cheaper</p><div class="ai a2" data-words>Here's a budget-friendly version of the same 2-day plan. Get an Istanbulkart for cheap public transport, eat where locals eat, and walk where possible: many sights in the old city are close together.</div>${answerFooter("claude", "Claude Haiku 5.5", "f2")}</div></div>${composer("make it cheaper")}${modelSheet()}`,
  },
  figure: {
    alt: "Turning a photo into an action figure with Image Studio in Hubnex AI",
    body: () => `<div class="studio"><div class="hd"><span class="cir">${I.back}</span><span class="tt"><b>Image Studio</b><small>Powered by GPT Image 2</small></span></div><div class="tb"><span class="on">Templates</span><span>My Creations</span></div><div class="tg">${TEMPLATES.map(([file, name]) => `<div class="tpl t-${file}">${picture(file)}<span>${name}</span></div>`).join("")}</div><div class="addp">${picture("photo")}<p>${FIGURE_PROMPT}</p></div></div><div class="res">${topBar}<div class="chat"><div class="in">${picture("photo", "mini")}<p class="me">${FIGURE_PROMPT}</p><div class="gen"><div class="dots1"></div><div class="dots2"></div><span><b class="g1">Reading your idea...</b><b class="g2">Adding details...</b><small>Usually takes 10–20 seconds</small></span>${picture("figure-result")}</div><div class="ft f2">${logo("chatgpt")}<span>GPT Image 2</span>${I.bookmark}${I.redo}</div></div></div></div>${composer("", "Describe an image, or add your photo...")}`,
  },
  search: {
    alt: "Asking Hubnex AI about the weather and getting an answer with source links",
    body: () => `${topBar}${hello}<div class="chat"><div class="in"><p class="me q2">what's the weather in London this weekend? include sources</p><p class="srch">${I.globe}<span>Searching the web...</span></p><div class="ai a2"><p data-words>For London this weekend, expect cloudy, chilly weather with a chance of rain:</p><ul data-words><li>Saturday: Mostly cloudy or misty, with a high around 7°C and a low near 6°C.</li><li>Sunday: Around 9°C at the warmest and 4°C overnight, with light rain possible.</li></ul></div><div class="sr"><b>Sources:</b><em>Met Office — London</em><em>BBC Weather — London</em><strong><i></i><i></i><i></i>8 sources ›</strong></div>${answerFooter("perplexity", "Perplexity Sonar", "f2")}</div></div>${composer("what's the weather in London this weekend?")}`,
  },
  keep: {
    alt: "Keeping a message in Hubnex AI so the AI remembers it",
    body: () => `${topBar}<div class="chat"><div class="in"><p class="me m1">${KEPT}<i class="bm">${I.bookmarkOn}</i></p><div class="ai">Got it. I'll keep vegetarian options and kid-friendly travel needs in mind. Where are you planning to go?</div>${answerFooter("chatgpt", "GPT-6 Luna")}<p class="me q2">suggest dinner places in Istanbul</p><div class="ai a2" data-words>Here are a few dinner options that should work well for a vegetarian traveling with kids:</div></div></div><div class="mnu"><span>${I.copy}Copy Message</span><span>${I.text}Select Text</span><span>${I.edit}Edit Message</span><span class="kp">${I.bookmarkOn}Keep Message</span></div>${composer("suggest dinner places in Istanbul")}<div class="dim"></div><div class="sheet ks"><i class="grab"></i><div class="t5"><i class="pb">${I.bookmarkOn}</i>Kept Memory ${I.close}</div><p>Pinned messages stay in AI active context memory permanently.</p><div class="kc"><small>User Prompt</small>${KEPT}</div></div>`,
  },
};

// data-nosnippet: the sample chat on the screen shouldn't become the text Google shows for the page.
export function demoPhone(id) {
  const scene = SCENES[id];
  if (!scene) throw new Error(`Unknown demo "${id}" (see SCENES in components/demo-phone.mjs)`);
  return `<div class="demo${scene.cls ? ` ${scene.cls}` : ""}" data-scene="${id}" role="img" aria-label="${scene.alt}" data-nosnippet><div class="bz"><div class="scr" aria-hidden="true">${statusBar}<div class="app">${scene.body()}</div>${navBar}<span class="tap"></span></div></div></div>`;
}
