import { Flex } from "@shared/ui/Flex";
import { Link } from "@shared/ui/Link";
import { menus } from "@ui/navigation";
import { useConference, usePath } from "@ui/ConferenceContext";

export const Footer = () => {
  const site = useConference();
  
  const path = usePath();
  
  const { conference, program } = menus(site);
  
  const groups = [
    { label: "Conference", href: "", items: conference },
    { label: "Authors", href: "/authors", items: [] },
    { label: "Program", href: "/program", items: program },
    { label: "Support", href: "/support", items: [] },
  ];
  
  return (
    <div className="pt-12 pb-8 container px-8 mx-auto xl:w-3/4">
      <Flex direction="column" align="start" className="md:flex-row">
        <div className="sm:w-1/2 order-2 md:order-1 mt-8 sm:mt-0 text-gray-500">
          <Link href={path()} className="hover:underline leading-7 font-medium lg:text-xl">
            <img
              src={path("/images/dccn-logo.png")}
              alt="DCCN logo"
              className="w-12 h-12 mr-3 lg:w-16 lg:h-16 mb-2"
            />
            DCCN'{site.year}
          </Link>
          <div className="text-xs font-medium">All rights reserved</div>
        </div>
        <nav className="grid sm:grid-cols-4 gap-8 lg:gap-12 order-1 md:order-2">
          {groups.map((group) => (
            <div key={group.href}>
              <Link
                href={path(group.href)}
                className="font-medium uppercase tracking-wide text-gray-500 hover:underline"
              >
                {group.label}
              </Link>
              <ul className="text-gray-600 leading-tight">
                {group.items.map((item) => (
                  <li key={item.path} className="my-3">
                    <Link
                      href={path(item.path)}
                      className="tracking-wide hover:underline hover:text-blue-600"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Flex>
    </div>
  );
};
