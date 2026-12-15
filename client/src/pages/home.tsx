import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Link } from "wouter";
import Reveal from "@/components/layout/reveal";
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
    // From the Foundation's mission statement (Daniel, Dec 12 2026).
    details:
      "Inclusive learning is at the centre of it: activities are hands-on and paced for children with autism, with ADHD, and for children affected by domestic violence. Therapeutic STEAM work supports their emotional growth as well as their skills, and the Foundation also supports the educators who teach them.",
  },
  {
    title: "Art Shows and Showcase Events",
    description:
      "The Foundation sponsors events such as art shows, where children with special needs present their work to the public. We are glad to collaborate with The Artist Lab San Diego, a children's art studio that is a valued part of our community.",
    // Art wall at an art show, photo supplied by the Foundation (Dec 2026).
    // Cropped to 2:1 and lightly enhanced for the card.
    image: "/images/art-show.jpg",
    imageAlt: "A visitor looking at student artwork hung on a gallery wall at an art show",
    details:
      "Showcasing student work is part of the Foundation's mission. A child's drawing on a gallery wall tells families, teachers and neighbours more about what that child can do than any label, and it gives the child an audience of their own.",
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
    <MotionConfig reducedMotion="user">
      <div className="w-full">
        <section id="home">
          <Hero />
        </section>

        {/* About: the Foundation on the left, its figures as tiles on the right. */}
        <section id="about" className="scroll-mt-24 bg-paper py-20 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[3fr_2fr] md:gap-16">
            <Reveal>
              <p className="eyebrow">About</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">The Foundation</h2>
              <span className="rule mt-6" />
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/80">
                <p>
                  Our mission is empowering children through STEAM. We want hands-on science,
                  technology, engineering, art and math to reach every part of our community, and
                  to be something every child can enjoy.
                </p>
                <p>
                  We put particular care into children who are often left out: kids with autism or
                  ADHD, kids affected by domestic violence, and children from underrepresented and
                  marginalized groups. For many of them, making things is also a way to heal and to
                  express themselves.
                </p>
                <p>
                  We also invest in the educators and facilitators who lead our activities, and we
                  make sure students' work gets seen, through art shows and other events where they
                  present what they have made.
                </p>
              </div>
            </Reveal>

            {/* Figures supplied by the Foundation (Daniel, Dec 2026). Update them
                here only with numbers the Foundation can stand behind. */}
            <Reveal delay={0.15} className="self-center">
              <dl className="grid grid-cols-2 gap-4">
                {figures.map((f, i) => (
                  <div
                    key={f.label}
                    className={
                      i === 0
                        ? "col-span-2 bg-primary p-8 text-primary-foreground"
                        : "border border-foreground/10 bg-white p-6"
                    }
                  >
                    <dt
                      className={
                        i === 0
                          ? "text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70"
                          : "eyebrow"
                      }
                    >
                      {f.label}
                    </dt>
                    <dd
                      className={`mt-2 font-serif font-semibold ${
                        i === 0 ? "text-5xl md:text-6xl" : "text-4xl text-primary"
                      }`}
                    >
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-muted-foreground">
              Counted across the programs and community events the Foundation has sponsored.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Principles on a dark band, to break up the light sections. */}
        <section className="bg-primary py-20 text-primary-foreground md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <Mission />
            </Reveal>
          </div>
        </section>

        {/* Our Work: each area gets a photo beside its text, alternating sides. */}
        <section id="programs" className="scroll-mt-24 py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Our Work</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">What we do</h2>
              <span className="rule mt-6" />
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                We support STEAM learning across San Diego, with a focus on children who are often
              left out, and sponsor events such as art shows where students show their work.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Both come from the same idea: children learn best by doing, and what they make
                deserves to be seen.
              </p>
            </Reveal>
            <div className="mt-14 space-y-16 md:space-y-20">
              {programs.map((program, i) => (
                <Reveal key={program.title}>
                  <ProgramCard {...program} reverse={i % 2 === 1} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Donation call to action, between the work and the contact form. */}
        <section className="border-y border-brass/30 bg-paper">
          <Reveal className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold md:text-3xl">Support the Foundation</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Your gift helps bring STEAM learning to children with special needs and gives them
                a stage to show what they can do. Donations are tax-deductible to the extent
                allowed by law.
              </p>
            </div>
            <Link
              href="/donate"
              className="inline-flex h-12 shrink-0 items-center bg-brass px-8 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-primary"
            >
              Make a donation
            </Link>
          </Reveal>
        </section>

        <section id="contact" className="scroll-mt-24 py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
              <Reveal>
                <p className="eyebrow">Contact</p>
                <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Correspondence</h2>
                <span className="rule mt-6" />
                <p className="mt-6 leading-relaxed text-muted-foreground">
                  Inquiries regarding our programs, partnerships or support of the Foundation may
                  be directed to the address below or submitted through this form.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Families, educators and community organisations interested in working with
                  the Foundation are all welcome to write.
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
              </Reveal>

              <Reveal delay={0.15} className="border border-foreground/10 bg-paper p-8 shadow-sm md:p-10">
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
