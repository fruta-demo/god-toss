import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  className?: string;
  alt?: boolean;
  children: React.ReactNode;
}

export function Section({ id, className, alt, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto w-full max-w-6xl px-6 py-20",
        alt && "toss-section-alt",
        className,
      )}
    >
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  subtitle,
  center = true,
}: {
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("mb-12", center && "text-center")}>
      <h2 className="toss-heading-lg sm:text-[26px] sm:leading-9">{title}</h2>
      {subtitle ? <p className="toss-body-lg mt-3">{subtitle}</p> : null}
    </div>
  );
}
