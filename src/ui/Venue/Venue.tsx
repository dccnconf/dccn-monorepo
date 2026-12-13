import { Typography } from "@shared/ui/Typography";
import { usePath, useConference } from "@ui/ConferenceContext";
export const Venue = () => {
  const { venue } = useConference(),
    path = usePath();
  return (
    <div className="block">
      <img
        src={path("/images/undraw_navigation.svg")}
        alt="Image navigation"
        className="w-4/5 mx-auto sm:w-2/5 sm:float-right pt-3"
      />
      <div className="block">
        <Typography variant="lead" className="md:mx-auto text-gray-700 mt-4">
          {venue.description}
        </Typography>
        <Typography variant="lead" className="md:mx-auto text-gray-700 mt-4">
          <span className="font-bold">Address:</span>
          <br />
          <span className="italic">
            <a href={venue.url} target="_blank" className="text-indigo-700">
              {venue.name}
            </a>
            ,{" "}
          </span>
          <span className="italic">{venue.address}</span>
        </Typography>
        <Typography variant="lead" className="md:mx-auto text-gray-700 mt-4 font-bold">
          <a href={venue.map} target="_blank" className="text-indigo-700">
            View on Map
          </a>
        </Typography>
      </div>
    </div>
  );
};
