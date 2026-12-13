import { Typography } from "@shared/ui/Typography";
import { usePath } from "@ui/ConferenceContext";
export const About = ({ topics }: { topics: string[] }) => {
  const path = usePath();
  return (
    <>
      <Typography as="div" variant="lead">
        <p className="mt-8">
          The main idea of the conference is to provide a platform and forum for researchers and
          developers from academia and industry from various countries working in the area of theory
          and applications of distributed computer and communication networks, mathematical
          modeling, methods of control and optimization of distributed systems, by offering them a
          unique opportunity to share their views as well as discuss the prospective developments
          and pursue collaboration in this area.
        </p>
        <p>The working languages of the Conference are Russian and English.</p>
      </Typography>
      <div className="py-4">
        <div className="block">
          <div className="">
            <Typography
              as="h3"
              variant="title"
              className="text-center sm:text-left mt-4 sm:mt-0 mb-3"
            >
              Proceedings
            </Typography>
            <Typography variant="lead">
              Traditionally, the accepted and presented DCCN papers are published in the Conference
              Proceedings volume (included into the Russian Science Citation Index).&nbsp; The
              revised selected submissions in English, recommended by the Program Committee, also
              appear as a stand-alone volume of selected extended papers published by Springer
              (indexed in Scopus and Web of Science).
            </Typography>
          </div>
        </div>
      </div>
      <Typography as="div" variant="lead" className="mt-8">
        <div>
          <img
            src={path("/images/undraw_create_f05x.svg")}
            alt="Ideas image"
            className="w-4/5 sm:w-1/3 lg:w-1/4 sm:float-right mx-auto sm:ml-8 pt-3"
          />
          <div>
            <Typography
              as="h3"
              variant="title"
              className="mb-3 text-center sm:text-left mt-4 sm:mt-0"
            >
              Topics
            </Typography>
            <p>Conference topics include, but are not limited to these.</p>
          </div>
        </div>
        <div className="mt-4">
          <Topics topics={topics} />
        </div>
      </Typography>
    </>
  );
};
const Topics = ({ topics }: { topics: string[] }) => {
  return (
    <div>
      <ul className="list-disc ml-8">
        {topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </div>
  );
};
