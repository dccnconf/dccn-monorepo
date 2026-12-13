import { usePath } from "@components/ConferenceContext";
import type { Committees } from "@lib/people";
export const SponsorsImageGallery = ({
  organizations: members,
  className = "",
}: {
  organizations: Committees["sponsors"];
  className?: string;
}) => {
  const path = usePath();
  const getStyle = (slug: string) => {
    if (slug === "rudn") return { minWidth: 64, width: 220 };
    if (slug === "springer") return { minWidth: 64, width: 220 };
    if (slug === "incet") return { minWidth: 64, width: 120 };
    return { minWidth: 48, width: 82 };
  };
  return (
    <div className={className}>
      <div className="flex flex-wrap px-4 items-center justify-center">
        {members.map((organization) => (
          <a key={organization.slug} href={organization.url} className="block mr-8">
            <img
              src={path(organization.logotype)}
              alt={organization.shortName ?? organization.name}
              style={getStyle(organization.slug)}
            />
          </a>
        ))}
      </div>
    </div>
  );
};
