import type { ReactNode } from "react";

type Props = { children: ReactNode };

export const FeeTableColumnHeader = (props: Props) => {
  const { children } = props;

  return (
    <th
      scope="col"
      className="px-6 py-3 bg-gray-50 text-center text-xs leading-4 font-medium text-gray-800 uppercase tracking-wider"
    >
      {children}
    </th>
  );
};
