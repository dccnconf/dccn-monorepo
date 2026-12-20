import { CFP } from "@ui/CFP";
import { getConference } from "@shared/lib/data";
import type { GetStaticPropsContext } from "next";
import { getYearsWithPage } from "@shared/lib/data";
import { Layout } from "@ui/Layout";
import nextI18NextConfig from "@shared/config/next-i18next.config.mjs";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Typography } from "@shared/ui/Typography";
import { useTranslation } from "next-i18next/pages";

type Props = Awaited<ReturnType<typeof getStaticProps>>["props"];

export const getStaticPaths = () => {
  return {
    paths: nextI18NextConfig.i18n.locales.flatMap((locale) =>
      getYearsWithPage("authors").map((year) => ({ params: { year }, locale })),
    ),
    fallback: false,
  };
};

export const getStaticProps = async (context: GetStaticPropsContext) => {
  const year = context.params?.["year"];
  if (typeof year !== "string") throw new Error("Missing year");

  return {
    props: {
      ...(await serverSideTranslations(
        context.locale ?? "en",
        ["common", "authors"],
        nextI18NextConfig,
      )),
      site: getConference(year),
    },
  };
};

const AuthorsPage = (props: Props) => {
  const { site } = props;
  const { t } = useTranslation("authors");

  return (
    <Layout site={site} active="authors" title={t("title")}>
      <section className="container mx-auto md:w-3/4 px-4 md:px-0 mb-12" id="top">
        <Typography as="h1" className="text-center font-extrabold text-3xl md:text-5xl lg:mt-12">
          {t("heading")}
        </Typography>
        <CFP className="pt-6 md:container mx-6 md:mx-auto text-gray-600 lg:w-1/2" />
      </section>
    </Layout>
  );
};
export default AuthorsPage;
