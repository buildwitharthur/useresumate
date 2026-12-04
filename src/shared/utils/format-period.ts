import { joinFilled } from "./join-filled";

/** Período de uma experiência. Ex.: "01/2022 - Atual". */
export const formatPeriod = (start: string, end: string, current: boolean) =>
  joinFilled([start, current ? "Atual" : end], " - ");
