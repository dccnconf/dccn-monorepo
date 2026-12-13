import type { Conference } from "@shared/lib/conference";
import { createContext, useContext } from "react";

export const ConferenceContext = createContext<Conference | null>(null);

export const useConference = () => {
  const site = useContext(ConferenceContext);
  if (!site) throw new Error("Conference layout missing");
  return site;
};

export const usePath = () => {
  const { year } = useConference();
  return (path = "") =>
    path.startsWith("https://") || path.startsWith("http://") ? path : `/${year}${path}`;
};
