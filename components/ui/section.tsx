type Props = {
  id: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
};

// Every content section shares this frame: hairline on top, heading, optional intro.
export function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-24">
      <div className="wrap">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2
            id={`${id}-title`}
            className="type-heading text-[length:clamp(1.75rem,3vw,2.25rem)] lg:col-span-6"
          >
            {title}
          </h2>
          {intro && (
            <p className="max-w-md leading-relaxed text-pretty text-muted lg:col-span-5 lg:col-start-8">
              {intro}
            </p>
          )}
        </div>
        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
