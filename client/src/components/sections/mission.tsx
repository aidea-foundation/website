// The first three follow the Foundation's own description of its mission;
// the last three are values from the earlier draft that Daniel chose to keep
// (Dec 2026). These are principles, not programs: don't add activities here
// that the Foundation doesn't actually carry out.
const principles = [
  {
    title: "Ability First",
    description:
      "We start from what each child can do, not from a diagnosis or a label.",
  },
  {
    title: "Hands-on STEAM",
    description:
      "Science, technology, engineering, the arts and mathematics, taught by doing and adapted to the way each child learns.",
  },
  {
    title: "Sharing Their Work",
    description:
      "Children deserve an audience. We create occasions for their work to be seen and recognised by the wider community.",
  },
  {
    title: "Therapeutic Learning",
    description:
      "STEAM activities that support children's emotional and intellectual growth, not only their skills.",
  },
  {
    title: "Global Cultures",
    description:
      "Celebrating cultures and traditions from around the world through the arts and technology.",
  },
  {
    title: "Equal Access",
    description:
      "Breaking down the barriers that keep children with special needs out of science, technology and the arts.",
  },
];

// Rendered on the dark (primary) band in pages/home.tsx, hence the light text.
export default function Mission() {
  return (
    <div>
      <div className="max-w-2xl">
        <p className="eyebrow text-brass-light">Our Principles</p>
        <h2 className="mt-4 text-3xl font-semibold md:text-4xl">What guides our work</h2>
        <span className="rule mt-6" />
      </div>

      <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {principles.map((p, i) => (
          <li
            key={p.title}
            className="border border-white/10 bg-white/5 p-7 transition-colors hover:bg-white/10"
          >
            <span className="font-serif text-sm text-brass-light">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-primary-foreground/75">{p.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
