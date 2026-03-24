import { SignalDomain } from "./types";

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function scoreColor(score: number): string {
  if (score < 40) return "text-[#C7E913]";
  if (score < 70) return "text-[#FF8D07]";
  return "text-[#CD1986]";
}

export function scoreColorHex(score: number): string {
  if (score < 40) return "#C7E913";
  if (score < 70) return "#FF8D07";
  return "#CD1986";
}

export function scoreBg(score: number): string {
  if (score < 40) return "#C7E913";
  if (score < 70) return "#FF8D07";
  return "#CD1986";
}

export function domainColorHex(domain: SignalDomain): string {
  switch (domain) {
    case "identity": return "#6863F2";
    case "communication": return "#51D5C8";
    case "domain": return "#FF8D07";
    case "behavioral": return "#C7E913";
  }
}

export function entityTypeColor(type: string): string {
  switch (type) {
    case "user": return "#6863F2";
    case "vendor": return "#51D5C8";
    case "account": return "#C7E913";
    case "domain": return "#FF8D07";
    default: return "#8A9BAA";
  }
}
