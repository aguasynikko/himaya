import { formatRate, type Rate } from "@/content/himaya";

/** A price: the amount, then a small line with its unit. */
export function Price({
  rate,
  note,
  align = "end",
  tone = "rattan",
  size = "md",
}: {
  rate: Rate;
  note?: string;
  align?: "start" | "end";
  tone?: "rattan" | "navy";
  size?: "md" | "lg";
}) {
  // Each part stays whole; on narrow screens the line breaks between parts, never past the edge.
  const parts = [rate.unit, note].filter(Boolean) as string[];
  return (
    <span className={`inline-flex max-w-full flex-col ${align === "end" ? "items-end text-right" : "items-start text-left"}`}>
      <span className={`tabular font-semibold ${size === "lg" ? "text-[22px]" : "text-[18px]"} leading-tight`}>
        {formatRate(rate)}
      </span>
      {parts.length ? (
      <span
        className={`mt-0.5 max-w-full text-[12px] leading-snug tracking-[0.02em] ${
          tone === "navy" ? "text-on-navy-soft" : "text-accent-brown"
        }`}
      >
        {parts.map((part, i) => (
          <span key={part}>
            {i > 0 ? " · " : null}
            <span className="whitespace-nowrap">{part}</span>
          </span>
        ))}
      </span>
      ) : null}
    </span>
  );
}
