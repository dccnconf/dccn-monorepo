import type { AppProps } from "next/app";
import { appWithTranslation } from "next-i18next/pages";
import { config } from "@fortawesome/fontawesome-svg-core";
import nextI18NextConfig from "../shared/types/next-i18next.config.mjs";

import "@fortawesome/fontawesome-svg-core/styles.css";
import "../shared/styles/tailwind.css";

config.autoAddCss = false;

const App = ({ Component, pageProps }: AppProps) => {
  return <Component {...pageProps} />;
};

export default appWithTranslation(App, nextI18NextConfig);
