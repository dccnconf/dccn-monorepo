import { Flex } from "@shared/ui/Flex";
import type { OpeningChair } from "@shared/lib/data";

type Props = {
  chair: OpeningChair;
  className?: string;
};

export const ChairSmallCard = (props: Props) => {
  const { chair, className = "font-medium text-gray-700" } = props;

  return (
    <div className={className}>
      <Flex align="center">
        <img src={chair.avatar} alt="" className="w-6 h-6 rounded-full mr-2" />
        <div>
          <span className="mr-2">{chair.name},</span>
          {chair.position ? <span className="">{chair.position},</span> : null}
          <span className="mr-2">{chair.affiliations.join(", ")} </span>
        </div>
      </Flex>
    </div>
  );
};
