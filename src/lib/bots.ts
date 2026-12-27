/** Known crawlers, link checkers and scripts: never counted as views, impressions or clicks. */
export const BOT_UA = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|preview|monitor|uptime|pingdom|headless|lighthouse|python|curl|wget|go-http|java\/|axios|node-fetch|okhttp|scrapy|semrush|ahrefs|mj12|dataforseo|petal|bytespider|gptbot|claude|anthropic|perplexity|ccbot|chatgpt|meta-external|applebot|yandex|baidu/i;
export const isBot = (ua: string | null) => !ua || BOT_UA.test(ua);
