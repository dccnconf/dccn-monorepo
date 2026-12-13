import { faFilePdf } from "@fortawesome/free-regular-svg-icons";
import { faVideo } from "@fortawesome/free-solid-svg-icons";
import { Flex } from "@shared/ui/Flex";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "@shared/ui/Link";
import { Typography } from "@shared/ui/Typography";
import { useConference, usePath } from "@ui/ConferenceContext";

export const Hero = () => {
  const site = useConference();
  const path = usePath();
  
  return (
    <Flex
      as="section"
      className="mt-10 mb-10 mx-auto max-w-screen-xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28"
    >
      <div className="min-w-0 break-words sm:text-center lg:text-left lg:w-3/4">
        <Typography className="mt-3 text-lg text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-2xl lg:mx-0">
          Welcome to the {site.edition} International Conference on
        </Typography>
        
        <Typography
          as="h1"
          className="text-4xl tracking-tight leading-10 font-extrabold text-gray-900 sm:text-5xl sm:leading-none md:text-6xl"
        >
          Distributed Computer and Communication Networks:
          <br />
          <span className="text-indigo-600">Control, Computation, Communications</span>
        </Typography>
        
        <br className="hidden lg:block lg:mt-12" />
        
        <Typography className="mt-3 text-lg font-bold sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-2xl lg:mx-0">
          <span className="text-gray-900">{site.dates}</span>
          <br />
          <span className="text-gray-500">{site.location}</span>
        </Typography>
        
        <br className="hidden lg:block lg:mt-12" />
        
        <div className="mt-3 mx-0 md:mx-16 lg:mx-0 lg:w-1/2">
          <div className="rounded-md shadow">
            <Link
              isExternal
              href={site.plenaryVideo}
              target="_blank"
              className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base leading-6 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:border-indigo-700 transition duration-150 ease-in-out md:py-4 md:text-lg md:px-12"
            >
              <FontAwesomeIcon icon={faVideo} size="lg" className="mr-2" />
              Watch plenary session
            </Link>
          </div>
        </div>
        
        <div className="mt-3 mx-0 md:mx-16 lg:mx-0 lg:w-1/2">
          <div className="rounded-md shadow">
            <Link
              isExternal
              href={site.proceedingsVolume}
              target="_blank"
              className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base leading-6 font-medium rounded-md text-white bg-gray-500 hover:bg-gray-600 focus:outline-none transition duration-150 ease-in-out md:py-4 md:text-lg md:px-10"
            >
              <FontAwesomeIcon icon={faFilePdf} size="lg" className="mr-2" />
              Download RSCI Proceedings Volume
            </Link>
          </div>
        </div>
      </div>
      
      <div className="hidden lg:block self-center">
        <img src={path("/images/dccn-logo.png")} alt="DCCN logotype" />
      </div>
    </Flex>
  );
};
