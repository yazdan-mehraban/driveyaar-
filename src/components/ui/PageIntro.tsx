import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function PageIntro({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-borderSubtle bg-canvasMuted/40 pb-10 pt-12 sm:pb-12 sm:pt-14">
      <Container>
        <p className="eyebrow mb-3" dir="ltr">
          DriveYaar
        </p>
        <h1 className="max-w-3xl text-balance text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-inkSecondary sm:text-lg">{description}</p>
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  );
}