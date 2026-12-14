import { clsx } from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "@shared/ui/Link";
import { useConference } from "@ui/ConferenceContext";
import { VideoConfLink } from "@ui/VideoConfLink";
import type { VideoLink } from "@shared/lib/data";
import { faFilePdf, faQuestionCircle } from "@fortawesome/free-regular-svg-icons";

type Props = {
  links: VideoLink[];
  className?: string;
};

export const VideoConfCard = ({ links, className = "" }: Props) => {
  const { year } = useConference();
  if (links.length === 0) {
    return <div className={className} />;
  }
  const boxColorClass = "border-gray-200 bg-gray-100";
  return (
    <div className={className}>
      <div className={clsx("border-2 px-6", boxColorClass)}>
        <div className="">
          <div className="md:flex md:items-center">
            <ul className="">
              {links.map((link, index) => (
                <li key={index} className="my-3">
                  <VideoConfLink link={link} />
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-0 mb-2">
            <Link
              isExternal
              href={`/${year}/downloads/Guide_MTS-Link_speakers_En.pdf`}
              target="_blank"
              className="hover:underline text-yellow-600"
            >
              <FontAwesomeIcon icon={faQuestionCircle} className="mr-4" />
              <FontAwesomeIcon icon={faFilePdf} className="mr-4" />
              How to use MTS Link
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
