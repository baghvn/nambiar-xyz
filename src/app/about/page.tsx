export const metadata = {
  title: "About — Vishnu Nambiar",
  description:
    "Vishnu Nambiar is a technology leader with more than twenty years across fintech, e-commerce and enterprise software.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <div className="grid gap-16 md:grid-cols-[1.2fr_1fr] md:gap-24">
        <div>
          <h1 className="font-serif text-5xl font-light text-[#1c1b19] sm:text-6xl">
            Vishnu Nambiar
          </h1>
          <div className="mt-12 space-y-6 font-serif text-xl font-light leading-relaxed text-[#3a3731]">
            <p>
              I am a technology leader with more than twenty years across
              fintech, e-commerce and enterprise software. My interest is the
              whole discipline: what is built, how it is run, the people who do
              the work, and whether it earns its place. I try to keep the
              thinking plain and the standards high.
            </p>
          </div>
        </div>

        <dl className="self-start border-t border-[#d9d2c3]">
          {[
            { label: "Focus", value: "Product, platforms, engineering, operations, AI" },
          ].map((item) => (
            <div key={item.label} className="border-b border-[#d9d2c3] py-6">
              <dt className="mb-2 text-[11px] uppercase tracking-[0.28em] text-[#7a6240]">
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
