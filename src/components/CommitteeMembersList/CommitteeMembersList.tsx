import { usePath } from "@components/ConferenceContext";
import type { Committees } from "@lib/people";
export const CommitteeMembersList = ({
  members,
  className = "",
}: {
  members: Committees["members"];
  className?: string;
}) => {
  return (
    <div className={className}>
      <div className="flex flex-col md:flex-row md:flex-wrap">
        {members.map((member) => (
          <MemberCard
            member={member}
            className="mt-8 w-full md:w-1/2 md:px-12"
            key={member.order}
          />
        ))}
      </div>
    </div>
  );
};
const MemberCard = ({
  member,
  className = "",
}: {
  member: Committees["members"][number];
  className?: string;
}) => {
  const path = usePath();
  return (
    <div className={className}>
      <div className="flex items-center">
        <img
          src={path(member.avatar)}
          alt={`${member.name} avatar`}
          className="w-20 flex-shrink-0 h-20 rounded-full object-cover mr-4"
        />
        <div className="self-start [overflow-wrap:anywhere]">
          {member.chair && (
            <div className="mt-3 text-sm text-indigo-500 font-bold">General Chair</div>
          )}
          <h6 className="text-lg font-bold text-black">{member.name}</h6>
          <ul className="mt-1 text-gray-600 font-medium">
            {member.affiliations.map((org) => (
              <li className="leading-tight mb-2 text-sm" key={org.slug}>
                {org.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
