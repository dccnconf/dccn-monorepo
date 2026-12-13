import type { Conference } from "@shared/lib/conference";
import { trackIcons } from "@shared/lib/format";
import { faCalendarAlt, faStar } from "@fortawesome/free-regular-svg-icons";
import {
  faCalendarDay,
  faCoins,
  faInfo,
  faLocationArrow,
  faUserFriends,
} from "@fortawesome/free-solid-svg-icons";

export const menus = ({ year, tracks }: Conference) => {
  return {
    conference: [
      { path: "#about", icon: faInfo, label: "About", comment: "Learn more about our conference" },
      {
        path: "#keynotes",
        icon: faStar,
        label: "Keynote Speakers",
        comment: "Read about our keynote speakers",
      },
      {
        path: "#timeline",
        icon: faCalendarDay,
        label: "Timeline",
        comment: "Submission deadlines, conference dates and other important dates",
      },
      { path: "#venue", icon: faLocationArrow, label: "Venue", comment: "Conference venue" },
      {
        path: "#fees",
        icon: faCoins,
        label: "Registration & Fees",
        comment: "Registration fees and discounts for participants",
      },
      {
        path: "#committee",
        icon: faUserFriends,
        label: "Organizers & Sponsors",
        comment: "Organizing and technical program committees",
      },
    ],
    program: [
      {
        path: "/program",
        icon: faCalendarAlt,
        label: "Conference Schedule",
        comment: `General schedule of DCCN'${year} conference`,
      },
      {
        path: "/program#plenary",
        icon: faStar,
        label: "Plenary session",
        comment: "Keynote speakers and presentations",
      },
      ...tracks.map((track) => ({
        path: `/program#${track.slug}`,
        icon: trackIcons[track.icon],
        label: `Track ${track.letter}: ${track.name}`,
        comment: `Room ${String(track.room)}`,
      })),
    ],
  };
};
