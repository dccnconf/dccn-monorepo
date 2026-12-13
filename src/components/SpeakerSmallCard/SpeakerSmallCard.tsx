import { usePath } from "@components/ConferenceContext";
import type { OpeningChair, Speaker } from "@lib/people";
export const SpeakerSmallCard = ({
  speaker,
  className = "font-medium text-gray-700",
}: {
  speaker: Speaker;
  className?: string;
}) => {
  const path = usePath();
  return (
    <div className={className}>
      <div className="flex items-center">
        <img src={path(speaker.avatar)} alt="" className="w-6 h-6 rounded-full mr-2" />
        <div>
          <span className="mr-2">
            {speaker.appeal} {speaker.name}
          </span>
          (<span className="">{speaker.country}</span>)
        </div>
      </div>
    </div>
  );
};
const ChairSmallCard = ({
  chair,
  className = "font-medium text-gray-700",
}: {
  chair: OpeningChair;
  className?: string;
}) => {
  const path = usePath();
  return (
    <div className={className}>
      <div className="flex items-center">
        <img src={path(chair.avatar)} alt="" className="w-6 h-6 rounded-full mr-2" />
        <div>
          <span className="mr-2">{chair.name},</span>
          {chair.position ? <span className="">{chair.position},</span> : null}
          <span className="mr-2">{chair.affiliations.join(", ")} </span>
        </div>
      </div>
    </div>
  );
};
export { ChairSmallCard };
