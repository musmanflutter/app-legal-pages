// Three scrolling rows with every AI model, one pill per model. Use as {{models}}.
import { modelFamilies, modelCount } from "../config/models.mjs";

const ROWS = 3;

// Deals the models over the rows and spreads each family out, so two models of the same family
// are never next to each other (the rows loop, so the last one also counts as next to the first).
function buildRows() {
  const all = [...modelFamilies]
    .sort((a, b) => b.models.length - a.models.length)
    .flatMap((family) => family.models.map((m) => ({ name: m.name, family })));

  return Array.from({ length: ROWS }, (_, k) => {
    const dealt = all.filter((_, i) => i % ROWS === k);
    const isRepeated = (m) => dealt.filter((x) => x.family === m.family).length > 1;
    const repeated = dealt.filter(isRepeated);
    const rest = dealt.filter((m) => !isRepeated(m));
    if (k === 1) rest.reverse();

    const row = Array(dealt.length);
    repeated.forEach((m, i) => (row[Math.floor((i * dealt.length) / repeated.length)] = m));
    for (let i = 0; i < row.length; i++) row[i] ??= rest.shift();

    // Each row starts at a different point, so the same family doesn't line up from row to row.
    const start = [1, 3, 5][k] % row.length;
    const turned = [...row.slice(start), ...row.slice(0, start)];
    turned.forEach((m, i) => {
      if (m.family === turned[(i + 1) % turned.length].family) {
        throw new Error(`Model strip: two ${m.family.name} models are side by side (${m.name})`);
      }
    });
    return turned;
  });
}

const pill = ({ name, family }) =>
  `<li style="--family:${family.color}"><span class="logo-dot"><img src="/assets/models/${family.logo}.svg" alt="" width="20" height="20" /></span>${name}</li>`;

// The copies fill wide screens and make the loop seamless; screen readers skip them.
function track(row, copy) {
  return `<ul class="marquee-track"${copy ? ' aria-hidden="true"' : ""}>${row.map(pill).join("")}</ul>`;
}

export function modelStrip() {
  const rows = buildRows()
    .map((row) => `<div class="marquee">${[0, 1, 2, 3].map((copy) => track(row, copy)).join("")}</div>`)
    .join("\n    ");
  return `<section class="model-strip" aria-labelledby="models-heading">
    <div class="container section-head">
      <h2 id="models-heading">${modelCount} top AI models in one place</h2>
      <p>From ChatGPT, Claude, Gemini, DeepSeek, Grok, Qwen and Perplexity.</p>
    </div>
    ${rows}
  </section>`;
}
