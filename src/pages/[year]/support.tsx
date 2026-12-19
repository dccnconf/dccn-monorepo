import { EmptyPagePlaceholder } from "@ui/EmptyPagePlaceholder";
import { getConference } from "@shared/lib/data";
import type { GetStaticPropsContext } from "next";
import { getYearsWithPage } from "@shared/lib/data";
import { Layout } from "@ui/Layout";
import { Link } from "@shared/ui/Link";
import { Typography } from "@shared/ui/Typography";

type Props = ReturnType<typeof getStaticProps>["props"];

export const getStaticPaths = () => {
  return {
    paths: getYearsWithPage("support").map((year) => ({ params: { year } })),
    fallback: false,
  };
};
export const getStaticProps = (context: GetStaticPropsContext) => {
  const year = context.params?.["year"];
  if (typeof year !== "string") throw new Error("Missing year");
  return { props: { site: getConference(year) } };
};
const SupportPage = ({ site }: Props) => {
  return (
    <Layout site={site} active="support" title="Support">
      <section className="container mx-auto md:w-3/4 px-4 md:px-0" id="contact">
        <EmptyPagePlaceholder
          imageName="undraw_envelope_n8lc.svg"
          imageAlt="Envelope image"
          scale="2/5"
        >
          <Typography as="h1" variant="heading">
            Contact Us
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
