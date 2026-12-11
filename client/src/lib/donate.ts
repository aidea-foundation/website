// Where a donation goes once the visitor presses "Donate".
//
// Donations are processed by Givebutter (chosen by the Foundation, Dec 2026).
// The donate page collects the amount and frequency, then sends the visitor
// to the Foundation's Givebutter campaign checkout with those prefilled.
//
// TO GO LIVE: paste the campaign's public URL below, e.g.
//   "https://givebutter.com/aidea-foundation"
// Until it is set, pressing Donate tells the visitor online giving isn't open
// and gives the Foundation's email and phone. It never pretends a payment
// went through.
//
// In the Givebutter campaign settings, make sure:
//   - the preset amounts are 5, 10, 15, 25, 50 and 100, and custom amounts
//     are allowed (Givebutter only prefills amounts the campaign offers);
//   - monthly giving is turned on.
// URL parameters: https://help.givebutter.com/en/articles/4868782-how-to-leverage-url-parameters

export const GIVEBUTTER_CAMPAIGN_URL = "";

export type Frequency = "once" | "monthly";

export interface DonationRequest {
  amount: number; // whole US dollars
  frequency: Frequency;
}

export type DonationResult = { status: "redirecting" } | { status: "not-configured" };

export const DONATIONS_ENABLED = GIVEBUTTER_CAMPAIGN_URL !== "";

export function givebutterCheckoutUrl({ amount, frequency }: DonationRequest): string {
  const base = GIVEBUTTER_CAMPAIGN_URL.replace(/\/+$/, "");
  // Appending /donate (or /support for /c/ links) opens checkout directly.
  const checkout = base.includes("/c/") ? `${base}/support` : `${base}/donate`;
  const params = new URLSearchParams({ amount: String(amount), frequency });
  return `${checkout}?${params}`;
}

export async function startDonation(req: DonationRequest): Promise<DonationResult> {
  if (!DONATIONS_ENABLED) return { status: "not-configured" };
  window.location.assign(givebutterCheckoutUrl(req));
  return { status: "redirecting" };
}
