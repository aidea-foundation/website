const principles = [
  {
    title: "Inclusive Education",
    description:
      "STEAM instruction adapted for children with diverse learning needs, including autism and ADHD.",
  },
  {
    title: "Therapeutic Learning",
    description:
      "The use of STEAM activities to support learners' emotional and intellectual development.",
  },
  {
    title: "Cultural Heritage",
    description:
      "The study and preservation of cultural traditions through the arts and technology.",
  },
  {
    title: "Equitable Access",
    description:
      "Reducing the barriers that keep under-represented groups from participating in STEAM fields.",
  },
  {
    title: "Creative Expression",
    description:
      "Opportunities for students to present the projects and work they have produced.",
  },
  {
    title: "Educator Development",
    description:
      "Support for the professional growth of the educators who teach these subjects.",
  },
];

export default function Mission() {
  return (
    <div>
      <div className="max-w-2xl">
        <p className="eyebrow">Our Principles</p>
        <h2 className="mt-4 text-3xl font-semibold md:text-4xl">What guides our work</h2>
        <span className="rule mt-6" />
      </div>

      <ol className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {principles.map((p, i) => (
          <li key={p.title} className="border-t border-foreground/15 pt-6">
            <span className="font-serif text-sm text-brass">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{p.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
