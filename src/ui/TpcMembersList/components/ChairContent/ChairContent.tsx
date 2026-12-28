import type { Member } from "../../types";
import { useTranslation } from "next-i18next/pages";

type Props = { member: Member };

export const ChairContent = (props: Props) => {
  const { member } = props;
  const { t } = useTranslation("home");
  if (!member.chair) return null;
  let sign = t("chairRoles.general.label");
  if (member.chair.publicity) {
    sign = t("chairRoles.publicity.label");
  }
  if (member.chair.publication) {
    sign = t("chairRoles.publication.label");
  }
  if (member.chair.publicity && member.chair.publication) {
    sign = t("chairRoles.publicationPublicity.label");
  }

  return <div className="text-sm text-indigo-500 font-bold">{sign}</div>;
};
