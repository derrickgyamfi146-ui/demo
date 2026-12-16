type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  id?: string;
  align?: "center" | "left";
};

export function SectionHeading({ eyebrow, title, id, align = "center" }: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      <p className="text-xs tracking-[0.3em] text-primary uppercase">{eyebrow}</p>
      <h2 id={id} className="font-serif text-4xl font-medium text-balance text-foreground md:text-5xl">
        {title}
      </h2>
      <span className="h-px w-12 bg-primary" aria-hidden="true" />
    </div>
  );
}
