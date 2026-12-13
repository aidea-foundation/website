import { useEffect } from "react";
import Hero from "@/components/sections/hero";
import Mission from "@/components/sections/mission";
import ProgramCard from "@/components/sections/program-card";
import ContactForm from "@/components/sections/contact-form";

// Areas of work, described from what the Foundation has told us it does
// (Dec 2026). Don't add named programs here until the Foundation confirms
// them. The photos are Unsplash stock images, not the Foundation's own.
const programs = [
  {
    title: "STEAM Learning",
    description:
      "The Foundation supports programs in science, technology, engineering, the arts and mathematics, adapted for children on the autism spectrum and with other special needs.",
    // Free Unsplash photo by stem.T4L (unsplash.com/photos/jS8o8k-rVxI): robotics / STEM class.
    image: "https://images.unsplash.com/photo-1548295484-32f0ae046422?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Children building a robot in a STEM class",
  },
  {
    title: "Art Shows and Showcase Events",
    description:
      "The Foundation sponsors events such as art shows, where children with special needs present their work to the public.",
    // Main photo from The Artist Lab San Diego's own website (the studio that hosts
    // the art shows). Hotlinked from Wix for now; better to save a copy into
    // client/public/images/ so it can't break.
    image:
      "https://static.wixstatic.com/media/f3d476_534f310f56894568aaa8e117e690f68c~mv2.jpg/v1/fill/w_1200,h_675,al_c,q_85/f3d476_534f310f56894568aaa8e117e690f68c~mv2.jpg",
  },
];

const figures = [
  { label: "Students reached", value: "5,000+" },
  { label: "Programs", value: "10+" },
  { label: "Community partners", value: "40+" },
];

const contactDetails = [
  {
    label: "Email",
    value: (
      <a href="mailto:connect@aideafoundation.org" className="hover:text-primary hover:underline">
        connect@aideafoundation.org
      </a>
    ),
  },
  {
    label: "Telephone",
    value: (
      <a href="tel:+18588332993" className="hover:text-primary hover:underline">
        858-833-2993
      </a>
    ),
  },
  {
    label: "Address",
    value: (
      <>
        5965 Village Way, Suite 204
        <br />
        San Diego, CA 92130
      </>
    ),
  },
];

export default function Home() {
  // Arriving from another page via a link such as /#contact: the section
  // didn't exist when the browser looked for it, so scroll once it does.
  useEffect(() => {
    if (window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView();
    }
  }, []);

  return (
    <div className="w-full">
      <section id="home">
        <Hero />
      </section>

      <section id="about" className="scroll-mt-32 sm:scroll-mt-20 bg-paper py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <p className="eyebrow">About</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">The Foundation</h2>
              <span className="rule mt-6" />
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-foreground/80">
              <p>
                Aidea Foundation is a San Diego STEAM nonprofit dedicated to children on the
                autism spectrum, children with ADHD, and children with other special needs.
              </p>
              <p>
                These children have abilities the world too rarely sees. Our purpose is to give
                them hands-on experience in science, technology, engineering, the arts and
                mathematics, and to give the community the chance to see what they create.
              </p>
            </div>
          </div>

          {/* Figures supplied by the Foundation (Daniel, Dec 2026). Update them
              here only with numbers the Foundation can stand behind. */}
          <div className="mt-16 border-y border-foreground/15 py-10">
            <dl className="grid gap-8 sm:grid-cols-3">
              {figures.map((f) => (
                <div key={f.label}>
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="mt-2 font-serif text-4xl font-semibold text-primary">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted-foreground">
              Through programs and events sponsored by the Foundation, including art shows.
            </p>
          </div>

          <div className="mt-24">
            <Mission />
          </div>
        </div>
      </section>

      <section id="programs" className="scroll-mt-32 sm:scroll-mt-20 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Work</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">What we do</h2>
            <span className="rule mt-6" />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We support inclusive STEAM learning for children with special needs in San Diego,
              and create occasions, such as art shows, for their abilities to be recognised.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {programs.map((program) => (
              <ProgramCard key={program.title} {...program} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-32 sm:scroll-mt-20 border-t bg-paper py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 md:grid-cols-[2fr_3fr]">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Correspondence</h2>
              <span className="rule mt-6" />
              <p className="mt-6 leading-relaxed text-muted-foreground">
                Inquiries regarding our programs, partnerships or support of the Foundation may
                be directed to the address below or submitted through this form.
              </p>

              <dl className="mt-10 space-y-6">
                {contactDetails.map((d) => (
                  <div key={d.label} className="border-t border-foreground/15 pt-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                      {d.label}
                    </dt>
                    <dd className="mt-1 text-foreground">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border border-foreground/10 bg-white p-8 md:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
