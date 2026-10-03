export function Tags({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line px-2 py-1 font-mono text-[11px] leading-none text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
