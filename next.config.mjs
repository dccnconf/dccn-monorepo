import nextI18NextConfig from "./next-i18next.config.mjs";
import { readFileSync } from "node:fs";

const sites = JSON.parse(readFileSync(new URL("./data/site.json", import.meta.url), "utf8"));
const currentYear = sites
  .map((entry) => entry.year)
  .sort()
  .at(-1);

/** @type {import("next").NextConfig} */
const config = {
  i18n: nextI18NextConfig.i18n,
  redirects: () => {
    return [{ source: "/", destination: `/${currentYear}`, permanent: false }];
  },
};
export default config;
