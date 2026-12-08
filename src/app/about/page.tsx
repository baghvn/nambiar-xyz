export const metadata = {
  title: "About — Vishnu Nambiar",
  description:
    "Vishnu Nambiar is a technology executive interested in reliable systems, effective teams and useful tools.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <div className="grid gap-16 md:grid-cols-[1.2fr_1fr] md:gap-24">
        <div>
          <p className="mb-6 text-[11px] uppercase tracking-[0.32em] text-[#8a7048]">
            About
          </p>
          <h1 className="font-serif text-5xl font-light text-[#1c1b19] sm:text-6xl">
            Vishnu Nambiar
          </h1>
          <div className="mt-12 space-y-6 font-serif text-xl font-light leading-relaxed text-[#3a3731]">
            <p>
              I am a technology executive with more than twenty years in
              fintech, e-commerce and enterprise software. I am interested in
              operations: reliable systems, effective teams and tools that prove
              their worth.
            </p>
          </div>
        </div>

        <dl className="self-start border-t border-[#d9d2c3]">
          {[
            { label: "Based in", value: "Manila" },
            { label: "Focus", value: "Technology operations, platforms, AI" },
          ].map((item) => (
            <div key={item.label} className="border-b border-[#d9d2c3] py-6">
              <dt className="mb-2 text-[11px] uppercase tracking-[0.28em] text-[#8a7048]">
                {item.label}
              </dt>
              <dd className="text-sm text-[#3a3731]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
