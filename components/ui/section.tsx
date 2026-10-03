import { Reveal } from "./reveal";

type Props = {
  id: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

// Every content section shares this frame: hairline on top, big display title, optional intro.
export function Section({ id, title, intro, children, className = "" }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`border-t border-line py-24 sm:py-32 ${className}`}
    >
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id={`${id}-title`}
            className="type-display text-[length:clamp(2.1rem,5.4vw,4.25rem)] text-balance lg:col-span-7"
          >
            {title}
          </h2>
          {intro && (
            <p className="max-w-md text-lg leading-relaxed text-pretty text-muted lg:col-span-5">
              {intro}
            </p>
          )}
        </Reveal>
        <div className="mt-14 sm:mt-20">{children}</div>
      </div>
    </section>
  );
}
