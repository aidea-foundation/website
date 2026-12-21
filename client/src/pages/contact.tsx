import PageHeader from "@/components/layout/page-header";
import Reveal from "@/components/layout/reveal";
import ContactForm from "@/components/sections/contact-form";
import { contactDetails } from "@/content/site";
import { usePageMeta } from "@/lib/use-page-meta";

export default function Contact() {
  usePageMeta({
    title: "Contact | Aidea Foundation",
    description:
      "Contact Aidea Foundation, a San Diego 501(c)(3) public charity. Email connect@aideafoundation.org or call 858-833-2993.",
    path: "/contact",
  });

  return (
    <>
      <PageHeader eyebrow="Contact" title="We'd like to hear from you">
        Questions about our programs, partnerships or supporting the Foundation can be sent
        through the form or to the details below. Families, educators and community
        organisations are all welcome to write.
      </PageHeader>

      <section className="py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[2fr_3fr] md:gap-16">
          <Reveal>
            <dl className="space-y-6">
              {contactDetails.map((d) => (
                <div key={d.label} className="border-t border-foreground/15 pt-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    {d.label}
                  </dt>
                  <dd className="mt-1 text-lg text-foreground">{d.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.15} className="border border-foreground/10 bg-paper p-8 shadow-sm md:p-10">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
