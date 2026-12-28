import { Link } from "@shared/ui/Link";
import { Typography } from "@shared/ui/Typography";
import { useConference } from "@ui/ConferenceContext";
import { useTranslation } from "next-i18next/pages";

export const Venue = () => {
  const { venue } = useConference();
  const { t } = useTranslation("home");

  return (
    <div className="block">
      <img
        src="/common/images/undraw_navigation.svg"
        alt="Image navigation"
        className="w-4/5 mx-auto sm:w-2/5 sm:float-right pt-3"
      />
      <div className="block">
        <Typography variant="body" className="md:mx-auto text-gray-700 mt-4">
          {venue.description}
        </Typography>
        <Typography variant="body" className="md:mx-auto text-gray-700 mt-4 font-bold">
          {t("venue.address.label")}
        </Typography>
        <Typography variant="body" className="md:mx-auto text-gray-700 italic">
          <Link isExternal variant="indigo" href={venue.url} target="_blank">
            {venue.name}
          </Link>
          , {venue.address}
        </Typography>
        <Typography variant="body" className="md:mx-auto text-gray-700 mt-4 font-bold">
          <Link isExternal variant="indigo" href={venue.map} target="_blank">
            {t("venue.map.label")}
          </Link>
        </Typography>
      </div>
    </div>
  );
};
