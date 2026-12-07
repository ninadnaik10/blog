export const SITE = "https://blog.ninadnaik.me";
export const PERSON_ID = "https://ninadnaik.me/#person";
export const PAGE_TITLE = "Ninad Naik - Essays and Notes on Technology | Blog";
export const PAGE_DESCRIPTION =
  "Essays and notes by Ninad Naik on learning, books, and technology, from focus and social media to Linux and everyday tools.";
export const POLICY = "ai-train=yes, search=yes, ai-input=yes";
export const DISCOVERY_LINK =
  '</llms.txt>; rel="describedby"; type="text/plain"';
export const INDEXNOW_KEY = "129000d4dc946fd21e0fcdcd43e88305";

/** Titles that cannot hit 50-60 chars with a brand suffix alone. */
const TITLE_OVERRIDES = {
  "Be Good at One Thing": "Be Good at One Thing: A Master of One? | Ninad Naik",
  "The Man in the Iron Lung":
    "The Man in the Iron Lung: Paul Alexander | Ninad Naik",
  "What is Crypto Currency?":
    "What is Crypto Currency? | Note by Ninad Naik, 2021",
};

export function fitTitle(title) {
  if (TITLE_OVERRIDES[title]) return TITLE_OVERRIDES[title];
  if (title.length >= 50 && title.length <= 60) return title;
  const brands = [
    " | Ninad Naik",
    " | Ninad Naik's Blog",
    " | Essays by Ninad Naik",
  ];
  for (const brand of brands) {
    const candidate = `${title}${brand}`;
    if (candidate.length >= 50 && candidate.length <= 60) return candidate;
  }
  const essay = `${title}, an essay by Ninad Naik`;
  if (essay.length >= 50 && essay.length <= 60) return essay;
  return title.length > 60 ? title.slice(0, 60) : `${title} | Ninad Naik`;
}

export function fitDescription(primary, fallback = "") {
  const clean = (value) =>
    value
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  const source = clean(`${primary || ""} ${fallback || ""}`);
  const sentences = source.split(/(?<=[.!?])\s+/).filter(Boolean);
  let text = "";
  for (const sentence of sentences) {
    const next = text ? `${text} ${sentence}` : sentence;
    if (next.length <= 160) {
      text = next;
      if (text.length >= 120) return text;
      continue;
    }
    if (text.length >= 120) return text;
    let extra = text;
    for (const word of sentence.split(" ")) {
      const trial = extra ? `${extra} ${word}` : word;
      if (trial.length > 157) break;
      extra = trial;
    }
    extra = extra.replace(/[,:;]+$/, "");
    if (!/[.!?]$/.test(extra)) extra = `${extra}.`;
    return extra.length <= 160 ? extra : text;
  }
  return text;
}
