import type { Track } from "@shared/lib/data";
import { faDesktop, faNetworkWired, faWaveSquare } from "@fortawesome/free-solid-svg-icons";

const clock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Moscow",
});
export const time = (value: string) => {
  return clock.format(new Date(value));
};
export const date = (
  value: string,
  format: "short" | "long" | "day" | "weekday" | "track" = "short",
) => {
  const d = new Date(value);
  const options = { timeZone: "Europe/Moscow" };
  const day = d.toLocaleDateString("en-GB", { ...options, day: "2-digit" });
  const month = d.toLocaleDateString("en-US", { ...options, month: "short" });
  const weekday = d.toLocaleDateString("en-US", { ...options, weekday: "long" });
  const year = d.toLocaleDateString("en-GB", { ...options, year: "numeric" });
  switch (format) {
    case "short":
      return `${day} ${month} ${year}`;
    case "long":
      return `${day} ${month}. ${year}, ${weekday}`;
    case "weekday":
      return `${day} ${month}. ${year} (${weekday})`;
    case "track":
      return `${day} ${month}., ${weekday}`;
    case "day":
      return `${day} ${month}`;
  }
};
export const trackIcons = {
  "network-wired": faNetworkWired,
  "wave-square": faWaveSquare,
  desktop: faDesktop,
};
const palette = [
  { bg: "bg-orange-100", text: "text-orange-300", strong: "text-orange-500" },
  { bg: "bg-green-100", text: "text-green-300", strong: "text-green-500" },
  { bg: "bg-purple-100", text: "text-purple-300", strong: "text-purple-500" },
] as const;
export const colors = (track: Track) => {
  return palette[(track.letter.toUpperCase().charCodeAt(0) - 65) % palette.length] ?? palette[0];
};
