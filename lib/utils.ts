import { format, differenceInMinutes, isPast, parseISO} from "date-fns";

export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(dateStr: string): string {
  const date = parseISO(dateStr);
  return format(date, "MMM d, yyyy");
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
  }).format(amount);
}




export function formatExpires(expiresAt: string | Date): string {
  const expiryDate =
    typeof expiresAt === "string" ? parseISO(expiresAt) : expiresAt;

  if (isPast(expiryDate)) {
    return "Expired";
  }

  const minutesLeft = differenceInMinutes(expiryDate, new Date());

  if (minutesLeft < 1) {
    return "Ending now";
  }

  if (minutesLeft < 60) {
    return `${minutesLeft} min left`;
  }

  const hours = Math.floor(minutesLeft / 60);
  const minutes = minutesLeft % 60;

  if (minutes === 0) {
    return `${hours}h left`;
  }

  return `${hours}h ${minutes}m left`;
}
