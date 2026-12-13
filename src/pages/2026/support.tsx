import { conference } from "@lib/conference";
import { Layout } from "@components/Layout";
import { EmptyPagePlaceholder } from "@components/EmptyPagePlaceholder";
export const getStaticProps = () => {
  return { props: { site: conference() } };
};
const SupportPage = ({ site }: ReturnType<typeof getStaticProps>["props"]) => {
  return (
    <Layout site={site} active="support" title="Support">
      <section className="container mx-auto md:w-3/4 px-4 md:px-0" id="contact">
        <EmptyPagePlaceholder
          imageName="undraw_envelope_n8lc.svg"
          imageAlt="Envelope image"
          scale="2/5"
        >
          <h1 className="h2">Contact Us</h1>
          <p className="text-gray-800 text-xl text-center md:text-left px-4 md:px-0">
            If you have any questions, please write us:
            <br />
            <a href={`mailto:${site.contact}`} className="text-blue-600 hover:underline">
              {site.contact}
            </a>
            .
          </p>
        </EmptyPagePlaceholder>
      </section>
    </Layout>
  );
};
export default SupportPage;
