import type { Committees } from "@shared/lib/data";
import { Flex } from "@shared/ui/Flex";
import { Typography } from "@shared/ui/Typography";
import { useTranslation } from "next-i18next/pages";

type Props = {
  member: Committees["members"][number];
  className?: string;
};

export const MemberCard = (props: Props) => {
  const { member, className = "" } = props;
  const { t } = useTranslation("home");

  return (
    <div className={className}>
      <Flex align="center">
        <img
          src={member.avatar}
          alt={`${member.name} avatar`}
          className="w-20 flex-shrink-0 h-20 rounded-full object-cover mr-4"
        />
        <div className="self-start [overflow-wrap:anywhere]">
          {member.chair && (
            <div className="mt-3 text-sm text-indigo-500 font-bold">
              {t("chairRoles.general.label")}
            </div>
          )}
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
        </div>
      </Flex>
    </div>
  );
};
