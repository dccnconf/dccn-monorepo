import { Typography } from "@shared/ui/Typography";
import type { Fee } from "@shared/lib/home";
export const Fees = ({ fees, className = "" }: { fees: Fee[]; className?: string }) => {
  return (
    <div className={className}>
      <Typography variant="lead" className="text-gray-700">
        At least one author per accepted paper must pay the registration fee and present the paper
        in the conference session where the paper is scheduled. Please note, that once the
        registration payment is done,{" "}
        <span className="text-red-800 font-bold">no refund is available</span>.
      </Typography>
      <Typography variant="lead" className="text-gray-700 mt-8">
        Registration fees are waived for invited keynote speakers and for invited reviewers. The
        reviewers undertake to carefully and professionally evaluate at least 5 submitted
        manuscripts in an objective and impartial manner.
      </Typography>
      <Typography variant="lead" className="text-gray-700 mt-8">
        Registration fees below include VAT tax 20%.
      </Typography>
      <FeesTable fees={fees} className="my-12" />
    </div>
  );
};
export const FeesTable = ({ fees, className = "" }: { fees: Fee[]; className?: string }) => {
  return (
    <div className={className}>
      <div className="flex flex-col">
        <div className="-my-2 overflow-x-auto sm:-mx-4 lg:-mx-8">
          <div className="py-2 align-middle inline-block min-w-full sm:px-4 lg:px-8">
            <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 bg-gray-50 text-center text-xs leading-4 font-medium text-gray-800 uppercase tracking-wider">
                      PARTICIPANTS
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-center text-xs leading-4 font-medium text-gray-800 uppercase tracking-wider">
                      NO IEEE MEMBERSHIP
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-center text-xs leading-4 font-medium text-gray-800 uppercase tracking-wider">
                      IEEE MEMBER
                    </th>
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
      </div>
    </div>
  );
};
const FeeTableRow = ({ fee }: { fee: Fee }) => {
  const [regularPrice, ieeePrice] = fee.prices[0].ieeeMember
    ? [fee.prices[1], fee.prices[0]]
    : fee.prices;
  const discount =
    typeof regularPrice.price === "number" &&
    regularPrice.price > 0 &&
    typeof ieeePrice.price === "number"
      ? (1 - ieeePrice.price / regularPrice.price) * 100
      : undefined;
  const vat = (p: Fee["prices"][number]) => {
    return p.vat && typeof p.price === "number"
      ? ((p.price / (100 + p.vat)) * p.vat).toFixed(2)
      : undefined;
  };
  const vatValue = vat(regularPrice),
    ieeeVatValue = vat(ieeePrice);
  return (
    <tr>
      <td width="34%" className="text-center px-6 py-4 text-gray-700 leading-tight md:text-lg">
        {fee.category}
      </td>
      <td width="33%" className="text-center px-6 py-4 whitespace-nowrap font-bold">
        {regularPrice.price} {regularPrice.currency}{" "}
        {vatValue && (
          <div className="font-normal">
            (incl. VAT ({regularPrice.vat}%) - {vatValue} {regularPrice.currency})
          </div>
        )}
      </td>
      <td width="33%" className="text-center px-6 py-4 whitespace-nowrap font-bold">
        <div className="text-green-700">
          {ieeePrice.price} {ieeePrice.currency}{" "}
          {discount !== undefined && (
            <span className="text-sm text-green-500 font-bold">-{discount.toFixed(0)}%</span>
          )}
        </div>
        {ieeeVatValue !== undefined && (
          <div className="text-sm text-green-500 font-bold">
            (incl. VAT ({ieeePrice.vat}%) - {ieeeVatValue} {regularPrice.currency})
          </div>
        )}
      </td>
    </tr>
  );
};
