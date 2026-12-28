// Small moving pictures for the feature cards, drawn with HTML and CSS (styles/feature-art.css). Use as {{art:search}}.
// They only decorate the card, so screen readers skip them.
import { modelFamilies } from "../config/models.mjs";

const line = (d) => `<svg viewBox="0 0 24 24">${d}</svg>`;
// Grey bars that stand for lines of text. The numbers are widths in percent.
const bars = (...widths) => widths.map((w) => `<i style="--w:${w}%"></i>`).join("");
const WAVE = [8, 14, 22, 12, 28, 36, 18, 30, 42, 26, 46, 24, 40, 30, 18, 34, 24, 12, 20, 14, 8];

const ART = {
  auto: () =>
    `<span class="q">Plan a weekend trip</span><b>Auto</b><span class="ring">${modelFamilies
      .map((f, i) => `<span class="logo-dot" style="--i:${i}"><img src="/assets/models/${f.logo}.svg" alt="" width="22" height="22" /></span>`)
      .join("")}</span>`,
  search: () =>
    `<span class="q">Latest news on...</span><p>${bars(92, 70)}</p><p class="src"><em>Source 1</em><em>Source 2</em><em>Source 3</em></p>`,
  image: () =>
    `<div class="pic"><svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice"><rect width="200" height="110" fill="#3b2a7a"/><circle cx="146" cy="38" r="17" fill="#fdba74"/><path d="M0 110V78l46-34 40 34 30-22 84 42v12z" fill="#7d3cf0"/><path d="M0 110V94l70-22 60 24 70-16v30z" fill="#253fc0"/></svg></div>`,
  pdf: () =>
    `<span class="doc"><small>PDF</small>${bars(80, 100, 60)}</span><span>→</span><span class="sum">${bars(100, 86, 64)}</span>`,
  write: () => `<s>pls send me the file asap</s><span class="ty">Could you send me the file today?</span>`,
  think: () =>
    `<span class="th">${line('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.1A6 6 0 0 0 12 3z"/>')}Thinking for <u></u></span><p>${bars(88, 66, 78)}</p>`,
  voice: () =>
    `<span class="wv">${WAVE.map((h, i) => `<i style="--h:${h}px;--d:${((i * 7) % 11) / 10}s"></i>`).join("")}</span><span class="ty">Remind me what we planned</span>`,
  redo: () =>
    `<div class="an"><p>${bars(94, 72)}</p><p>${bars(80, 96)}</p></div><span class="ics">${line('<g class="rd"><path d="M19 12a7 7 0 1 1-2-5M19 3v5h-5"/></g>')}${line('<path d="M4 20l1-4L16 5l3 3L8 19z"/>')}${line('<circle cx="18" cy="5" r="2.2"/><circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="19" r="2.2"/><path d="M8 11l8-5M8 13l8 5"/>')}</span>`,
  chats: () =>
    `<span class="r1">Trip ideas</span><span class="r2">Work emails</span><span class="r3">Exam notes<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M15 3l6 6-4 1-3 5-1 4-4-4-5 5 5-5-4-4 4-1 5-3z"/></svg></span>`,
};

export function featureArt(id) {
  if (!ART[id]) throw new Error(`Unknown card picture "${id}" (see ART in components/feature-art.mjs)`);
  return `<div class="art art-${id}" aria-hidden="true">${ART[id]()}</div>`;
}

// The family names with a line between them, for the wide feature card. Use as {{familyLine}}.
export function familyLine() {
  const items = modelFamilies
    .map((f) => `<li><img class="logo-${f.logo}" src="/assets/models/${f.logo}.svg" alt="" width="20" height="20" />${f.name}</li>`)
    .join("");
  return `<div class="family-line"><ul>${items}</ul></div>`;
}
