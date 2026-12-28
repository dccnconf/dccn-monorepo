import { trackIcons } from "@shared/utils";
import { useConference } from "@ui/ConferenceContext";
import { useTranslation } from "next-i18next/pages";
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
  const { t } = useTranslation("common");

  return {
    conference: [
      {
        path: `/${year}#about`,
        icon: faInfo,
        label: t("nav.about.label"),
        comment: t("nav.about.hint"),
      },
      {
        path: `/${year}#keynotes`,
        icon: faStar,
        label: t("nav.keynotes.label"),
        comment: t("nav.keynotes.hint"),
      },
      {
        path: `/${year}#timeline`,
        icon: faCalendarDay,
        label: t("nav.timeline.label"),
        comment: t("nav.timeline.hint"),
      },
      {
        path: `/${year}#venue`,
        icon: faLocationArrow,
        label: t("nav.venue.label"),
        comment: t("nav.venue.hint"),
      },
      {
        path: `/${year}#fees`,
        icon: faCoins,
        label: t("nav.fees.label"),
        comment: t("nav.fees.hint"),
      },
      {
        path: `/${year}#committee`,
        icon: faUserFriends,
        label: t("nav.committee.label"),
        comment: t("nav.committee.hint"),
      },
    ],
    program: [
      {
        path: `/${year}/program`,
        icon: faCalendarAlt,
        label: t("nav.schedule.label"),
        comment: t("nav.schedule.hint", { year }),
      },
      {
        path: `/${year}/program#plenary`,
        icon: faStar,
        label: t("nav.plenary.label"),
        comment: t("nav.plenary.hint"),
      },
      ...tracks.map((track) => ({
        path: `/${year}/program#${track.slug}`,
        icon: trackIcons[track.icon],
        label: t("tracks.label", { letter: track.letter, name: track.name }),
        comment: t("tracks.hint", { room: String(track.room) }),
      })),
    ],
  };
};
