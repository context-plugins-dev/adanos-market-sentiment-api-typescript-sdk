import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current compact Polymarket interpretation for this ticker */
export const Mood = {
  Bullish: "bullish",
  Bearish: "bearish",
  Mixed: "mixed",
  EventDriven: "event_driven",
  Illiquid: "illiquid",
  Unclear: "unclear",
} as const;
export type Mood = (typeof Mood)[keyof typeof Mood] | (string & {});

export const moodSchema: EnumSchema<Mood> = s.enumOf<Mood>(Mood);
