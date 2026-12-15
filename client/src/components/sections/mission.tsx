// The first three follow the Foundation's own description of its mission;
// the last three are values from the earlier draft that Daniel chose to keep
// (Dec 2026). These are principles, not programs: don't add activities here
// that the Foundation doesn't actually carry out.
const principles = [
  {
    title: "Strengths First",
    description:
      "Every child is good at something. We find out what that is and plan our activities around it.",
  },
  {
    title: "Hands-on STEAM",
    description:
      "Children learn science, technology, engineering, art and math by making things: building, drawing, testing and trying again. Each activity is adjusted to the pace and style of the child doing it.",
  },
  {
    title: "Sharing Their Work",
    description:
      "When children make something they are proud of, people should see it. The Foundation sponsors art shows and other events where kids present their work to the public.",
  },
  {
    title: "Growing in Confidence",
    description:
      "Making things can be calming and builds confidence. We use STEAM activities to help children grow emotionally as well as academically.",
  },
  {
    title: "Art From Around the World",
    description:
      "We teach art skills and traditions from many cultures. Along the way, children pick up techniques and stories from beyond their own backgrounds.",
  },
  {
    title: "Open to Every Child",
    description:
      "Many science and art classes aren't set up with special needs in mind. Ours are, so every child can join in.",
  },
];

export default function Mission() {
  return (
    <div>
      <div className="max-w-2xl">
        <p className="eyebrow">Our Approach</p>
        <h2 className="mt-4 text-3xl font-semibold md:text-4xl">What we believe</h2>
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
