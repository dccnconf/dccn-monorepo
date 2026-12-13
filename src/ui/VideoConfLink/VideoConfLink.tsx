import { faVideo } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "@shared/ui/Link";
import type { VideoLink } from "@shared/lib/program";
import { faWindows, faYoutube } from "@fortawesome/free-brands-svg-icons";

type Props = {
  link: VideoLink;
  className?: string;
};

export const VideoConfLink = ({ link, className = "" }: Props) => {
  return (
    <div className={className}>
      <Link
        variant="text"
        isExternal
        href={link.url}
        target="_blank"
        className="text-lg cursor-pointer"
      >
        <FontAwesomeIcon icon={getLinkIcon(link)} className={getLinkIconClassName(link)} />
        {link.text}
      </Link>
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
