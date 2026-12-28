// The AI models in Hubnex AI, by family and by the cheapest plan that includes them.
// Plans are cumulative: Pro includes every Free model, Max includes every Free and Pro model.
// Update this list when the app's models change; the model strip and the pricing table use it.
// "color" tints the family's names in the scrolling model strip.
// Each family also has an "Auto" option in the app that picks the best model of that family.

export const PLANS = ["free", "pro", "max"];
export const PLAN_NAMES = { free: "Free", pro: "Pro", max: "Max" };

export const modelFamilies = [
  {
    name: "ChatGPT",
    maker: "OpenAI",
    logo: "chatgpt",
    color: "#10a37f",
    models: [
      { name: "GPT-6 Luna", plan: "free" },
      { name: "GPT-6.1 Terra", plan: "pro" },
      { name: "GPT-6.1 Sol", plan: "max" },
    ],
  },
  {
    name: "Claude",
    maker: "Anthropic",
    logo: "claude",
    color: "#d97757",
    models: [
      { name: "Claude Haiku 5.5", plan: "free" },
      { name: "Claude Sonnet 5.5", plan: "pro" },
      { name: "Claude Opus 5.5", plan: "max" },
    ],
  },
  {
    name: "Gemini",
    maker: "Google",
    logo: "gemini",
    color: "#4f8ff7",
    models: [
      { name: "Gemini 3.5 Flash-Lite", plan: "free" },
      { name: "Gemini 3.1 Flash-Lite", plan: "free" },
      { name: "Gemini 2.5 Flash-Lite", plan: "free" },
      { name: "Gemini 3.8 Flash", plan: "pro" },
      { name: "Gemini 3.1 Pro", plan: "max" },
    ],
  },
  {
    name: "DeepSeek",
    maker: "DeepSeek",
    logo: "deepseek",
    color: "#4d6bfe",
    models: [
      { name: "DeepSeek Flash", plan: "free" },
      { name: "DeepSeek V4 Pro", plan: "pro" },
    ],
  },
  {
    name: "Grok",
    maker: "xAI",
    logo: "grok",
    color: "#8b93a3",
    models: [
      { name: "Grok 4.3", plan: "free" },
      { name: "Grok 4.7", plan: "max" },
    ],
  },
  {
    name: "Qwen",
    maker: "Alibaba",
    logo: "qwen",
    color: "#7c5cff",
    models: [
      { name: "Qwen 3.8 Flash", plan: "free" },
      { name: "Qwen 3.7 Plus", plan: "pro" },
      { name: "Qwen 3.7 Max", plan: "max" },
    ],
  },
  {
    name: "Perplexity",
    maker: "Perplexity",
    logo: "perplexity",
    color: "#20b8cd",
    models: [
      { name: "Perplexity Sonar", plan: "free" },
    ],
  },
];

// Totals, used on the pages as {{familyCount}} and {{modelCount}} (chat models; GPT Image 2 for images is extra).
export const familyCount = modelFamilies.length;
export const modelCount = modelFamilies.reduce((sum, family) => sum + family.models.length, 0);
