import { CFP } from "@ui/CFP";
import { getConference } from "@shared/lib/data";
import type { GetStaticPropsContext } from "next";
import { getYearsWithPage } from "@shared/lib/data";
import { Layout } from "@ui/Layout";
import { Typography } from "@shared/ui/Typography";

type Props = ReturnType<typeof getStaticProps>["props"];

export const getStaticPaths = () => {
  return {
    paths: getYearsWithPage("authors").map((year) => ({ params: { year } })),
    fallback: false,
  };
};
export const getStaticProps = (context: GetStaticPropsContext) => {
  const year = context.params?.["year"];
  if (typeof year !== "string") throw new Error("Missing year");
  return { props: { site: getConference(year) } };
};

const AuthorsPage = ({ site }: Props) => {
  return (
    <Layout site={site} active="authors" title="Authors">
      <section className="container mx-auto md:w-3/4 px-4 md:px-0 mb-12" id="top">
        <Typography as="h1" className="text-center font-extrabold text-3xl md:text-5xl lg:mt-12">
          Instructions for Authors
        </Typography>
        <CFP className="pt-6 md:container mx-6 md:mx-auto text-gray-600 lg:w-1/2" />
      </section>
    </Layout>
  );
};
export default AuthorsPage;
