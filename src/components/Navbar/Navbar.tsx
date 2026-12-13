import { useState, useRef, useEffect } from "react";
import { default as Link } from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faBars, faChevronDown, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useConference, usePath } from "@components/ConferenceContext";
import type { Section } from "@components/Layout";
import { menus } from "@components/navigation";
type Menu = "conference" | "program";
export const Navbar = ({ active }: { active: Section }) => {
  const site = useConference();
  const path = usePath();
  const [open, setOpen] = useState<Menu | "mobile" | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const close = () => {
    setOpen(null);
  };
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  const brand = (
    <Link href={path()} onClick={close} className="font-bold">
      DCCN'{site.year}
    </Link>
  );
  const style = (section: Section) => {
    return `${active === section ? "text-gray-900" : "text-gray-500"} text-base leading-6 font-medium hover:text-gray-900 transition duration-150`;
  };
  const items = (menu: Menu) => {
    return menus(site)[menu].map((item) => (
      <Link
        key={item.path}
        href={path(item.path)}
        onClick={close}
        className="-m-3 p-3 flex items-center space-x-4 rounded-lg hover:bg-gray-50 transition duration-150"
      >
        <FontAwesomeIcon icon={item.icon} size="lg" className="text-indigo-600 mx-1" />
        <div>
          <p className="text-base leading-6 font-medium text-gray-900 mb-1">{item.label}</p>
          <p className="hidden md:block text-sm text-gray-500 mb-0">{item.comment}</p>
        </div>
      </Link>
    ));
  };
  const dropdown = (menu: Menu, label: string) => {
    return (
      <div className="relative">
        <button
          type="button"
          aria-expanded={open === menu}
          onClick={() => {
            setOpen(open === menu ? null : menu);
          }}
          className={style(menu)}
        >
          {label} <FontAwesomeIcon icon={faChevronDown} size="xs" className="ml-2 text-gray-400" />
        </button>
        {open === menu && (
          <div
            className={`absolute mt-3 w-screen max-w-md rounded-lg shadow-lg overflow-auto max-h-[80vh] lg:left-1/2 lg:-translate-x-1/2 ${menu === "program" ? "right-0 lg:right-auto" : "left-0"}`}
          >
            <div className="grid gap-8 bg-white p-8">{items(menu)}</div>
            {menu === "conference" && (
              <Link
                onClick={close}
                href={path("/support#contact")}
                className="block bg-gray-200 py-5 px-8 font-medium"
              >
                <FontAwesomeIcon icon={faEnvelope} className="text-indigo-600 mr-3" />
                Contact Us
              </Link>
            )}
          </div>
        )}
      </div>
    );
  };
  return (
    <div ref={container} className="relative bg-white mx-auto px-4 sm:px-6">
      <div className="flex justify-between items-center border-b-2 border-gray-100 py-6 md:justify-start md:space-x-10">
        <div className="lg:w-0 lg:flex-1">{brand}</div>
        <button
          type="button"
          className="md:hidden p-2 -my-2 text-gray-500"
          aria-label={open === "mobile" ? "Close menu" : "Open menu"}
          aria-expanded={open === "mobile"}
          onClick={() => {
            setOpen(open === "mobile" ? null : "mobile");
          }}
        >
          <FontAwesomeIcon icon={open === "mobile" ? faXmark : faBars} size="lg" />
        </button>
        <nav className="hidden md:flex space-x-10">
          {dropdown("conference", "Conference")}
          <Link className={style("authors")} href={path("/authors")} onClick={close}>
            Authors
          </Link>
          {dropdown("program", "Program")}
          <Link className={style("support")} href={path("/support")} onClick={close}>
            Support
          </Link>
        </nav>
        <div className="hidden md:flex md:flex-1 lg:w-0" />
      </div>
      {open === "mobile" && (
        <nav className="absolute inset-x-2 md:hidden bg-white rounded-lg shadow-lg p-6 max-h-[80vh] overflow-auto">
          {(active === "conference" || active === "program") && (
            <div className="grid gap-6 pb-6">{items(active)}</div>
          )}
          <div className="border-t pt-5 grid gap-4 font-medium">
            <Link href={path()} onClick={close}>
              Conference
            </Link>
            <Link href={path("/authors")} onClick={close}>
              Authors
            </Link>
            <Link href={path("/program")} onClick={close}>
              Program
            </Link>
            <Link href={path("/support")} onClick={close}>
              Contact Us
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
};
