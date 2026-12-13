import { conference } from "@lib/conference";
import { Layout } from "@components/Layout";
import { CFP } from "@components/CFP";
export const getStaticProps = () => {
  return { props: { site: conference() } };
};
const AuthorsPage = ({ site }: ReturnType<typeof getStaticProps>["props"]) => {
  return (
    <Layout site={site} active="authors" title="Authors">
      <section className="container mx-auto md:w-3/4 px-4 md:px-0 mb-12" id="top">
        <h1 className="text-center font-extrabold text-3xl md:text-5xl lg:mt-12">
          Instructions for Authors
        </h1>
        <CFP className="pt-6 md:container mx-6 md:mx-auto text-gray-600 lg:w-1/2" />
      </section>
    </Layout>
  );
};
export default AuthorsPage;
