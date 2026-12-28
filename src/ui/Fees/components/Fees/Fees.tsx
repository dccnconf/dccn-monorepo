import type { Fee } from "@shared/lib/data";
import { FeesTable } from "../FeesTable/FeesTable";
import { Typography } from "@shared/ui/Typography";
import { useTranslation } from "next-i18next/pages";

type Props = {
  fees: Fee[];
  className?: string;
  intro?: string;
  noRefund?: string;
  waived?: string;
  vatNote?: string;
};

export const Fees = (props: Props) => {
  const { t } = useTranslation("home");
  const {
    fees,
    className = "",
    intro = t("fees.intro"),
    noRefund = t("fees.noRefund.note"),
    waived = t("fees.waived.description"),
    vatNote = t("fees.vat.note"),
  } = props;

  return (
    <div className={className}>
      <Typography variant="body" className="text-gray-700">
        {intro} <span className="text-red-800 font-bold">{noRefund}</span>.
      </Typography>

      <Typography variant="body" className="text-gray-700 mt-8">
        {waived}
      </Typography>

      <Typography variant="body" className="text-gray-700 mt-8">
        {vatNote}
      </Typography>

      <FeesTable fees={fees} className="my-12" />
    </div>
  );
};
