import { Flex } from "@shared/ui/Flex";
import { Typography } from "@shared/ui/Typography";
import { useTranslation } from "next-i18next/pages";

type Props = {
  topics: string[];
  description?: string;
  languages?: string;
  proceedingsTitle?: string;
  proceedingsBody?: string;
  topicsTitle?: string;
  topicsIntro?: string;
};

export const About = (props: Props) => {
  const { t } = useTranslation("home");
  const {
    topics,
    description = t("about.description"),
    languages = t("about.languages.description"),
    proceedingsTitle = t("about.proceedings.title"),
    proceedingsBody = t("about.proceedings.description"),
    topicsTitle = t("about.topics.title"),
    topicsIntro = t("about.topics.intro"),
  } = props;

  return (
    <Flex direction="column" gap="8">
      <Flex direction="column" gap="4">
        <Typography variant="body">{description}</Typography>
        <Typography variant="body">{languages}</Typography>
      </Flex>

      <Flex direction="column" gap="3">
        <Typography as="h3" variant="title" className="text-center sm:text-left md:mt-0">
          {proceedingsTitle}
        </Typography>
        <Typography variant="body">{proceedingsBody}</Typography>
      </Flex>

      <Flex
        direction="column"
        gap="4"
        align="center"
        className="sm:flex-row-reverse sm:items-start sm:gap-8"
      >
        <img
          src="/common/images/undraw_create_f05x.svg"
          alt="Ideas image"
          className="w-4/5 sm:w-1/3 sm:shrink-0 lg:w-1/4"
        />
        <Flex direction="column" gap="4" className="min-w-0 flex-1">
          <Typography as="h3" variant="title" className="text-center sm:text-left md:mt-0">
            {topicsTitle}
          </Typography>

          <Typography variant="body">{topicsIntro}</Typography>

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
