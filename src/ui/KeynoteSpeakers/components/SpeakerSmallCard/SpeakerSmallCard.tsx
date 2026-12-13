import { Flex } from "@shared/ui/Flex";
import type { Speaker } from "@shared/lib/people";
import { usePath } from "@ui/ConferenceContext";

type Props = {
  speaker: Speaker;
  className?: string;
};

export const SpeakerSmallCard = ({ speaker, className = "font-medium text-gray-700" }: Props) => {
  const path = usePath();
  return (
    <div className={className}>
      <Flex align="center">
        <img src={path(speaker.avatar)} alt="" className="w-6 h-6 rounded-full mr-2" />
        <div>
          <span className="mr-2">
            {speaker.appeal} {speaker.name}
          </span>
          (<span className="">{speaker.country}</span>)
        </div>
      </Flex>
    </div>
  );
};
