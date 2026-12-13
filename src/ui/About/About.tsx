import { Flex } from "@shared/ui/Flex";
import { Typography } from "@shared/ui/Typography";
import { usePath } from "@ui/ConferenceContext";

type Props = { topics: string[] };

export const About = ({ topics }: Props) => {
  const path = usePath();
  return (
    <Flex direction="column" gap="8">
      <Flex direction="column" gap="4">
        <Typography variant="body">
          The main idea of the conference is to provide a platform and forum for researchers and
          developers from academia and industry from various countries working in the area of theory
          and applications of distributed computer and communication networks, mathematical
          modeling, methods of control and optimization of distributed systems, by offering them a
          unique opportunity to share their views as well as discuss the prospective developments
          and pursue collaboration in this area.
        </Typography>
        <Typography variant="body">
          The working languages of the Conference are Russian and English.
        </Typography>
      </Flex>

      <Flex direction="column" gap="3">
        <Typography as="h3" variant="title" className="text-center sm:text-left md:mt-0">
          Proceedings
        </Typography>
        <Typography variant="body">
          Traditionally, the accepted and presented DCCN papers are published in the Conference
          Proceedings volume (included into the Russian Science Citation Index).&nbsp; The revised
          selected submissions in English, recommended by the Program Committee, also appear as a
          stand-alone volume of selected extended papers published by Springer (indexed in Scopus
          and Web of Science).
        </Typography>
      </Flex>

      <Flex
        direction="column"
        gap="4"
        align="center"
        className="sm:flex-row-reverse sm:items-start sm:gap-8"
      >
        <img
          src={path("/images/undraw_create_f05x.svg")}
          alt="Ideas image"
          className="w-4/5 sm:w-1/3 sm:shrink-0 lg:w-1/4"
        />
        <Flex direction="column" gap="4" className="min-w-0 flex-1">
          <Typography as="h3" variant="title" className="text-center sm:text-left md:mt-0">
            Topics
          </Typography>

          <Typography variant="body">
            Conference topics include, but are not limited to these.
          </Typography>

          <ul className="list-disc ps-8">
            {topics.map((topic) => (
              <li key={topic}>
                <Typography variant="body" as="span">
                  {topic}
                </Typography>
              </li>
            ))}
          </ul>
        </Flex>
      </Flex>
    </Flex>
  );
};
