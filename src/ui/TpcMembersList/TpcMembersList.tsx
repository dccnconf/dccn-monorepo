import type { Committees } from "@shared/lib/people";
type Member = Committees["tpcMembers"][number];
export const TpcMembersList = ({
  members,
  className = "",
}: {
  members: Member[];
  className?: string;
}) => {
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
const ChairContent = ({ member }: { member: Member }) => {
  if (!member.chair) return null;
  let sign = "General Chair";
  if (member.chair.publicity) {
    sign = "Publicity Chair";
  }
  if (member.chair.publication) {
    sign = "Publication Chair";
  }
  if (member.chair.publicity && member.chair.publication) {
    sign = "Publication and Publicity Chair";
  }
  return <div className="text-sm text-indigo-500 font-bold">{sign}</div>;
};
const TpcMember = ({ member, className = "" }: { member: Member; className?: string }) => {
  return (
    <div className={className}>
      <ChairContent member={member} />
      <h6 className="text-lg font-bold text-black">{member.name}</h6>
      <ul className="mt-1 text-gray-600 font-medium">
        {member.affiliations.map((org) => (
          <li className="leading-tight mb-2 text-sm" key={org.slug}>
            {org.name}
          </li>
        ))}
      </ul>
      {member.affiliations.length > 0 && (
        <p className="mt-2 text-sm font-bold text-gray-600">
          {member.affiliations[0]?.country}
          {member.ieee && <span className="ml-2">| IEEE {member.ieee}</span>}
        </p>
      )}
    </div>
  );
};
