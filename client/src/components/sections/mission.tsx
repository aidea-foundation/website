import { cn } from "@/lib/utils";

// The seven areas of the Foundation's official mission statement,
// "Empowering Through STEAM" (supplied by Daniel, Dec 2026), reworded in plain
// language. These describe the mission, not named programs: don't add
// activities here that the Foundation doesn't actually carry out.
const principles = [
  {
    title: "Education Outreach",
    description:
      "We want STEAM learning to reach every neighborhood in our community. Our activities are built to be easy to join and fun to stay with.",
  },
  {
    title: "Inclusive Learning",
    description:
      "Our programs are shaped around kids with autism and ADHD, and kids affected by domestic violence. We adjust the pace, setting and support so each child can learn in the way that works for them.",
  },
  {
    title: "Underrepresented Groups",
    description:
      "Many children never get a real chance to try science, technology or the arts. We make room for kids from underrepresented and marginalized groups to explore these fields and do well in them.",
  },
  {
    title: "Therapeutic STEAM",
    description:
      "Building, drawing and experimenting can calm a child and help them work through hard experiences. We use STEAM activities to support emotional growth alongside learning, and to give kids a creative way to express themselves.",
  },
  {
    title: "Art From Around the World",
    description:
      "Our lessons teach art skills and traditions from many cultures, using both hands-on art and technology. Children learn where these traditions come from and why they are worth keeping alive.",
  },
  {
    title: "Training Our Educators",
    description:
      "Good programs depend on good teachers. We invest in ongoing training for our educators and facilitators so they bring current skills and fresh ideas to every session.",
  },
  {
    title: "Showcasing Creativity",
    description:
      "Students deserve to have their projects seen. The Foundation sponsors art shows and other events where kids present their work and get recognition for the effort behind it.",
  },
];

// The last card stretches across any empty columns left in its row, so an odd
// number of cards doesn't leave a hole in the grid (2 columns at md, 3 at lg).
function lastCardSpan(count: number) {
  return cn(
    count % 2 === 1 && "md:col-span-2",
    count % 3 === 1 && "lg:col-span-3",
    count % 3 === 2 && "lg:col-span-2",
    count % 3 === 0 && "lg:col-span-1",
  );
}

// Rendered on the dark (primary) band in pages/home.tsx, hence the light text.
export default function Mission() {
  return (
    <div>
      <div className="max-w-2xl">
        <p className="eyebrow text-brass-light">Our Mission</p>
        <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Empowering through STEAM</h2>
        <span className="rule mt-6" />
      </div>

      <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {principles.map((p, i) => (
          <li
            key={p.title}
            className={cn(
              "border border-white/10 bg-white/5 p-7 transition-colors hover:bg-white/10",
              i === principles.length - 1 && lastCardSpan(principles.length),
            )}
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
