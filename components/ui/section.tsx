type Props = {
  id: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
};

// Every content section shares this frame: large heading, optional intro on the right, content below.
export function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-24 sm:py-32">
      <div className="wrap">
        <div className="reveal flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h2 id={`${id}-title`} className="type-heading text-[length:clamp(2.25rem,4.4vw,3.5rem)]">
            {title}
          </h2>
          {intro && <p className="max-w-md leading-relaxed text-pretty text-muted">{intro}</p>}
        </div>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
