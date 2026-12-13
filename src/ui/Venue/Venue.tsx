import { Link } from "@shared/ui/Link";
import { Typography } from "@shared/ui/Typography";
import { useConference, usePath } from "@ui/ConferenceContext";

export const Venue = () => {
  const { venue } = useConference();
  const path = usePath();
  return (
    <div className="block">
      <img
        src={path("/images/undraw_navigation.svg")}
        alt="Image navigation"
        className="w-4/5 mx-auto sm:w-2/5 sm:float-right pt-3"
      />
      <div className="block">
        <Typography variant="body" className="md:mx-auto text-gray-700 mt-4">
          {venue.description}
        </Typography>
        <Typography variant="body" className="md:mx-auto text-gray-700 mt-4">
          <span className="font-bold">Address:</span>
          <br />
          <span className="italic">
            <Link isExternal variant="indigo" href={venue.url} target="_blank">
              {venue.name}
            </Link>
            ,{" "}
          </span>
          <span className="italic">{venue.address}</span>
        </Typography>
        <Typography variant="body" className="md:mx-auto text-gray-700 mt-4 font-bold">
          <Link isExternal variant="indigo" href={venue.map} target="_blank">
            View on Map
          </Link>
        </Typography>
      </div>
    </div>
  );
};
