import { Layout } from "@components/Layout";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faStar } from "@fortawesome/free-regular-svg-icons";
import { SpeakerSmallCard } from "@components/SpeakerSmallCard";
import { KeynoteSpeakerCard } from "@components/KeynoteSpeakerCard";
import { default as Markdown } from "react-markdown";
import type { GetStaticPropsContext } from "next";
import { conference } from "@lib/conference";
import { speakers } from "@lib/people";
import { keynote as loadKeynote } from "@lib/keynotes";
export const getStaticPaths = () => {
  return {
    paths: speakers()
      .filter((s) => !s.tba)
      .map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  };
};
export const getStaticProps = (context: GetStaticPropsContext) => {
  const slug = context.params?.["slug"];
  if (typeof slug !== "string") throw new Error("Missing speaker");
  return { props: { site: conference(), keynote: loadKeynote(slug) } };
};
const KeynotePage = ({ site, keynote }: ReturnType<typeof getStaticProps>["props"]) => {
  return (
    <Layout active="conference" site={site} title="Keynote">
      <section className="container mx-auto my-12 py-12">
        <article className="container mx-auto md:w-2/3 pb-12 p-8">
          <p className="mb-1 font-extrabold md:text-2xl text-indigo-600">
            <FontAwesomeIcon icon={faStar} />
            <span className="ml-2">Keynote</span>
          </p>
          <h1 className="text-2xl md:text-4xl text-center md:text-left leading-10 font-extrabold">
            {keynote.title}
          </h1>
          <SpeakerSmallCard speaker={keynote.speaker} className="mt-4 font-medium text-gray-600" />
          {keynote.speaker.coauthor ? (
            <SpeakerSmallCard
              speaker={keynote.speaker.coauthor}
              className="mt-4 font-medium text-gray-600"
            />
          ) : null}
          <div className="my-12 text-xl leading-tight text-gray-700 markdown-box">
            <Markdown>{keynote.abstract}</Markdown>
          </div>
          {keynote.speaker.presentation ? (
            <a
              href={
                keynote.speaker.presentation.startsWith("/")
                  ? `/${site.year}${keynote.speaker.presentation}`
                  : keynote.speaker.presentation
              }
              target="_blank"
              className="text-blue-500 hover:underline"
            >
              <FontAwesomeIcon icon={faFilePdf} size="lg" className="mr-2 text-purple-500" />
              Presentation
            </a>
          ) : null}
        </article>
        <div className="container mx-auto mt-12 bg-indigo-100">
          <div className="container md:w-2/3 mx-auto p-8 items-start">
            <h3 className="text-2xl md:text-4xl font-extrabold text-center lg:text-center">
              About the speaker
            </h3>
            <div className="flex-grow w-full mt-12">
              <KeynoteSpeakerCard speaker={keynote.speaker} enableLink={false} />
              <div className="mt-12 md:text-lg leading-tight text-gray-800 markdown-box">
                <Markdown>{keynote.bio}</Markdown>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default KeynotePage;
