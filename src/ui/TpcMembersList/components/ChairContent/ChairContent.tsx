import type { Member } from "../../types";
import { useTranslation } from "next-i18next/pages";

type Props = { member: Member };

export const ChairContent = (props: Props) => {
  const { member } = props;
  const { t } = useTranslation("home");
  if (!member.chair) return null;
  let sign = t("committee.generalChair");
  if (member.chair.publicity) {
    sign = t("committee.publicityChair");
  }
  if (member.chair.publication) {
    sign = t("committee.publicationChair");
  }
  if (member.chair.publicity && member.chair.publication) {
    sign = t("committee.publicationPublicityChair");
  }

  return <div className="text-sm text-indigo-500 font-bold">{sign}</div>;
};
