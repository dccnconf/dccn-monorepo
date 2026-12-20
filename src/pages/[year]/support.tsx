import { EmptyPagePlaceholder } from "@ui/EmptyPagePlaceholder";
import { getConference } from "@shared/lib/data";
import type { GetStaticPropsContext } from "next";
import { getYearsWithPage } from "@shared/lib/data";
import { Layout } from "@ui/Layout";
import { Link } from "@shared/ui/Link";
import nextI18NextConfig from "@shared/config/next-i18next.config.mjs";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Typography } from "@shared/ui/Typography";
import { useTranslation } from "next-i18next/pages";

type Props = Awaited<ReturnType<typeof getStaticProps>>["props"];

export const getStaticPaths = () => {
  return {
    paths: nextI18NextConfig.i18n.locales.flatMap((locale) =>
      getYearsWithPage("support").map((year) => ({ params: { year }, locale })),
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
        ["common", "support"],
        nextI18NextConfig,
      )),
      site: getConference(year),
    },
  };
};

const SupportPage = ({ site }: Props) => {
  const { t } = useTranslation("support");
  return (
    <Layout site={site} active="support" title={t("title")}>
      <section className="container mx-auto md:w-3/4 px-4 md:px-0" id="contact">
        <EmptyPagePlaceholder
          imageName="undraw_envelope_n8lc.svg"
          imageAlt="Envelope image"
          scale="2/5"
        >
          <Typography as="h1" variant="heading">
            {t("heading")}
          </Typography>
          <Typography
            variant="body"
            className="text-gray-800 text-center md:text-left px-4 md:px-0"
          >
            If you have any questions, please write us:
            <br />
            <Link
              isExternal
              href={`mailto:${site.contact}`}
              className="text-blue-600 hover:underline"
            >
              {site.contact}
            </Link>
            .
          </Typography>
        </EmptyPagePlaceholder>
      </section>
    </Layout>
  );
};
export default SupportPage;
