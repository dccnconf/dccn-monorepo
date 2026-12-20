import { Flex } from "@shared/ui/Flex";
import type { Props } from "../../types";
import { SpeakerAffiliations } from "../SpeakerAffiliations/SpeakerAffiliations";
import { SpeakerImage } from "../SpeakerImage/SpeakerImage";
import { SpeakerName } from "../SpeakerName/SpeakerName";

export const KeynoteSpeakerCard = (props: Props) => {
  const { speaker, enableLink = true } = props;

  return (
    <Flex
      direction="column"
      key={speaker.slug}
      className="sm:flex-row gap-y-4 pr-4 [overflow-wrap:anywhere]"
    >
      <SpeakerImage speaker={speaker} enableLink={enableLink} />
      <div>
        <SpeakerName speaker={speaker} enableLink={enableLink} />
        <div className="text-black font-bold mt-1">{speaker.country}</div>
        <SpeakerAffiliations affiliations={speaker.affiliations} />
      </div>
    </Flex>
  );
};
