import { clsx } from "clsx";
import { Link } from "@shared/ui/Link";
import type { Props } from "../../types";
import { Typography } from "@shared/ui/Typography";
import { useConference } from "@ui/ConferenceContext";

export const SpeakerName = (props: Props) => {
  const { speaker, enableLink } = props;
  const { year } = useConference();
  const commonClassName = "font-extrabold text-lg md:text-2xl leading-tight";
  if (enableLink) {
    return (
      <Link variant="text" href={`/${year}/keynotes/${speaker.slug}`} className={commonClassName}>
        {speaker.appeal} {speaker.name}
      </Link>
    );
  }

  return (
    <Typography className={clsx(commonClassName, "text-indigo-600 mb-1")}>
      {speaker.appeal} {speaker.name}
    </Typography>
  );
};
