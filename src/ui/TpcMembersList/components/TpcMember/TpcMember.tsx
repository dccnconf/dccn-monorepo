import { ChairContent } from "../ChairContent/ChairContent";
import type { Member } from "../../types";
import { Typography } from "@shared/ui/Typography";

type Props = { member: Member; className?: string };

export const TpcMember = (props: Props) => {
  const { member, className = "" } = props;

  return (
    <div className={className}>
      <ChairContent member={member} />
      <Typography as="h6" className="text-lg font-bold text-black">
        {member.name}
      </Typography>
      <ul className="mt-1 text-gray-600 font-medium">
        {member.affiliations.map((org) => (
          <li className="leading-tight mb-2 text-sm" key={org.slug}>
            {org.name}
          </li>
        ))}
      </ul>
      {member.affiliations.length > 0 && (
        <Typography className="mt-2 text-sm font-bold text-gray-600">
          {member.affiliations[0]?.country}
          {member.ieee && <span className="ml-2">| IEEE {member.ieee}</span>}
        </Typography>
      )}
    </div>
  );
};
