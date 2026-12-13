import { Flex } from "@shared/ui/Flex";
import { Link } from "@shared/ui/Link";
import { Typography } from "@shared/ui/Typography";
import { usePath } from "@ui/ConferenceContext";

type Props = {
  description: string;
  title: string;
  url: string;
  cover?: string;
  note: string;
};

export const Proceedings = ({ description, title, url, cover, note }: Props) => {
  const path = usePath();
  return (
    <>
      <Typography variant="body">{description}</Typography>
      <Flex className="mt-6">
        {cover && <img src={path(cover)} className="mr-5 w-32" alt={title} />}
        <div style={{ wordBreak: "break-word" }}>
          <Typography variant="body" className="font-semibold">
            {title}
            <br />
            <Link variant="text" isExternal target="_blank" href={url}>
              {url}
            </Link>
          </Typography>
          <Typography variant="body" className="mt-8">
            {note}
          </Typography>
        </div>
      </Flex>
    </>
  );
};
