import Hero from "@/components/sections/hero";
import Mission from "@/components/sections/mission";
import ProgramCard from "@/components/sections/program-card";
import ContactForm from "@/components/sections/contact-form";

const programs = [
  {
    title: "STEAM for All",
    description:
      "STEAM instruction designed to be accessible to learners of all abilities and backgrounds.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754",
  },
  {
    title: "Therapeutic Arts & Technology",
    description:
      "STEAM education combined with therapeutic approaches that support emotional and creative development.",
    image: "https://images.unsplash.com/photo-1570616969692-54d6ba3d0397",
  },
  {
    title: "Cultural STEAM Lab",
    description:
      "The study of cultures from around the world through STEAM projects and technology.",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18",
  },
  {
    title: "Special Needs STEAM",
    description:
      "Programs tailored to children with autism, ADHD and other diverse learning needs.",
    image: "https://images.unsplash.com/photo-1610500796385-3ffc1ae2f046",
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
  return (
    <div className="w-full">
      <section id="home">
        <Hero />
      </section>

      <section id="about" className="scroll-mt-20 bg-paper py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <p className="eyebrow">About</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">The Foundation</h2>
              <span className="rule mt-6" />
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-foreground/80">
              <p>
                Aidea Foundation is a nonprofit organization dedicated to making education in
                science, technology, engineering, the arts and mathematics accessible to all
                learners.
              </p>
              <p>
                Our work gives particular attention to children with diverse learning needs, and
                to the preservation of cultural heritage through the arts and technology.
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

      <section id="programs" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Programs</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Areas of work</h2>
            <span className="rule mt-6" />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Our programs are designed to support learners of differing needs and backgrounds
              throughout their education.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {programs.map((program) => (
              <ProgramCard key={program.title} {...program} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 border-t bg-paper py-24">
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
