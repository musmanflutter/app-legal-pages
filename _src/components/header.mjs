// Site header: logo, centered main navigation, download button and the phone menu.
// Desktop: hovering (or tabbing to) a name opens its list with CSS only, and clicking the name opens its overview page.
// Phones: the menu and its groups are <details> elements, so they work without JavaScript.
// _src/scripts/nav-dropdown.js only adds closing on outside tap or Escape.
import { site, nav } from "../config/site.mjs";
import { logo } from "./logo.mjs";

const downloadIcon = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12M6 11l6 6 6-6M5 21h14"/></svg>`;
const chevron = `<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`;
const menuIcon = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`;

const current = (href, page) => (href === page.url ? ' aria-current="page"' : "");
const active = (entry, page) => (entry.key === page.nav ? ' class="is-active"' : "");
const links = (entry, page) =>
  entry.items.map(([label, href]) => `<a href="${href}"${current(href, page)}>${label}</a>`).join("");
const seeAll = (entry, page) => `<a class="nav-all" href="${entry.href}"${current(entry.href, page)}>${entry.all}</a>`;
const plain = (entry, page) => `<a href="${entry.href}"${active(entry, page)}${current(entry.href, page)}>${entry.label}</a>`;

function desktopItem(entry, page) {
  if (!entry.items) return plain(entry, page);
  return `<div class="nav-drop"><a href="${entry.href}"${active(entry, page)}${current(entry.href, page)}>${entry.label}${chevron}</a><div class="nav-drop-panel">${links(entry, page)}${seeAll(entry, page)}</div></div>`;
}

function mobileItem(entry, page) {
  if (!entry.items) return plain(entry, page);
  return `<details class="nav-group"><summary${active(entry, page)}>${entry.label}${chevron}</summary><div class="nav-group-panel">${seeAll(entry, page)}${links(entry, page)}</div></details>`;
}

export function header(page) {
  return `<header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="/">
          ${logo()}
        </a>
        <nav class="nav-links" aria-label="Main">
          ${nav.map((e) => desktopItem(e, page)).join("\n          ")}
        </nav>
        <div class="header-actions">
          <a class="btn btn-primary btn-small" href="${site.downloadUrl}" target="_blank" rel="noopener">${downloadIcon}Get the app</a>
          <details class="nav-menu">
            <summary aria-label="Menu">${menuIcon}</summary>
            <nav aria-label="Mobile">
              ${nav.map((e) => mobileItem(e, page)).join("\n              ")}
            </nav>
          </details>
        </div>
      </div>
    </header>`;
}
