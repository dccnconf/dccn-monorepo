import { trackIcons } from "@shared/utils";
import { useConference } from "@ui/ConferenceContext";
import { faCalendarAlt, faStar } from "@fortawesome/free-regular-svg-icons";
import {
  faCalendarDay,
  faCoins,
  faInfo,
  faLocationArrow,
  faUserFriends,
} from "@fortawesome/free-solid-svg-icons";

export const useMenu = () => {
  const { year, tracks } = useConference();
  return {
    conference: [
      {
        path: `/${year}#about`,
        icon: faInfo,
        label: "About",
        comment: "Learn more about our conference",
      },
      {
        path: `/${year}#keynotes`,
        icon: faStar,
        label: "Keynote Speakers",
        comment: "Read about our keynote speakers",
      },
      {
        path: `/${year}#timeline`,
        icon: faCalendarDay,
        label: "Timeline",
        comment: "Submission deadlines, conference dates and other important dates",
      },
      {
        path: `/${year}#venue`,
        icon: faLocationArrow,
        label: "Venue",
        comment: "Conference venue",
      },
      {
        path: `/${year}#fees`,
        icon: faCoins,
        label: "Registration & Fees",
        comment: "Registration fees and discounts for participants",
      },
      {
        path: `/${year}#committee`,
        icon: faUserFriends,
        label: "Organizers & Sponsors",
        comment: "Organizing and technical program committees",
      },
    ],
    program: [
      {
        path: `/${year}/program`,
        icon: faCalendarAlt,
        label: "Conference Schedule",
        comment: `General schedule of DCCN'${year} conference`,
      },
      {
        path: `/${year}/program#plenary`,
        icon: faStar,
        label: "Plenary session",
        comment: "Keynote speakers and presentations",
      },
      ...tracks.map((track) => ({
        path: `/${year}/program#${track.slug}`,
        icon: trackIcons[track.icon],
        label: `Track ${track.letter}: ${track.name}`,
        comment: `Room ${String(track.room)}`,
      })),
    ],
  };
};
