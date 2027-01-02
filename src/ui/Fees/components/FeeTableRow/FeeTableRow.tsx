import type { Fee } from "@shared/lib/data";
import { FeeTableCell } from "../FeeTableCell/FeeTableCell";
import { getFeeRow } from "../../getFeeRow";
import { useTranslation } from "next-i18next/pages";

type Props = { fee: Fee };

export const FeeTableRow = (props: Props) => {
  const { fee } = props;
  const { regular, ieee, discount } = getFeeRow(fee);
  const { t } = useTranslation("home");

  return (
    <tr>
      <FeeTableCell variant="category">{fee.category}</FeeTableCell>
      <FeeTableCell variant="price">
        {t("fees.price.label", { amount: regular.amount, currency: regular.currency })}{" "}
        {regular.vat && (
          <div className="font-normal">
            {t("fees.inclVat.label", {
              rate: regular.vat.rate,
              amount: regular.vat.amount,
              currency: regular.currency,
            })}
          </div>
        )}
      </FeeTableCell>
      <FeeTableCell variant="price">
        <div className="text-green-700">
          {t("fees.price.label", { amount: ieee.amount, currency: ieee.currency })}{" "}
          {discount !== undefined && (
            <span className="text-sm text-green-500 font-bold">-{discount.toFixed(0)}%</span>
          )}
        </div>
        {ieee.vat && (
          <div className="text-sm text-green-500 font-bold">
            {t("fees.inclVat.label", {
              rate: ieee.vat.rate,
              amount: ieee.vat.amount,
              currency: ieee.currency,
            })}
          </div>
        )}
      </FeeTableCell>
    </tr>
  );
};
