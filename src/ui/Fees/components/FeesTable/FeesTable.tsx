import { clsx } from "clsx";
import type { Fee } from "@shared/lib/data";
import { FEE_TABLE_COLUMNS } from "../../const";
import { FeeTableColumnHeader } from "../FeeTableColumnHeader/FeeTableColumnHeader";
import { FeeTableRow } from "../FeeTableRow/FeeTableRow";
import { useTranslation } from "next-i18next/pages";

type Props = { fees: Fee[]; className?: string };

export const FeesTable = (props: Props) => {
  const { fees, className = "" } = props;
  const { t } = useTranslation("home");

  return (
    <div className={clsx("flow-root", className)}>
      <div className="-my-2 overflow-x-auto py-2 sm:-mx-4 sm:px-4 lg:-mx-8 lg:px-8">
        <div className="w-fit min-w-full overflow-hidden border-b border-gray-200 shadow sm:rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                {FEE_TABLE_COLUMNS.map((key) => (
                  <FeeTableColumnHeader key={key}>
                    {t(`fees.columns.${key}.title`)}
                  </FeeTableColumnHeader>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {fees.map((fee) => (
                <FeeTableRow fee={fee} key={fee.order} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
