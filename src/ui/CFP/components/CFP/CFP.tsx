import { Flex } from "@shared/ui/Flex";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "@shared/ui/Link";
import { Typography } from "@shared/ui/Typography";
import { useConference } from "@ui/ConferenceContext";
import { useTranslation } from "next-i18next/pages";
import { faArchive, faFilePdf, faLink } from "@fortawesome/free-solid-svg-icons";

type Props = {
  className?: string;
  intro?: string;
  introEnd?: string;
  templateRu?: string;
  templateEn?: string;
  overleafIntro?: string;
  overleafRu?: string;
  overleafEn?: string;
  blindReview?: string;
  springerTitle?: string;
  springerBody?: string;
  springerPrevious?: string;
  extendedIntro?: string;
  springerTemplate?: string;
  codeOfConduct?: string;
};

export const CFP = (props: Props) => {
  const site = useConference();
  const { t } = useTranslation("authors");
  const {
    className = "",
    intro = t("cfp.intro"),
    introEnd = t("cfp.introEnd"),
    templateRu = t("cfp.templateRu"),
    templateEn = t("cfp.templateEn"),
    overleafIntro = t("cfp.overleafIntro"),
    overleafRu = t("cfp.overleafRu", { year: site.year }),
    overleafEn = t("cfp.overleafEn", { year: site.year }),
    blindReview = t("cfp.blindReview"),
    springerTitle = t("cfp.springerTitle"),
    springerBody = t("cfp.springerBody"),
    springerPrevious = t("cfp.springerPrevious"),
    extendedIntro = t("cfp.extendedIntro"),
    springerTemplate = t("cfp.springerTemplate"),
    codeOfConduct = t("cfp.codeOfConduct"),
  } = props;

  return (
    <Flex direction="column" gap="8" className={className}>
      <Typography variant="body">
        {intro}{" "}
        <Link isExternal variant="indigo" href="https://uconfy.com" target="_blank">
          uConfy.com
        </Link>
        {introEnd}
      </Typography>

      <Flex direction="column" align="start" gap="4" className="pl-8">
        <Link
          isExternal
          variant="indigo"
          href={`/${site.year}/downloads/DCCN${site.year}_LaTeX_RU.zip`}
        >
          <FontAwesomeIcon icon={faArchive} size="lg" className="mr-3" />
          <span className="md:text-lg align-middle">{templateRu}</span>
        </Link>
        <Link
          isExternal
          variant="indigo"
          href={`/${site.year}/downloads/DCCN${site.year}_LaTeX_ENG.zip`}
        >
          <FontAwesomeIcon icon={faArchive} size="lg" className="mr-3" />
          <span className="md:text-lg align-middle">{templateEn}</span>
        </Link>
      </Flex>

      <Flex direction="column" gap="4">
        <Typography variant="body">{overleafIntro}</Typography>

        <Flex direction="column" align="start" gap="4" className="pl-8">
          <Link isExternal variant="indigo" href={site.overleaf.ru} target="_blank">
            <FontAwesomeIcon icon={faLink} size="lg" className="mr-3" />
            <span className="text-lg align-middle">{overleafRu}</span>
          </Link>
          <Link isExternal variant="indigo" href={site.overleaf.en} target="_blank">
            <FontAwesomeIcon icon={faLink} size="lg" className="mr-3" />
            <span className="text-lg align-middle">{overleafEn}</span>
          </Link>
        </Flex>
      </Flex>

      <Typography variant="body">{blindReview}</Typography>

      <Flex direction="column" gap="4">
        <Typography as="h3" variant="subheading" className="md:mt-0">
          {springerTitle}
        </Typography>
        <Typography variant="body">{springerBody}</Typography>
      </Flex>

      <div className="container mx-auto">
        <Flex align="center" justify="around" className="px-4 flex-wrap gap-y-8">
          <img
            alt="Springer"
            src="/common/images/springer_logo_small.jpg"
            style={{ width: "200px" }}
          />
          <img alt="CCIS" src="/common/images/ccis_logo_small.jpg" style={{ width: "180px" }} />
        </Flex>
      </div>

      <Typography variant="body">
        {springerPrevious}{" "}
        <Link
          isExternal
          variant="indigo"
          href="https://link.springer.com/conference/dccn"
          target="_blank"
          className="break-words"
        >
          https://link.springer.com/conference/dccn
        </Link>
        .
      </Typography>

      <Flex direction="column" gap="4">
        <Typography variant="body">{extendedIntro}</Typography>

        <Flex direction="column" align="start" gap="4" className="pl-8">
          <Link isExternal variant="indigo" href={`/${site.year}/downloads/lncs.zip`}>
            <FontAwesomeIcon icon={faArchive} size="lg" className="mr-3" />
            <span className="md:text-lg align-middle">{springerTemplate}</span>
          </Link>
          <Link isExternal variant="indigo" href={`/${site.year}/downloads/code_of_conduct.pdf`}>
            <FontAwesomeIcon icon={faFilePdf} size="lg" className="mr-4" />
            <span className="md:text-lg align-middle">{codeOfConduct}</span>
          </Link>
        </Flex>
      </Flex>
    </Flex>
  );
};
