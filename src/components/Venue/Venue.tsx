import { usePath, useConference } from "@components/ConferenceContext";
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
        <p className="md:leading-7 md:text-xl md:mx-auto text-gray-700 mt-4">{venue.description}</p>
        <p className="md:leading-7 md:text-xl md:mx-auto text-gray-700 mt-4">
          <span className="font-bold">Address:</span>
          <br />
          <span className="italic">
            <a href={venue.url} target="_blank" className="text-indigo-700">
              {venue.name}
            </a>
            ,{" "}
          </span>
          <span className="italic">{venue.address}</span>
        </p>
        <p className="md:leading-7 md:text-xl md:mx-auto text-gray-700 mt-4 font-bold">
          <a href={venue.map} target="_blank" className="text-indigo-700">
            View on Map
          </a>
        </p>
      </div>
    </div>
  );
};
