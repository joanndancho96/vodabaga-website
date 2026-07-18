export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "default",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  tone?: "default" | "light";
}) {
  const isCenter = align === "center";
  const headingColor = tone === "light" ? "text-background" : "text-heading";
  const introColor = tone === "light" ? "text-background/75" : "text-muted-foreground";
  return (
    <div className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`mt-4 text-4xl leading-[1.08] sm:text-5xl md:text-6xl ${headingColor}`}>
        {title}
      </h2>
      {intro ? (
        <p className={`mt-6 text-lg leading-relaxed ${introColor}`}>{intro}</p>
      ) : null}
    </div>
  );
}
