import nextI18NextConfig from "./src/shared/config/next-i18next.config.mjs";
import { readFileSync } from "node:fs";

const sites = JSON.parse(readFileSync(new URL("./data/site.json", import.meta.url), "utf8"));
const currentYear = sites
  .map((entry) => entry.year)
  .sort()
  .at(-1);

/** @type {import("next").NextConfig} */
const config = {
  i18n: nextI18NextConfig.i18n,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  redirects: () => {
    return [{ source: "/", destination: `/${currentYear}`, permanent: false }];
  },
};
export default config;
