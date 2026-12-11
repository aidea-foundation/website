// Written from the Foundation's own description of its mission (Daniel,
// Dec 2026). These are principles, not programs: don't add activities here
// that the Foundation doesn't actually carry out.
const principles = [
  {
    title: "Ability First",
    description:
      "We start from what each child can do, not from a diagnosis or a label.",
  },
  {
    title: "Sharing Their Work",
    description:
      "Children deserve an audience. We create occasions for their work to be seen and recognised by the wider community.",
  },
  {
    title: "Inclusive Arts and STEAM",
    description:
      "Art, science and technology should be open to children on the autism spectrum and with other special needs.",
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

      <ol className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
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
