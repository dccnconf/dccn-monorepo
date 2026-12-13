import type { KeynoteSpeaker } from "@lib/people";
import { KeynoteSpeakerCard } from "@components/KeynoteSpeakerCard";
export const KeynoteSpeakers = ({
  speakers,
  className = "",
}: {
  speakers: KeynoteSpeaker[];
  className?: string;
}) => {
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
