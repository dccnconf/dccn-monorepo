import { clsx } from "clsx";
import type { Committees } from "@shared/lib/people";
import { Flex } from "@shared/ui/Flex";
import { MemberCard } from "../MemberCard/MemberCard";

type Props = {
  members: Committees["members"];
  className?: string;
};

export const CommitteeMembersList = ({ members, className = "" }: Props) => {
  return (
    <Flex direction="column" className={clsx("md:flex-row md:flex-wrap", className)}>
      {members.map((member) => (
        <MemberCard member={member} className="mt-8 w-full md:w-1/2 md:px-12" key={member.order} />
      ))}
    </Flex>
  );
};
