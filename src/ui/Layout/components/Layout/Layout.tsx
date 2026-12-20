import type { Conference } from "@shared/lib/data";
import { ConferenceContext } from "@ui/ConferenceContext";
import { Footer } from "../Footer/Footer";
import { default as Head } from "next/head";
import { Navbar } from "../Navbar/Navbar";
import type { ReactNode } from "react";

export type Section = "conference" | "authors" | "program" | "support";

type Props = {
  site: Conference;
  title?: string;
  active: Section;
  children: ReactNode;
};

export const Layout = (props: Props) => {
  const { site, title, active, children } = props;
  const name = `DCCN'${site.year}`;
  const icons = "/common/favicon";
  const pageTitle = title ? `${title} | ${name}` : name;

  return (
    <ConferenceContext.Provider value={site}>
      <Head>
        <link rel="apple-touch-icon" sizes="180x180" href={`${icons}/apple-touch-icon.png`} />
        <link rel="icon" type="image/png" sizes="32x32" href={`${icons}/favicon-32x32.png`} />
        <link rel="icon" type="image/png" sizes="16x16" href={`${icons}/favicon-16x16.png`} />
        <link rel="manifest" href={`${icons}/site.webmanifest`} />
        <link rel="mask-icon" href={`${icons}/safari-pinned-tab.svg`} color="#5bbad5" />
        <meta name="msapplication-config" content={`${icons}/browserconfig.xml`} />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="description" content={`${name} International Conference`} />
        <meta property="og:image" content="https://dccn.ru/common/images/dccn-logo.png" />
        <meta property="og:title" content={pageTitle} />
        <meta name="twitter:card" content="summary_large_image" />
        <title>{pageTitle}</title>
      </Head>
      <header className="w-full relative z-30">
        <Navbar active={active} />
      </header>
      <main>{children}</main>
      <footer className="border-t-2 border-gray-300">
        <Footer />
      </footer>
    </ConferenceContext.Provider>
  );
};
