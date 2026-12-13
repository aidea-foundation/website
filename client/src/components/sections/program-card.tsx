interface ProgramCardProps {
  title: string;
  description: string;
  image: string;
  /** Describes the photo for screen readers and search engines. Leave out if unsure what it shows. */
  imageAlt?: string;
}

export default function ProgramCard({ title, description, image, imageAlt }: ProgramCardProps) {
  return (
    <article className="border border-foreground/10 bg-white">
      <div
        className="h-56 w-full bg-paper bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
        {...(imageAlt ? { role: "img", "aria-label": imageAlt } : { "aria-hidden": true })}
      />
      <div className="p-8">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <span className="rule mt-4" />
        <p className="mt-4 leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </article>
  );
}
