import type { VideoLink } from "@shared/lib/program";
import { faWindows, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faVideo } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export const VideoConfLink = ({
  link,
  className = "",
  linkClassName = "text-blue-500 text-lg",
}: {
  link: VideoLink;
  className?: string;
  linkClassName?: string;
}) => {
  return (
    <div className={className}>
      <a
        href={link.url}
        target="_blank"
        className={`${linkClassName} cursor-pointer hover:underline`}
      >
        <FontAwesomeIcon icon={getLinkIcon(link)} className={getLinkIconClassName(link)} />
        {link.text}
      </a>
    </div>
  );
};
const getLinkIcon = (link: VideoLink) => {
  if (link.type === "teams") return faWindows;
  if (link.type === "youtube") return faYoutube;
  return faVideo;
};
const getLinkIconClassName = (link: VideoLink) => {
  if (link.type === "teams") return "ml-1 mr-3";
  return "mr-4";
};
