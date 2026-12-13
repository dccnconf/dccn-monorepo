import { clsx } from "clsx";
import { Link } from "@shared/ui/Link";
import type { Props } from "../../types";
import { usePath } from "@ui/ConferenceContext";

export const SpeakerImage = ({ speaker, enableLink }: Props) => {
  const path = usePath();
  const imgClassName = enableLink ? "cursor-pointer" : "";
  const image = (
    <img
      className={clsx("object-cover mr-6", imgClassName)}
      src={path(speaker.avatar)}
      alt={`${speaker.name} avatar`}
      style={{ width: 128, height: 164, minWidth: 128 }}
    />
  );
  return enableLink ? <Link href={path(`/keynotes/${speaker.slug}`)}>{image}</Link> : image;
};
