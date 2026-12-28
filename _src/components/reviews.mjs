// Reviews from the Google Play listing. Use as {{reviews}}.
// Only real reviews from the listing, in the reviewer's own words. The rating is site.playRating in config/site.mjs.
import { site } from "../config/site.mjs";

const REVIEWS = [
  { text: "Amazing app! Multiple AIs in one place, fast &amp; super helpful. 5 stars!", name: "Siddique C.", color: "#7c5cff" },
  { text: "amazing 🤩", name: "Maheen T.", color: "#c43d7a" },
  { text: "very useful", name: "Hamza N.", color: "#0b7f63" },
  { text: "Nice app", name: "Mudassir S.", color: "#b4552f" },
];

const playLogo = `<svg class="play-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M3.6 2.3C3.2 2.6 3 3 3 3.6v16.8c0 .6.2 1 .6 1.3L13.2 12z"/><path fill="#EA4335" d="M3.6 2.3c.4-.4 1-.4 1.7 0l11.2 6.4L13.2 12z"/><path fill="#34A853" d="M3.6 21.7c.4.4 1 .4 1.7 0l11.2-6.4L13.2 12z"/><path fill="#FBBC04" d="M16.5 8.7l3.7 2.1c1.1.6 1.1 1.8 0 2.4l-3.7 2.1L13.2 12z"/></svg>`;
const initials = (name) => name.split(" ").map((part) => part[0]).join("");

function card({ text, name, color }) {
  return `<figure class="card review">
        <blockquote>“${text}”</blockquote>
        <figcaption>
          <span class="review-avatar" style="--avatar:${color}" aria-hidden="true">${initials(name)}${playLogo}</span>
          <span><strong>${name}</strong><small><span class="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span> Google Play</small></span>
        </figcaption>
      </figure>`;
}

export function reviews() {
  return `<section class="band reviews" aria-labelledby="reviews-heading">
    <div class="container section">
      <div class="section-head">
        <h2 id="reviews-heading">What people say on Google Play</h2>
        <p class="review-rating">${playLogo}<strong>${site.playRating}</strong><span class="stars" aria-hidden="true">★★★★★</span>on Google Play</p>
      </div>
      <div class="scroll-row">
      ${REVIEWS.map(card).join("\n      ")}
      </div>
      <p class="reviews-more"><a class="btn" href="${site.playStoreUrl}" target="_blank" rel="noopener">${playLogo}See all reviews on Google Play</a></p>
    </div>
  </section>`;
}
