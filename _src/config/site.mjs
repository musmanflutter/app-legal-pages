// Site-wide settings shared by every page.

export const site = {
  name: "Hubnex AI",
  origin: "https://www.hubnexai.com",
  developer: "BisonTech Studio",
  email: "support@hubnexai.com",

  // Tracked link used by every "Get it on Google Play" button.
  downloadUrl: "https://get.hubnexai.com/website",
  // Canonical store listing, used in structured data.
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.hubnexai.app",

  // Rating shown on the Google Play listing, used on the pages as {{rating}} (checked 2026-12-28).
  playRating: "4.7",

  // Launch video on YouTube. It opens from the "Watch the full video" button, and only loads after a click.
  launchVideoId: "KdRGLEuoh5s",

  // GA4 Measurement ID of the "Hubnex AI Website" stream in the "hubnex-ai" property
  // (Admin → Data streams → Hubnex AI Website). Empty = no tracking script.
  gaMeasurementId: "G-MNJGT72RNT",
  googleSiteVerification: "sP17MAwv-gsEXH-8gEg8Fd1sJLe9FFYaPk5ei3I96aE",

  // Shown when a link is shared on social media (1200×630).
  shareImage: "/assets/share-image.png",
};

// Official social media accounts. Empty url = a visible "link pending" chip in the
// footer. Filled urls also go into the Organization schema (sameAs) for Google.
export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/hubnexai/" },
  { name: "TikTok", url: "https://www.tiktok.com/@hubnexai" },
  { name: "YouTube", url: "https://www.youtube.com/@hubnexai" },
  { name: "Facebook", url: "https://www.facebook.com/hubnexai" },
];

// Header navigation. An entry with "items" has a dropdown list: "href" is its overview page and "all" is the
// text of the link to that page inside the list. "key" matches a page's "nav" field so the right
// top-level item is highlighted.
export const nav = [
  {
    key: "features",
    label: "Features",
    href: "/features/",
    all: "See all features",
    items: [
      ["AI image generator", "/ai-image-generator/"],
      ["Chat with PDF", "/chat-with-pdf/"],
      ["AI web search", "/ai-web-search/"],
      ["AI writing assistant", "/ai-writing-assistant/"],
    ],
  },
  {
    key: "students",
    label: "Use cases",
    href: "/use-cases/",
    all: "See all use cases",
    items: [
      ["AI for students", "/ai-for-students/"],
      ["AI homework helper", "/ai-homework-helper/"],
    ],
  },
  {
    key: "compare",
    label: "Compare",
    href: "/compare/",
    all: "See all comparisons",
    items: [
      ["Hubnex AI vs ChatGPT", "/hubnex-ai-vs-chatgpt/"],
      ["Hubnex AI vs Claude", "/hubnex-ai-vs-claude/"],
      ["Hubnex AI vs Perplexity", "/hubnex-ai-vs-perplexity/"],
      ["Hubnex AI vs Poe", "/hubnex-ai-vs-poe/"],
      ["AI Fiesta alternative", "/ai-fiesta-alternative/"],
      ["ChatGPT alternative", "/chatgpt-alternative/"],
    ],
  },
  { key: "pricing", label: "Pricing", href: "/pricing/" },
  { key: "blog", label: "Blog", href: "/blog/" },
];

export const footerColumns = [
  {
    title: "Product",
    links: [
      ["All-in-one AI app", "/"],
      ["Free AI assistant app", "/free-ai-assistant-app/"],
      ["ChatGPT alternative", "/chatgpt-alternative/"],
      ["Free AI prompt library", "/prompts/"],
      ["Pricing & limits", "/pricing/"],
    ],
  },
  {
    title: "Features",
    links: [
      ["All features", "/features/"],
      ["AI image generator", "/ai-image-generator/"],
      ["Chat with PDF", "/chat-with-pdf/"],
      ["AI with web search", "/ai-web-search/"],
      ["AI writing assistant", "/ai-writing-assistant/"],
    ],
  },
  {
    title: "Use cases",
    links: [
      ["All use cases", "/use-cases/"],
      ["AI for students", "/ai-for-students/"],
      ["AI homework helper", "/ai-homework-helper/"],
    ],
  },
  {
    title: "Compare",
    links: [
      ["All comparisons", "/compare/"],
      ["Hubnex AI vs ChatGPT", "/hubnex-ai-vs-chatgpt/"],
      ["Hubnex AI vs Claude", "/hubnex-ai-vs-claude/"],
      ["Hubnex AI vs Perplexity", "/hubnex-ai-vs-perplexity/"],
      ["Hubnex AI vs Poe", "/hubnex-ai-vs-poe/"],
      ["AI Fiesta alternative", "/ai-fiesta-alternative/"],
      ["Blog", "/blog/"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about/"],
      ["Privacy policy", "/privacy"],
      ["Terms of use", "/terms"],
      ["Delete account", "/delete-account"],
    ],
  },
];

// Directory badges shown in the homepage footer. They must stay as normal crawlable links
// (no nofollow, not hidden). Startup Fame's bot checks its link, so keep that markup exactly as given.
export const footerBadges = [
  `<a href="https://dang.ai" target="_blank" rel="dofollow noopener"><img src="https://assets.dang.ai/badges/dang-verified-dark.png" alt="Verified on DANG!" width="160" height="58" loading="lazy" /></a>`,
  `<a href="https://startupfa.me/s/hubnex-ai?utm_source=hubnexai.com" target="_blank"><img src="https://startupfa.me/badge?t=small&theme=default" alt="Hubnex AI - Featured on Startup Fame" width="240" height="36" /></a>`,
];
