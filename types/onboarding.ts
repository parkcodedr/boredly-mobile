export type Mood = "bored" | "lonely" | "relaxed" | "vibing";

export interface OnboardingPayload {
  mood: string;
  comfortLevel: number;
  username: string;
  bio?: string;
}
