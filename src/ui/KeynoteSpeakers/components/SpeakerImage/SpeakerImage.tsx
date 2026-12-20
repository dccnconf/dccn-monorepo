import { clsx } from "clsx";
import { Link } from "@shared/ui/Link";
import type { Props } from "../../types";
import { useConference } from "@ui/ConferenceContext";

export const SpeakerImage = (props: Props) => {
  const { speaker, enableLink } = props;
  const { year } = useConference();
  const imgClassName = enableLink ? "cursor-pointer" : "";
  const image = (
    <img
      className={clsx("object-cover mr-6", imgClassName)}
      src={speaker.avatar}
      alt={`${speaker.name} avatar`}
      style={{ width: 128, height: 164, minWidth: 128 }}
    />
  );

  return enableLink ? <Link href={`/${year}/keynotes/${speaker.slug}`}>{image}</Link> : image;
};
