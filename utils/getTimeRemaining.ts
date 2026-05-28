import { differenceInMinutes, isPast } from "date-fns";

export function getTimeRemaining(expiresAt: string) {
  const expiry = new Date(expiresAt);

  if (isPast(expiry)) {
    return "Session ended";
  }

  const minutesLeft = differenceInMinutes(expiry, new Date());

  if (minutesLeft < 1) {
    return "Ending now";
  }

  if (minutesLeft < 60) {
    return `${minutesLeft} min left`;
  }

  const hours = Math.floor(minutesLeft / 60);
  const mins = minutesLeft % 60;

  return `${hours}h ${mins}m left`;
}
