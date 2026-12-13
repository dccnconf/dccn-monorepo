import type { Fee } from "@shared/lib/home";
import { FeesTable } from "./FeesTable";
import { Typography } from "@shared/ui/Typography";

type Props = { fees: Fee[]; className?: string };

export const Fees = ({ fees, className = "" }: Props) => {
  return (
    <div className={className}>
      
      <Typography variant="body" className="text-gray-700">
        At least one author per accepted paper must pay the registration fee and present the paper
        in the conference session where the paper is scheduled. Please note, that once the
        registration payment is done,{" "}
        <span className="text-red-800 font-bold">no refund is available</span>.
      </Typography>
      
      <Typography variant="body" className="text-gray-700 mt-8">
        Registration fees are waived for invited keynote speakers and for invited reviewers. The
        reviewers undertake to carefully and professionally evaluate at least 5 submitted
        manuscripts in an objective and impartial manner.
      </Typography>
      
      <Typography variant="body" className="text-gray-700 mt-8">
        Registration fees below include VAT tax 20%.
      </Typography>
      
      <FeesTable fees={fees} className="my-12" />
    </div>
  );
};
