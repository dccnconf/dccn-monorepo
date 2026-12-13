import type { Member } from "../../types";

type Props = { member: Member };

export const ChairContent = ({ member }: Props) => {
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
