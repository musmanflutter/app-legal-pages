// The Hubnex AI logo (symbol + wordmark) as image files, so the site shows the real brand lettering.
// Two versions: white lettering for the dark theme, dark lettering for the light theme.
// styles/header.css shows the right one for the current theme.
// To swap the artwork, replace assets/logo_text_light.png and assets/logo_text_dark.png
// (and update LOGO_WIDTH / LOGO_HEIGHT below to the new file size).
const LOGO_WIDTH = 382;
const LOGO_HEIGHT = 72;

export function logo({ lazy = false } = {}) {
  const loading = lazy ? ' loading="lazy"' : "";
  return `<img class="logo logo-for-dark" src="/assets/logo_text_light.png" alt="Hubnex AI" width="${LOGO_WIDTH}" height="${LOGO_HEIGHT}"${loading} />
          <img class="logo logo-for-light" src="/assets/logo_text_dark.png" alt="Hubnex AI" width="${LOGO_WIDTH}" height="${LOGO_HEIGHT}"${loading} />`;
}
