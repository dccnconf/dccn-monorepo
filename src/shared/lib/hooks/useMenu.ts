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
      { path: `/${year}#about`, icon: faInfo, label: t("nav.about"), comment: t("comments.about") },
      {
        path: `/${year}#keynotes`,
        icon: faStar,
        label: t("nav.keynotes"),
        comment: t("comments.keynotes"),
      },
      {
        path: `/${year}#timeline`,
        icon: faCalendarDay,
        label: t("nav.timeline"),
        comment: t("comments.timeline"),
      },
      {
        path: `/${year}#venue`,
        icon: faLocationArrow,
        label: t("nav.venue"),
        comment: t("comments.venue"),
      },
      {
        path: `/${year}#fees`,
        icon: faCoins,
        label: t("nav.fees"),
        comment: t("comments.fees"),
      },
      {
        path: `/${year}#committee`,
        icon: faUserFriends,
        label: t("nav.committee"),
        comment: t("comments.committee"),
      },
    ],
    program: [
      {
        path: `/${year}/program`,
        icon: faCalendarAlt,
        label: t("nav.schedule"),
        comment: t("comments.schedule", { year }),
      },
      {
        path: `/${year}/program#plenary`,
        icon: faStar,
        label: t("nav.plenary"),
        comment: t("comments.plenary"),
      },
      ...tracks.map((track) => ({
        path: `/${year}/program#${track.slug}`,
        icon: trackIcons[track.icon],
        label: t("program.track", { letter: track.letter, name: track.name }),
        comment: t("program.room", { room: String(track.room) }),
      })),
    ],
  };
};
