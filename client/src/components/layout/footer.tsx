import { useState } from "react";
import { Link } from "wouter";

const links = [
  { href: "/about", label: "About" },
  { href: "/our-work", label: "Our Work" },
  { href: "/events", label: "Events" },
  { href: "/submit", label: "Submit Artwork" },
  { href: "/contact", label: "Contact" },
  { href: "/donate", label: "Donate" },
  { href: "/stay-in-the-loop", label: "Stay in the Loop" },
];

// Signups go to the same Netlify form as the Stay in the Loop page
// ("stay-in-the-loop", registered by the hidden copy in client/index.html).
// Name is left empty here; the form only needs the email.
const SIGNUP_FORM = "stay-in-the-loop";

function KeepInTouch() {
  const [email, setEmail] = useState("");
  const [botField, setBotField] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed" | "invalid">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": SIGNUP_FORM,
          name: "",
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
    <div className="grid gap-6 border-b border-primary-foreground/20 pb-12 md:grid-cols-2 md:items-center md:gap-12">
      <div>
        <h3 className="text-2xl font-semibold md:text-3xl">Keep in touch</h3>
        <p className="mt-3 max-w-md leading-relaxed text-primary-foreground/75">
          Sign up for our weekly newsletter and we'll keep you posted on what's happening at
          Aidea Foundation. We'll only write to you about the Foundation.
        </p>
      </div>
      {status === "done" ? (
        <p role="status" className="text-lg font-semibold">
          Thank you! You're on the list.
        </p>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <label htmlFor="footer-email" className="sr-only">
            Email address
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="footer-email"
              type="email"
              autoComplete="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "sending") setStatus("idle");
              }}
              className="h-12 w-full flex-1 rounded-none border border-primary-foreground/30 bg-white px-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brass"
            />
            {/* Honeypot: hidden from people, filled in by bots. */}
            <input
              name="bot-field"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              value={botField}
              onChange={(e) => setBotField(e.target.value)}
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="h-12 shrink-0 bg-brass px-8 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-primary disabled:opacity-60"
            >
              {status === "sending" ? "Signing up..." : "Sign up"}
            </button>
          </div>
          {status === "invalid" && (
            <p role="alert" className="mt-3 text-sm text-brass-light">
              Please enter a valid email address.
            </p>
          )}
          {status === "failed" && (
            <p role="alert" className="mt-3 text-sm text-primary-foreground/80">
              Sorry, that didn't go through. Please try again, or email{" "}
              <a href="mailto:nexus@aideafoundation.org" className="underline">
                nexus@aideafoundation.org
              </a>
              .
            </p>
          )}
        </form>
      )}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <KeepInTouch />
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold">Aidea Foundation</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
              A 501(c)(3) public charity based in San Diego, California.
              <br />
              EIN 99-2695282
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
              Pages
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
              Contact
            </h4>
            <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed">
              <a href="mailto:nexus@aideafoundation.org" className="block hover:underline">
                nexus@aideafoundation.org
              </a>
              <a href="tel:+18588332993" className="block hover:underline">
                858-833-2993
              </a>
              <span className="block">5965 Village Way, Suite 204</span>
              <span className="block">San Diego, CA 92130</span>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/20 pt-6 text-xs text-primary-foreground/60">
          &copy; {new Date().getFullYear()} Aidea Foundation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
