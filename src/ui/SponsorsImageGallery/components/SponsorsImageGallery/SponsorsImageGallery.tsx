import type { Committees } from "@shared/lib/data";
import { Flex } from "@shared/ui/Flex";
import { Link } from "@shared/ui/Link";

type Props = {
  organizations: Committees["sponsors"];
  className?: string;
};

export const SponsorsImageGallery = (props: Props) => {
  const { organizations: members, className = "" } = props;
  const getStyle = (slug: string) => {
    if (slug === "rudn") return { minWidth: 64, width: 220 };
    if (slug === "springer") return { minWidth: 64, width: 220 };
    if (slug === "incet") return { minWidth: 64, width: 120 };

    return { minWidth: 48, width: 82 };
  };

  return (
    <div className={className}>
      <Flex align="center" justify="center" className="flex-wrap px-4">
        {members.map((organization) => {
          const logo = (
            <img
              src={organization.logotype}
              alt={organization.shortName ?? organization.name}
              style={getStyle(organization.slug)}
            />
          );

          return organization.url ? (
            <Link isExternal key={organization.slug} href={organization.url} className="block mr-8">
              {logo}
            </Link>
          ) : (
            <div key={organization.slug} className="block mr-8">
              {logo}
            </div>
          );
        })}
      </Flex>
    </div>
  );
};
