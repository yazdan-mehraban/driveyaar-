export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  titleId,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  titleId?: string;
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-right";

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <h2
        id={titleId}
        className="text-balance text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-[2rem] leading-snug"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-inkSecondary sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}