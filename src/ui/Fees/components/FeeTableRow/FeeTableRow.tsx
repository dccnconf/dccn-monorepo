import type { Fee } from "@shared/lib/data";
import { FeeTableCell } from "../FeeTableCell/FeeTableCell";
import { getFeeRow } from "../../getFeeRow";

type Props = { fee: Fee };

export const FeeTableRow = ({ fee }: Props) => {
  const { regular, ieee, discount } = getFeeRow(fee);

  return (
    <tr>
      <FeeTableCell variant="category">{fee.category}</FeeTableCell>
      <FeeTableCell variant="price">
        {regular.amount} {regular.currency}{" "}
        {regular.vat && (
          <div className="font-normal">
            (incl. VAT ({regular.vat.rate}%) - {regular.vat.amount} {regular.currency})
          </div>
        )}
      </FeeTableCell>
      <FeeTableCell variant="price">
        <div className="text-green-700">
          {ieee.amount} {ieee.currency}{" "}
          {discount !== undefined && (
            <span className="text-sm text-green-500 font-bold">-{discount.toFixed(0)}%</span>
          )}
        </div>
        {ieee.vat && (
          <div className="text-sm text-green-500 font-bold">
            (incl. VAT ({ieee.vat.rate}%) - {ieee.vat.amount} {ieee.currency})
          </div>
        )}
      </FeeTableCell>
    </tr>
  );
};
