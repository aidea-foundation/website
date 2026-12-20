import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { usePageMeta } from "@/lib/use-page-meta";
import PageHeader from "@/components/layout/page-header";

// Artwork submissions go to Netlify Forms, like the contact form. Netlify finds
// the form at deploy time through the hidden static copy named "artwork" in
// client/index.html. Every field name below must also be in that copy, or
// Netlify silently drops it.
const FORM_NAME = "artwork";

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
  "Drawings, paintings and mixed media",
  "Sculpture, clay and other 3D work",
  "Digital art and photography",
  "STEAM projects: inventions, robots, models and experiments",
  "Work inspired by cultures and traditions from around the world",
];

type Fields = {
  artistName: string;
  artistAge: string;
  title: string;
  medium: string;
  story: string;
  guardianName: string;
  email: string;
};

const EMPTY: Fields = {
  artistName: "",
  artistAge: "",
  title: "",
  medium: "",
  story: "",
  guardianName: "",
  email: "",
};

type Status = "idle" | "sending" | "sent" | "failed";

export default function Submit() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [showName, setShowName] = useState(true);
  const [errors, setErrors] = useState<
    Partial<Record<keyof Fields | "photo" | "consent", string>>
  >({});
  const [status, setStatus] = useState<Status>("idle");
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => window.scrollTo(0, 0), []);
  usePageMeta({
    title: "Submit Artwork | Aidea Foundation",
    description:
      "Parents and guardians: share your child's artwork or STEAM project with Aidea Foundation, a San Diego 501(c)(3) that celebrates what kids with diverse needs can do.",
    path: "/submit",
  });

  // Free the preview image's memory when it changes or the page closes.
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );

  function set<K extends keyof Fields>(key: K, value: string) {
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
    if (!fields.artistName.trim())
      e.artistName = "Please add the artist's first name.";
    const age = Number(fields.artistAge);
    if (!fields.artistAge || !Number.isInteger(age) || age < 1 || age > 25)
      e.artistAge = "Please add the artist's age.";
    if (!fields.title.trim())
      e.title = 'Please give the piece a title, even "Untitled".';
    if (!photo) e.photo = "Please add a photo of the artwork.";
    if (!fields.guardianName.trim()) e.guardianName = "Please add your name.";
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
    if (!validate() || !photo) return;
    setStatus("sending");
    try {
      const image = await shrinkImage(photo);
      if (image.size > MAX_UPLOAD_BYTES) {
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
      for (const [key, value] of Object.entries(fields))
        body.append(key, value.trim());
      body.append("consent", "yes");
      body.append("showName", showName ? "yes" : "no");
      body.append("photo", image, image.name);
      // No Content-Type header: the browser sets multipart/form-data with its boundary.
      const res = await fetch("/", { method: "POST", body });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
      document.getElementById("submit-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setStatus("failed");
    }
  }

  function reset() {
    setFields(EMPTY);
    setPhoto(null);
    setPreview(null);
    setConsent(false);
    setShowName(true);
    setErrors({});
    setStatus("idle");
    if (fileInput.current) fileInput.current.value = "";
  }

  return (
    <>
      <PageHeader
        eyebrow="Art Show & Submissions"
        title="Share your child's artwork"
      >
        Part of our mission is giving students a platform to show their STEAM
        projects and art, so their hard work and imagination get the recognition
        they deserve. If your child has made something they're proud of, we'd
        love to see it.
      </PageHeader>
      <div className="bg-paper py-16 md:py-20">
        <div
          id="submit-form"
          className="mx-auto grid max-w-6xl scroll-mt-24 gap-16 px-6 md:grid-cols-[2fr_3fr]"
        >
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              What you can send
            </h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-foreground/80">
              {WHAT_TO_SEND.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2.5 h-px w-4 shrink-0 bg-brass"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Every young artist is welcome
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/80">
              We especially want to celebrate kids with autism, ADHD and other
              learning differences, children affected by domestic violence, and
              students from underrepresented communities.
            </p>

            <h2 className="mt-10 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Your child's privacy
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/80">
              We only ask for your child's first name and age. Your email is
              used to contact you about this submission and is never shown
              publicly.
            </p>

            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              Questions? Write to{" "}
              <a
                href="mailto:connect@aideafoundation.org"
                className="text-primary hover:underline"
              >
                connect@aideafoundation.org
              </a>{" "}
              or call{" "}
              <a
                href="tel:+18588332993"
                className="text-primary hover:underline"
              >
                858-833-2993
              </a>
              .
            </p>
          </div>

          {status === "sent" ? (
            <div
              role="status"
              className="self-start border border-foreground/10 bg-white p-8 text-center md:p-12"
            >
              <p className="eyebrow">Submission received</p>
              <h2 className="mt-4 text-3xl font-semibold text-primary">
                Thank you, and thank {fields.artistName.trim() || "your artist"}
                !
              </h2>
              <span className="rule mx-auto mt-6" />
              <p className="mt-6 leading-relaxed text-foreground/80">
                We've received "{fields.title.trim()}". We'll write to{" "}
                {fields.email} if we have any questions or would like to feature
                it.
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
              className="self-start border border-foreground/10 bg-white p-8 md:p-10"
            >
              <Section title="About the artist">
                <div className="grid gap-5 sm:grid-cols-[2fr_1fr]">
                  <Field
                    id="artistName"
                    label="First name"
                    error={errors.artistName}
                  >
                    <Input
                      id="artistName"
                      autoComplete="off"
                      value={fields.artistName}
                      onChange={(e) => set("artistName", e.target.value)}
                    />
                  </Field>
                  <Field id="artistAge" label="Age" error={errors.artistAge}>
                    <Input
                      id="artistAge"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={25}
                      value={fields.artistAge}
                      onChange={(e) => set("artistAge", e.target.value)}
                    />
                  </Field>
                </div>
              </Section>

              <Section title="The artwork">
                <Field
                  id="photo"
                  label="Photo of the artwork"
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
                        <img
                          src={preview}
                          alt="Preview of the chosen artwork"
                          className="max-h-72 w-auto object-contain"
                        />
                        <span className="text-sm text-primary underline">
                          Choose a different photo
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

                <Field id="title" label="Title" error={errors.title}>
                  <Input
                    id="title"
                    value={fields.title}
                    onChange={(e) => set("title", e.target.value)}
                  />
                </Field>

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
                    id="guardianName"
                    label="Your name"
                    error={errors.guardianName}
                  >
                    <Input
                      id="guardianName"
                      autoComplete="name"
                      value={fields.guardianName}
                      onChange={(e) => set("guardianName", e.target.value)}
                    />
                  </Field>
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
                    I am this child's parent or legal guardian, and I give Aidea
                    Foundation permission to show this artwork on its website,
                    on social media and at its events.
                  </Check>
                  {errors.consent && (
                    <p role="alert" className="text-destructive">
                      {errors.consent}
                    </p>
                  )}
                  <Check
                    id="showName"
                    checked={showName}
                    onChange={setShowName}
                  >
                    It's OK to show my child's first name and age with the
                    artwork.
                  </Check>
                </div>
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
      </div>
    </>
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
