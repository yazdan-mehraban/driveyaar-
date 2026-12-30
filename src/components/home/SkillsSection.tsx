import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DRIVING_SKILL_CATEGORIES } from "@/lib/driving-skills";

export function SkillsSection({ showSectionIntro = true }: { showSectionIntro?: boolean }) {
  const featured = DRIVING_SKILL_CATEGORIES.filter((s) => s.layout === "feature");
  const standard = DRIVING_SKILL_CATEGORIES.filter((s) => s.layout !== "feature");

  return (
    <section className="section-pad bg-canvas" id="skills" aria-labelledby={showSectionIntro ? "skills-heading" : undefined}>
      <Container>
        {showSectionIntro ? (
          <SectionHeading
            eyebrow="خدمات"
            title="هر مهارتی، یک مسیر اختصاصی"
            description="نمایشگاهی تحریری از تمرین‌هایی که با مربی حرفه‌ای در محل شما قابل رزرو است — بدون قالب تکراری کارت‌های یکسان."
            titleId="skills-heading"
          />
        ) : null}
        <div className={`grid gap-5 lg:grid-cols-12 lg:grid-rows-[auto_auto] ${showSectionIntro ? "mt-12" : "mt-0"}`}>
          {featured.map((skill, index) => (
            <SkillEditorialCard
              key={skill.slug}
              skill={skill}
              className={
                index === 0
                  ? "lg:col-span-7 lg:row-span-2"
                  : index === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-5"
              }
              tall={index === 0}
            />
          ))}
        </div>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {standard.map((skill) => (
            <li key={skill.slug}>
              <SkillCompactCard skill={skill} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function SkillEditorialCard({
  skill,
  className = "",
  tall = false,
}: {
  skill: (typeof DRIVING_SKILL_CATEGORIES)[number];
  className?: string;
  tall?: boolean;
}) {
  return (
    <article
      className={`group relative min-h-[280px] overflow-hidden rounded-2xl border border-borderSubtle ${className} ${tall ? "min-h-[420px] lg:min-h-[520px]" : "min-h-[240px]"}`}
    >
      <Image
        src={skill.imageSrc}
        alt={skill.imageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <h3 className="text-xl font-bold text-ink sm:text-2xl">{skill.titleFa}</h3>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-inkSecondary sm:text-base">{skill.descriptionFa}</p>
        <Link
          href={`/instructors?skill=${skill.slug}`}
          className="link-accent mt-4 inline-flex items-center gap-2 text-sm font-semibold no-underline hover:underline"
        >
          مربیان این مهارت
          <span aria-hidden>←</span>
        </Link>
      </div>
    </article>
  );
}

function SkillCompactCard({ skill }: { skill: (typeof DRIVING_SKILL_CATEGORIES)[number] }) {
  return (
    <Link
      href={`/instructors?skill=${skill.slug}`}
      className="surface-card group flex h-full flex-col overflow-hidden rounded-2xl transition hover:border-borderStrong"
    >
      <div className="relative aspect-[5/3] overflow-hidden">
        <Image
          src={skill.imageSrc}
          alt={skill.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold text-ink">{skill.titleFa}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-inkMuted">{skill.descriptionFa}</p>
      </div>
    </Link>
  );
}