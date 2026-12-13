import { Typography } from "@shared/ui/Typography";
import { usePath } from "@ui/ConferenceContext";
export const Proceedings = ({
  description,
  title,
  url,
  cover,
  note,
}: {
  description: string;
  title: string;
  url: string;
  cover?: string;
  note: string;
}) => {
  const path = usePath();
  return (
    <>
      <Typography as="div" variant="lead">
        <p className="">{description}</p>
        <div className="flex mt-6">
          {cover && <img src={path(cover)} className="mr-5 w-32" alt={title} />}
          <div style={{ wordBreak: "break-word" }}>
            <p className="font-semibold">
              {title}
              <br />
              <a className="text-blue-500" target="_blank" href={url}>
                {url}
              </a>
            </p>
            <p className="mt-8">{note}</p>
          </div>
        </div>
      </Typography>
    </>
  );
};
