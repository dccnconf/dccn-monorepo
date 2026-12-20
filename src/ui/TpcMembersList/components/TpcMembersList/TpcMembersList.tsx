import type { Member } from "../../types";
import { TpcMember } from "../TpcMember/TpcMember";

type Props = {
  members: Member[];
  className?: string;
};

export const TpcMembersList = (props: Props) => {
  const { members, className = "" } = props;

  return (
    <div className={className}>
      <div className="grid grid-flow-row [overflow-wrap:anywhere] grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {members.map((member, index) => (
          <TpcMember member={member} key={index} />
        ))}
      </div>
    </div>
  );
};
