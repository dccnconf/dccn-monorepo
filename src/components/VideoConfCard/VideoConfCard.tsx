import { usePath } from "@components/ConferenceContext";
import type { VideoLink } from "@lib/program";
import { VideoConfLink } from "@components/VideoConfLink";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faQuestionCircle } from "@fortawesome/free-regular-svg-icons";
export const VideoConfCard = ({
  links,
  className = "",
}: {
  links: VideoLink[];
  className?: string;
}) => {
  const path = usePath();
  if (links.length === 0) {
    return <div className={className} />;
  }
  const boxColorClass = "border-gray-200 bg-gray-100";
  return (
    <div className={className}>
      <div className={`border-2 ${boxColorClass} px-6`}>
        <div className="">
          <div className="md:flex md:items-center">
            <ul className="">
              {links.map((link, index) => (
                <li key={index} className="my-3">
                  <VideoConfLink link={link} linkClassName="text-blue-500 text-lg" />
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-0 mb-2">
            <a
              href={path("/downloads/Guide_MTS-Link_speakers_En.pdf")}
              target="_blank"
              className="hover:underline text-yellow-600"
            >
              <FontAwesomeIcon icon={faQuestionCircle} className="mr-4" />
              <FontAwesomeIcon icon={faFilePdf} className="mr-4" />
              How to use MTS Link
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
