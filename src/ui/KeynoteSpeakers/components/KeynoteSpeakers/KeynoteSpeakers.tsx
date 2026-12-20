import type { KeynoteSpeaker } from "@shared/lib/data";
import { KeynoteSpeakerCard } from "../KeynoteSpeakerCard/KeynoteSpeakerCard";

type Props = {
  speakers: KeynoteSpeaker[];
  className?: string;
};

export const KeynoteSpeakers = (props: Props) => {
  const { speakers, className = "" } = props;

  return (
    <div className={className}>
      <div className="grid grid-flow-row grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
        {speakers.map((speaker) => (
          <KeynoteSpeakerCard speaker={speaker} key={speaker.slug} enableLink={!speaker.tba} />
        ))}
      </div>
    </div>
  );
};
