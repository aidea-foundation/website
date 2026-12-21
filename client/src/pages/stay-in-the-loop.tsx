import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePageMeta } from "@/lib/use-page-meta";

// Mailing-list signup. Submitted to Netlify Forms as the "stay-in-the-loop"
// form; Netlify finds it at deploy time through the hidden static copy in
// client/index.html, so the field names there must match the ones here.
// Signups appear under Forms in the Netlify dashboard, where they can be
// exported as CSV to build the email list.
const FORM_NAME = "stay-in-the-loop";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "done" | "failed";

export default function StayInTheLoop() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [botField, setBotField] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => window.scrollTo(0, 0), []);
  usePageMeta({
    title: "Stay in the Loop | Aidea Foundation",
    description:
      "Join Aidea Foundation's email list for news about our STEAM activities, art shows and events for San Diego children.",
    path: "/stay-in-the-loop",
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": FORM_NAME,
          name: name.trim(),
          email: email.trim(),
          "bot-field": botField,
        }).toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="bg-paper py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[3fr_2fr]">
        <div>
          <p className="eyebrow">Stay in the Loop</p>
          <h1 className="mt-4 text-4xl font-semibold text-primary md:text-5xl">
            Hear what our students are doing
          </h1>
          <span className="rule mt-6" />
          <p className="mt-6 text-lg leading-relaxed text-foreground/80">
            Leave your email and we&rsquo;ll keep you up to date on Aidea Foundation&rsquo;s
            STEAM activities, art shows and community events. We send an update about once a
            week, and whenever there&rsquo;s major news.
          </p>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            We use your email only to send these updates. To be taken off the list at any
            time, write to{" "}
            <a href="mailto:connect@aideafoundation.org" className="text-primary hover:underline">
              connect@aideafoundation.org
            </a>
            .
          </p>
        </div>

        <div className="self-start border border-foreground/10 bg-white p-8 md:p-10">
          {status === "done" ? (
            <div role="status">
              <h2 className="text-2xl font-semibold text-primary">You&rsquo;re on the list</h2>
              <p className="mt-4 leading-relaxed text-foreground/80">
                Thank you for signing up. Our next update will arrive at{" "}
                <span className="font-medium text-foreground">{email.trim()}</span>.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h2 className="text-2xl font-semibold text-primary">Join our email list</h2>

              {/* Honeypot: hidden from people, filled in by spam bots. */}
              <p className="hidden">
                <label>
                  Don&rsquo;t fill this in:{" "}
                  <input
                    name="bot-field"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                  />
                </label>
              </p>

              <div className="mt-6">
                <label htmlFor="loop-name" className="text-sm font-medium">
                  Name <span className="text-muted-foreground">(optional)</span>
                </label>
                <Input
                  id="loop-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="loop-email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="loop-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                  }}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "loop-email-error" : undefined}
                  className="mt-2"
                />
                {error && (
                  <p id="loop-email-error" role="alert" className="mt-2 text-sm text-destructive">
                    {error}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="mt-8 w-full text-base"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Signing up..." : "Sign up"}
              </Button>

              {status === "failed" && (
                <p role="alert" className="mt-4 text-sm text-destructive">
                  Sorry, we couldn&rsquo;t sign you up just now. Please email{" "}
                  <a href="mailto:connect@aideafoundation.org" className="underline">
                    connect@aideafoundation.org
                  </a>{" "}
                  and ask to join the list.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
