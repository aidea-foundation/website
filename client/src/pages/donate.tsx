import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { DONATIONS_ENABLED, startDonation, type Frequency } from "@/lib/donate";
import { usePageMeta } from "@/lib/use-page-meta";
import { giftExamples } from "@/content/site";

const PRESET_AMOUNTS = [5, 10, 15, 25, 50, 100];
const OTHER = "other" as const;

type Choice = number | typeof OTHER;

export default function Donate() {
  const [frequency, setFrequency] = useState<Frequency>("once");
  const [choice, setChoice] = useState<Choice>(25);
  const [otherAmount, setOtherAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState(false);

  useEffect(() => window.scrollTo(0, 0), []);
  usePageMeta({
    title: "Donate | Aidea Foundation",
    description:
      "Gifts help pay for STEAM activities, educator training and art shows. Aidea Foundation is a 501(c)(3) public charity; donations are tax-deductible to the extent allowed by law.",
    path: "/donate",
  });

  const amount =
    choice === OTHER ? Math.floor(Number(otherAmount)) : choice;
  const amountValid = Number.isFinite(amount) && amount >= 1;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setNotice(false);
    if (!amountValid) {
      setError("Please enter an amount of at least $1.");
      return;
    }
    setError(null);
    const result = await startDonation({ amount, frequency });
    if (result.status === "not-configured") setNotice(true);
  }

  return (
    <div className="bg-paper py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[2fr_3fr]">
        <div>
          <h1 className="text-4xl font-semibold text-primary md:text-5xl">Donate</h1>
          <span className="rule mt-6" />
          {/* Keep this to things the Foundation actually does. The per-dollar
              examples below come from the Foundation (content/site.tsx). */}
          <p className="mt-6 text-lg leading-relaxed text-foreground/80">
            Gifts help pay for our STEAM activities, educator training and art shows. Our
            activities are for kids with autism, ADHD and other special needs, kids affected by
            domestic violence and kids from underrepresented groups.
          </p>

          <p className="mt-6 text-lg leading-relaxed text-foreground/80">
            Your gift could become something a child can hold: a brush, a frame, a seat in a
            class.
          </p>
          <ul className="mt-6 space-y-3 border-l-2 border-brass pl-5">
            {giftExamples.map((g) => (
              <li key={g.amount} className="leading-relaxed text-foreground/80">
                <span className="font-semibold text-primary">${g.amount}</span> {g.text}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Aidea Foundation is a 501(c)(3) public charity, EIN 99-2695282. Donations are
            tax-deductible to the extent allowed by law.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Questions about giving? Write to{" "}
            <a href="mailto:connect@aideafoundation.org" className="text-primary hover:underline">
              connect@aideafoundation.org
            </a>{" "}
            or call{" "}
            <a href="tel:+18588332993" className="text-primary hover:underline">
              858-833-2993
            </a>
            .
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="self-start border border-foreground/10 bg-white p-8 md:p-10"
          noValidate
        >
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Frequency
            </legend>
            <div className="mt-3 grid grid-cols-2 border border-primary">
              {(
                [
                  ["once", "One time"],
                  ["monthly", "Monthly"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={frequency === value}
                  onClick={() => setFrequency(value)}
                  className={cn(
                    "py-3 text-sm font-semibold transition-colors",
                    frequency === value
                      ? "bg-primary text-primary-foreground"
                      : "bg-white text-primary hover:bg-primary/5",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Amount
            </legend>
            <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {PRESET_AMOUNTS.map((value) => (
                <AmountButton
                  key={value}
                  selected={choice === value}
                  onClick={() => {
                    setChoice(value);
                    setError(null);
                  }}
                >
                  ${value}
                </AmountButton>
              ))}
              <AmountButton
                selected={choice === OTHER}
                onClick={() => setChoice(OTHER)}
                className="col-span-3 sm:col-span-2"
              >
                Other
              </AmountButton>
            </div>

            {choice === OTHER && (
              <div className="mt-4">
                <label htmlFor="other-amount" className="text-sm font-medium">
                  Other amount (USD)
                </label>
                <div className="relative mt-2">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="other-amount"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    autoFocus
                    value={otherAmount}
                    onChange={(e) => {
                      setOtherAmount(e.target.value);
                      setError(null);
                    }}
                    className="pl-7"
                    placeholder="Enter amount"
                  />
                </div>
              </div>
            )}
            {typeof choice === "number" &&
              giftExamples.some((g) => g.amount === choice) && (
                <p className="mt-3 text-sm text-muted-foreground">
                  ${choice} {giftExamples.find((g) => g.amount === choice)!.text}.
                </p>
              )}
            {error && (
              <p role="alert" className="mt-3 text-sm text-destructive">
                {error}
              </p>
            )}
          </fieldset>

          <Button type="submit" size="lg" className="mt-10 w-full text-base">
            {amountValid
              ? `Donate $${amount.toLocaleString("en-US")}${frequency === "monthly" ? " monthly" : ""}`
              : "Donate"}
          </Button>

          {!DONATIONS_ENABLED && !notice && (
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Online giving is being set up.
            </p>
          )}
          {DONATIONS_ENABLED && (
            <p className="mt-4 text-center text-xs text-muted-foreground">
              You'll complete your gift securely on Givebutter.
            </p>
          )}
          {notice && (
            <div role="status" className="mt-6 border-l-2 border-brass bg-paper p-4 text-sm leading-relaxed">
              Thank you for wanting to give. Online donations are not open yet, so no payment has
              been taken. To give now, please email{" "}
              <a href="mailto:connect@aideafoundation.org" className="text-primary underline">
                connect@aideafoundation.org
              </a>{" "}
              or call 858-833-2993.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

function AmountButton({
  selected,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { selected: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "border py-4 font-serif text-xl font-semibold transition-colors",
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-foreground/20 bg-white text-primary hover:border-primary",
        className,
      )}
      {...props}
    />
  );
}
