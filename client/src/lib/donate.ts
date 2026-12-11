// Where a donation goes once the visitor presses "Donate".
//
// NO PAYMENT PROVIDER IS CONNECTED YET. Until one is, this returns
// { status: "not-configured" } and the donate page tells the visitor to
// contact the Foundation instead. It never pretends a payment went through.
//
// To go live, pick a provider and replace the body of startDonation, e.g.:
//   - Stripe Payment Links / Checkout: redirect to a link per amount, or to a
//     Checkout session created by a small serverless function.
//   - PayPal Donate button: redirect to
//     https://www.paypal.com/donate?hosted_button_id=...&amount=...
//   - Givebutter / Donorbox / Zeffy: redirect to the campaign URL with the
//     amount as a query parameter, or embed their widget on the page.
// Then set DONATIONS_ENABLED to true.

export type Frequency = "once" | "monthly";

export interface DonationRequest {
  amount: number; // whole US dollars
  frequency: Frequency;
}

export type DonationResult = { status: "redirecting" } | { status: "not-configured" };

export const DONATIONS_ENABLED = false;

export async function startDonation(_req: DonationRequest): Promise<DonationResult> {
  return { status: "not-configured" };
}
