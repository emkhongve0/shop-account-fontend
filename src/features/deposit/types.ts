export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export function copyToClipboard(text: string, onCopy: () => void) {
  navigator.clipboard.writeText(text).then(onCopy);
}

export type PaymentStatus =
  | "waiting"
  | "checking"
  | "received"
  | "success"
  | "expired";
export type TxStatus =
  | "Pending"
  | "Processing"
  | "Completed"
  | "Expired"
  | "Failed";

export interface DepositRecord {
  id: string;
  amount: number;
  status: TxStatus;
  createdAt: string;
  completedAt: string | null;
}