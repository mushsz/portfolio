import { highlights } from "@/content/stack";

export function TechStrip() {
  return (
    <section aria-label="Core technologies" className="border-t border-line">
      <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:py-12 md:grid-cols-4">
        {highlights.map(({ category, items }) => (
          <div key={category}>
            <dt className="type-label text-subtle">{category}</dt>
            <dd className="mt-3 flex flex-col gap-1 text-[15px] text-fg md:flex-row md:flex-wrap md:gap-x-2">
              {items.map((item, index) => (
                <span key={item} className="inline-flex gap-2">
                  {index > 0 && (
                    <span aria-hidden="true" className="hidden text-line-strong md:inline">
                      /
                    </span>
                  )}
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
