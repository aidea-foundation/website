import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { usePageMeta } from "@/lib/use-page-meta";

// Artwork submissions go to Netlify Forms, like the contact form. Netlify finds
// the form at deploy time through the hidden static copy named "artwork" in
// client/index.html. Every field name below must also be in that copy, or
// Netlify silently drops it.
const FORM_NAME = "artwork";

// Daniel (Dec 2026): submissions are for one event only, not open to anyone.
// When the event changes, change it here; the name is also sent with each
// submission (field "event") so the Foundation can tell entries apart.
const EVENT = {
  name: "Neurodivergent Art Show",
  href: "/events/neurodivergent-art-show",
};

// Netlify rejects a submission request over 8 MB. Photos are shrunk in the
// browser first, so this only bites for an image the browser can't resize.
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const MAX_IMAGE_SIDE = 2000;

const MEDIUMS = [
  "Drawing",
  "Painting",
  "Mixed media",
  "Sculpture or 3D",
  "Digital art",
  "Photography",
  "STEAM project or invention",
  "Other",
];

const WHAT_TO_SEND = [
  "Drawing and painting",
  "Sculpture and 3D",
  "Digital art and photography",
  "Inventions and STEAM projects",
  "Art inspired by world cultures",
];

// How the family will hand in the piece. Only "online" needs a photo; for the
// other two the Foundation emails the details. No mailing address or drop-off
// location is given on the page until the Foundation has one to publish.
const DELIVERY_OPTIONS = [
  {
    value: "online",
    label: "Online",
    note: "Upload a photo of the artwork below.",
  },
  {
    value: "mail",
    label: "By mail",
    note: "Mailing address: TBD. We'll email it to you once it's set.",
  },
  {
    value: "dropoff",
    label: "Drop it off",
    note: "The drop-off location will be announced soon. We'll email you the details.",
  },
] as const;
type Delivery = (typeof DELIVERY_OPTIONS)[number]["value"];

type Fields = {
  childFirstName: string;
  childLastName: string;
  artistAge: string;
  title: string;
  medium: string;
  story: string;
  firstName: string;
  lastName: string;
  email: string;
  delivery: Delivery;
};

const EMPTY: Fields = {
  childFirstName: "",
  childLastName: "",
  artistAge: "",
  title: "",
  medium: "",
  story: "",
  firstName: "",
  lastName: "",
  email: "",
  delivery: "online",
};

type Status = "idle" | "sending" | "sent" | "failed";

export default function Submit() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  // The child's name goes on the card shown with the artwork, unless the
  // family ticks this; then the card just says "Student artwork".
  const [anonymous, setAnonymous] = useState(false);
  // Lets the Foundation sort entries for events just for students with
  // diverse needs. Private: never shown on the site.
  const [hasDiverseNeeds, setHasDiverseNeeds] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof Fields | "photo" | "consent", string>>
  >({});
  const [status, setStatus] = useState<Status>("idle");
  const fileInput = useRef<HTMLInputElement>(null);

  usePageMeta({
    title: "Submit Artwork | Aidea Foundation",
    description: `Parents and guardians of neurodivergent artists: submit your child's artwork for the ${EVENT.name}, sponsored by Aidea Foundation, a San Diego 501(c)(3).`,
    path: "/submit",
  });

  // Free the preview image's memory when it changes or the page closes.
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function choosePhoto(file: File | undefined) {
    setErrors((e) => ({ ...e, photo: undefined }));
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((e) => ({
        ...e,
        photo: "Please choose a photo (JPG, PNG or HEIC).",
      }));
      return;
    }
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  }

  function validate() {
    const e: typeof errors = {};
    if (!anonymous && !fields.childFirstName.trim())
      e.childFirstName = "Please add your child's first name.";
    if (!anonymous && !fields.childLastName.trim())
      e.childLastName = "Please add your child's last name.";
    const age = Number(fields.artistAge);
    if (!fields.artistAge || !Number.isInteger(age) || age < 1 || age > 25)
      e.artistAge = "Please add your child's age.";
    if (!fields.title.trim())
      e.title = 'Please give the piece a title, even "Untitled".';
    if (fields.delivery === "online" && !photo)
      e.photo = "Please add a photo of the artwork.";
    if (!fields.firstName.trim()) e.firstName = "Please add your first name.";
    if (!fields.lastName.trim()) e.lastName = "Please add your last name.";
    if (!/^\S+@\S+\.\S+$/.test(fields.email))
      e.email = "Please add an email address we can reach you at.";
    if (!consent)
      e.consent =
        "We need a parent or guardian's permission to accept the artwork.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const image = photo ? await shrinkImage(photo) : null;
      if (image && image.size > MAX_UPLOAD_BYTES) {
        setStatus("idle");
        setErrors((e) => ({
          ...e,
          photo:
            "That photo is too large to send. Please choose a smaller one (under 8 MB).",
        }));
        return;
      }
      const body = new FormData();
      body.append("form-name", FORM_NAME);
      // Subject line of the notification email Netlify sends for each submission.
      body.append("subject", "New artwork submission (%{submissionId})");
      body.append("event", EVENT.name);
      for (const [key, value] of Object.entries(fields)) {
        const anonName =
          anonymous && (key === "childFirstName" || key === "childLastName");
        body.append(key, anonName ? "" : value.trim());
      }
      body.append("anonymous", anonymous ? "yes" : "no");
      body.append("consent", "yes");
      body.append("diverseNeeds", hasDiverseNeeds ? "yes" : "no");
      if (image) body.append("photo", image, image.name);
      // No Content-Type header: the browser sets multipart/form-data with its boundary.
      const res = await fetch("/", { method: "POST", body });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
      document
        .getElementById("submit-form")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setStatus("failed");
    }
  }

  function reset() {
    setFields(EMPTY);
    setPhoto(null);
    setPreview(null);
    setConsent(false);
    setAnonymous(false);
    setHasDiverseNeeds(false);
    setErrors({});
    setStatus("idle");
    if (fileInput.current) fileInput.current.value = "";
  }

  return (
    // A dark gallery wall, unlike the light title band on the other pages: the
    // form sits on the wall and the visitor's own piece hangs beside it.
    <section className="relative overflow-hidden bg-[#1c2533]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 45% 55% at 78% 30%, hsla(40, 80%, 70%, 0.10), transparent 70%)",
        }}
      />
      <div
        id="submit-form"
        className="relative mx-auto grid max-w-6xl scroll-mt-24 gap-12 px-6 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16"
      >
        <div>
          <p className="eyebrow">Submit artwork: {EVENT.name}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.1] text-white md:text-5xl">
            Share your young artist's work
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Entries are for the{" "}
            <a
              href={EVENT.href}
              className="text-white underline underline-offset-4"
            >
              {EVENT.name}
            </a>{" "}
            only. It is for neurodivergent artists, including people with
            autism, ADHD, Down syndrome or a learning difference.
          </p>
          <p className="mt-3 max-w-xl text-white/60">
            Add a photo and a few details, and watch the placard come together
            as you type.
          </p>

          <ul
            aria-label="What you can send"
            className="mt-8 flex flex-wrap gap-2"
          >
            {WHAT_TO_SEND.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/20 px-3 py-1.5 text-sm text-white/80"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            {status === "sent" ? (
              <div
                role="status"
                className="bg-white p-8 text-center shadow-2xl md:p-12"
              >
                <p className="eyebrow">Submission received</p>
                <h2 className="mt-4 text-3xl font-semibold text-primary">
                  Thank you for sharing!
                </h2>
                <span className="rule mx-auto mt-6" />
                <p className="mt-6 leading-relaxed text-foreground/80">
                  We've received "{fields.title.trim()}".{" "}
                  {fields.delivery === "mail"
                    ? `We'll email ${fields.email} with the mailing address once it's set.`
                    : fields.delivery === "dropoff"
                      ? `We'll email ${fields.email} once the drop-off location is set.`
                      : `We'll write to ${fields.email} if we have any questions or would like to feature it.`}
                </p>
                <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button onClick={reset} variant="outline" size="lg">
                    Submit another piece
                  </Button>
                  <Button asChild size="lg">
                    <Link href="/donate">Support young artists</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="bg-white p-8 shadow-2xl md:p-10"
              >
                <Section title="The artwork">
                  <fieldset>
                    <legend className="mb-2 block text-sm font-medium">
                      How will you hand in the artwork?
                    </legend>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {DELIVERY_OPTIONS.map((o) => (
                        <label
                          key={o.value}
                          className={cn(
                            "flex cursor-pointer items-center gap-2 border px-3 py-2.5 text-sm transition-colors",
                            fields.delivery === o.value
                              ? "border-primary bg-primary/5 font-medium text-primary"
                              : "border-foreground/20 hover:border-primary",
                          )}
                        >
                          <input
                            type="radio"
                            name="delivery"
                            value={o.value}
                            checked={fields.delivery === o.value}
                            onChange={() => {
                              set("delivery", o.value);
                              setErrors((e) => ({ ...e, photo: undefined }));
                            }}
                            className="accent-primary"
                          />
                          {o.label}
                        </label>
                      ))}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {
                        DELIVERY_OPTIONS.find(
                          (o) => o.value === fields.delivery,
                        )?.note
                      }
                    </p>
                  </fieldset>

                  <Field
                    id="photo"
                    label="Photo of the artwork"
                    optional={fields.delivery !== "online"}
                    error={errors.photo}
                  >
                    <label
                      htmlFor="photo"
                      className={cn(
                        "flex cursor-pointer flex-col items-center justify-center gap-2 border-2 border-dashed p-6 text-center transition-colors hover:border-primary",
                        errors.photo
                          ? "border-destructive"
                          : "border-foreground/20",
                        preview && "p-3",
                      )}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        choosePhoto(e.dataTransfer.files[0]);
                      }}
                    >
                      {preview ? (
                        <>
                          {/* Small here: the big framed preview is beside the form. */}
                          <span className="flex w-full items-center gap-4 text-left">
                            <img
                              src={preview}
                              alt=""
                              className="h-16 w-16 shrink-0 object-cover"
                            />
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-medium">
                                {photo?.name}
                              </span>
                              <span className="text-sm text-primary underline">
                                Choose a different photo
                              </span>
                            </span>
                          </span>
                        </>
                      ) : (
                        <>
                          <UploadIcon />
                          <span className="font-medium text-primary">
                            Choose a photo
                          </span>
                          <span className="text-sm text-muted-foreground">
                            or drag it here. A clear, well-lit photo works best.
                          </span>
                        </>
                      )}
                    </label>
                    <input
                      ref={fileInput}
                      id="photo"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => choosePhoto(e.target.files?.[0])}
                    />
                  </Field>

                  <div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        id="childFirstName"
                        label="Your child's first name"
                        error={anonymous ? undefined : errors.childFirstName}
                      >
                        <Input
                          id="childFirstName"
                          disabled={anonymous}
                          value={anonymous ? "" : fields.childFirstName}
                          onChange={(e) =>
                            set("childFirstName", e.target.value)
                          }
                        />
                      </Field>
                      <Field
                        id="childLastName"
                        label="Your child's last name"
                        error={anonymous ? undefined : errors.childLastName}
                      >
                        <Input
                          id="childLastName"
                          disabled={anonymous}
                          value={anonymous ? "" : fields.childLastName}
                          onChange={(e) => set("childLastName", e.target.value)}
                        />
                      </Field>
                    </div>
                    <div className="mt-3 text-sm text-muted-foreground">
                      <Check
                        id="anonymous"
                        checked={anonymous}
                        onChange={setAnonymous}
                      >
                        Keep my child anonymous. The card will just say "Student
                        artwork".
                      </Check>
                    </div>
                  </div>

                  <Field id="title" label="Title" error={errors.title}>
                    <Input
                      id="title"
                      value={fields.title}
                      onChange={(e) => set("title", e.target.value)}
                    />
                  </Field>

                  <Field
                    id="artistAge"
                    label="Your child's age"
                    error={errors.artistAge}
                  >
                    <Input
                      id="artistAge"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={25}
                      className="max-w-[8rem]"
                      value={fields.artistAge}
                      onChange={(e) => set("artistAge", e.target.value)}
                    />
                  </Field>

                  <div className="border border-foreground/10 bg-paper p-4 text-sm leading-relaxed">
                    <Check
                      id="diverseNeeds"
                      checked={hasDiverseNeeds}
                      onChange={setHasDiverseNeeds}
                    >
                      My child is neurodivergent (for example autistic, or has
                      ADHD, Down syndrome or a learning difference).
                    </Check>
                    <p className="mt-2 pl-7 text-muted-foreground">
                      Optional. Some of our events are just for these students,
                      so this helps us match the work to the right event. Only
                      the Aidea Foundation team sees it, and it is never shown
                      publicly.
                    </p>
                  </div>

                  <Field id="medium" label="What kind of work is it?" optional>
                    <select
                      id="medium"
                      value={fields.medium}
                      onChange={(e) => set("medium", e.target.value)}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Choose one</option>
                      {MEDIUMS.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </Field>

                  <Field id="story" label="The story behind it" optional>
                    <Textarea
                      id="story"
                      rows={4}
                      placeholder="What inspired it? How was it made? Anything your child wants people to know."
                      value={fields.story}
                      onChange={(e) => set("story", e.target.value)}
                    />
                  </Field>
                </Section>

                <Section title="Parent or guardian">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      id="firstName"
                      label="Your first name"
                      error={errors.firstName}
                    >
                      <Input
                        id="firstName"
                        autoComplete="given-name"
                        value={fields.firstName}
                        onChange={(e) => set("firstName", e.target.value)}
                      />
                    </Field>
                    <Field
                      id="lastName"
                      label="Your last name"
                      error={errors.lastName}
                    >
                      <Input
                        id="lastName"
                        autoComplete="family-name"
                        value={fields.lastName}
                        onChange={(e) => set("lastName", e.target.value)}
                      />
                    </Field>
                  </div>
                  <div>
                    <Field id="email" label="Email" error={errors.email}>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={fields.email}
                        onChange={(e) => set("email", e.target.value)}
                      />
                    </Field>
                  </div>

                  <div className="space-y-4 border-l-2 border-brass bg-paper p-4 text-sm leading-relaxed">
                    <Check
                      id="consent"
                      checked={consent}
                      onChange={(v) => {
                        setConsent(v);
                        setErrors((e) => ({ ...e, consent: undefined }));
                      }}
                    >
                      I am this child's parent or legal guardian, and I give
                      Aidea Foundation permission to show this artwork on its
                      website, on social media and at its events.
                    </Check>
                    {errors.consent && (
                      <p role="alert" className="text-destructive">
                        {errors.consent}
                      </p>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Your child's name appears only on the card shown with the
                    artwork, unless you choose to keep them anonymous. Your name
                    and email stay private and are used only about this
                    submission.
                  </p>
                </Section>

                <Button
                  type="submit"
                  size="lg"
                  className="mt-2 w-full text-base"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending..." : "Submit artwork"}
                </Button>

                {status === "failed" && (
                  <div
                    role="alert"
                    className="mt-6 border-l-2 border-destructive bg-paper p-4 text-sm leading-relaxed"
                  >
                    Sorry, the artwork could not be sent. Please try again, or
                    email the photo and details to{" "}
                    <a
                      href="mailto:connect@aideafoundation.org"
                      className="text-primary underline"
                    >
                      connect@aideafoundation.org
                    </a>
                    .
                  </div>
                )}
              </form>
            )}
          </div>

          <p className="mt-8 text-sm leading-relaxed text-white/60">
            Questions? Write to{" "}
            <a
              href="mailto:connect@aideafoundation.org"
              className="text-white underline-offset-4 hover:underline"
            >
              connect@aideafoundation.org
            </a>{" "}
            or call{" "}
            <a
              href="tel:+18588332993"
              className="text-white underline-offset-4 hover:underline"
            >
              858-833-2993
            </a>
            .
          </p>
        </div>

        <aside className="hidden self-start lg:sticky lg:top-28 lg:block lg:pt-4">
          <p className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
            {status === "sent" ? "Received" : "Live preview"}
          </p>
          <PreviewFrame
            image={preview}
            title={fields.title.trim()}
            artist={
              anonymous
                ? ""
                : [fields.childFirstName, fields.childLastName]
                    .map((n) => n.trim())
                    .filter(Boolean)
                    .join(" ")
            }
          />
        </aside>
      </div>
    </section>
  );
}

/** The visitor's piece, framed and placarded like the art on the Art Show page. */
function PreviewFrame({
  image,
  title,
  artist,
}: {
  image: string | null;
  title: string;
  artist: string;
}) {
  return (
    <figure className="relative mx-auto flex max-w-[16rem] flex-col items-center sm:max-w-xs">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 left-1/2 h-[80%] w-[170%] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 50%, hsla(40, 90%, 72%, 0.18), transparent 100%)",
        }}
      />
      <div className="relative w-full border-[10px] border-[#14110f] bg-white p-[9%] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.8)]">
        {image ? (
          <img
            src={image}
            alt="Your artwork, as it could look framed"
            className="block h-auto max-h-[22rem] w-full object-contain"
          />
        ) : (
          <div className="flex aspect-[4/5] flex-col items-center justify-center gap-3 border-2 border-dashed border-foreground/15 px-4 text-center text-sm text-muted-foreground">
            <UploadIcon />
            Your child's artwork appears here
          </div>
        )}
      </div>
      <figcaption className="relative mt-5 min-w-[11rem] bg-[#f4efe6] px-4 py-2 text-center text-[#2a2520] shadow-sm">
        <span
          className={cn(
            "block font-serif text-sm italic leading-tight",
            !title && "text-[#2a2520]/40",
          )}
        >
          {title || "Title of the piece"}
        </span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a6a3a]">
          {artist || "Student artwork"}
        </span>
      </figcaption>
    </figure>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="mb-10 space-y-5">
      <legend className="mb-5 font-serif text-xl font-semibold text-primary">
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
        {optional && (
          <span className="ml-1 font-normal text-muted-foreground">
            (optional)
          </span>
        )}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function Check({
  id,
  checked,
  onChange,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={id} className="flex cursor-pointer gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 accent-primary"
      />
      <span>{children}</span>
    </label>
  );
}

function UploadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-8 w-8 text-brass"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  );
}

/**
 * Phone photos are often 5-15 MB. Scale to at most MAX_IMAGE_SIDE pixels on the
 * long side and re-encode as JPEG, which keeps them well under Netlify's limit
 * and plenty sharp for the web. If the browser can't decode the file (HEIC on
 * some browsers), send the original unchanged.
 */
async function shrinkImage(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(
      1,
      MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height),
    );
    if (scale === 1 && file.size < 2 * 1024 * 1024) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.fillStyle = "#fff"; // transparent PNGs get a white background, not black
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) =>
      canvas.toBlob(r, "image/jpeg", 0.85),
    );
    if (!blob) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], name, { type: "image/jpeg" });
  } catch {
    return file;
  }
}
