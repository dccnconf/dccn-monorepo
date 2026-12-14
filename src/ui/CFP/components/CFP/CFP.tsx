import { Flex } from "@shared/ui/Flex";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "@shared/ui/Link";
import { Typography } from "@shared/ui/Typography";
import { useConference } from "@ui/ConferenceContext";
import { faArchive, faFilePdf, faLink } from "@fortawesome/free-solid-svg-icons";

type Props = { className?: string };

export const CFP = ({ className = "" }: Props) => {
  const site = useConference();

  return (
    <Flex direction="column" gap="8" className={className}>
      <Typography variant="body">
        Authors are encouraged to submit their papers (4-6 pages) in Russian or English language via
        the online registration system{" "}
        <Link isExternal variant="indigo" href="https://uconfy.com" target="_blank">
          uConfy.com
        </Link>
        . The accepted papers will be published in the Conference Proceedings volume (included into
        the Russian Science Citation Index).
      </Typography>

      <Flex direction="column" align="start" gap="4" className="pl-8">
        <Link
          isExternal
          variant="indigo"
          href={`/${site.year}/downloads/DCCN${site.year}_LaTeX_RU.zip`}
        >
          <FontAwesomeIcon icon={faArchive} size="lg" className="mr-3" />
          <span className="md:text-lg align-middle">Template in Russian</span>
        </Link>
        <Link
          isExternal
          variant="indigo"
          href={`/${site.year}/downloads/DCCN${site.year}_LaTeX_ENG.zip`}
        >
          <FontAwesomeIcon icon={faArchive} size="lg" className="mr-3" />
          <span className="md:text-lg align-middle">Template in English</span>
        </Link>
      </Flex>

      <Flex direction="column" gap="4">
        <Typography variant="body">
          For your convenience, we made available the DCCN templates in the scientific authoring
          platform Overleaf:
        </Typography>

        <Flex direction="column" align="start" gap="4" className="pl-8">
          <Link isExternal variant="indigo" href={site.overleaf.ru} target="_blank">
            <FontAwesomeIcon icon={faLink} size="lg" className="mr-3" />
            <span className="text-lg align-middle">
              Overleaf DCCN'{site.year} Submission Template (RUS)
            </span>
          </Link>
          <Link isExternal variant="indigo" href={site.overleaf.en} target="_blank">
            <FontAwesomeIcon icon={faLink} size="lg" className="mr-3" />
            <span className="text-lg align-middle">
              Overleaf DCCN'{site.year} Submission Template (ENG)
            </span>
          </Link>
        </Flex>
      </Flex>

      <Typography variant="body">
        Please note, that peer review is double-blind. In order to provide the possibility of
        double-blind peer review, when first submitting the manuscripts the authors are asked to
        leave empty all fields that may identify the authors (names, emails, affiliations, grant
        support). In case a submission is not blinded, it will not move on to the review process.
      </Typography>

      <Flex direction="column" gap="4">
        <Typography as="h3" variant="subheading" className="md:mt-0">
          Springer proceedings
        </Typography>
        <Typography variant="body">
          Traditionally, the revised selected submissions in English, recommended by the Program
          Committee, appear as a stand-alone volume of selected extended papers published by
          Springer in Lecture Notes in Computer Science and Communication in Computer and
          Information Science series (indexed in Scopus).
        </Typography>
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
        Previous Springer proceedings are available at{" "}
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
        <Typography variant="body">
          After a peer review and plagiarism check, authors of selected submissions will be invited
          to submit their extended papers (12-15 pages in Springer template). After a second round
          of review the accepted extended papers will be published by Springer (approval received).
        </Typography>

        <Flex direction="column" align="start" gap="4" className="pl-8">
          <Link isExternal variant="indigo" href={`/${site.year}/downloads/lncs.zip`}>
            <FontAwesomeIcon icon={faArchive} size="lg" className="mr-3" />
            <span className="md:text-lg align-middle">Springer template</span>
          </Link>
          <Link isExternal variant="indigo" href={`/${site.year}/downloads/code_of_conduct.pdf`}>
            <FontAwesomeIcon icon={faFilePdf} size="lg" className="mr-4" />
            <span className="md:text-lg align-middle">Code of Conduct</span>
          </Link>
        </Flex>
      </Flex>
    </Flex>
  );
};
