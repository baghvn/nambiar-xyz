export const metadata = {
  title: "About — Vishnu Nambiar",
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
              I work across technology operations, platforms and AI adoption.
              My interest is in the unglamorous part: making systems reliable,
              teams effective and new tools genuinely useful.
            </p>
            <p>
              I write about the same things, mostly for people who run
              technology rather than sell it.
            </p>
          </div>
        </div>

        <dl className="self-start border-t border-[#d9d2c3]">
          {[
            { label: "Based in", value: "Manila, with ties to Kuala Lumpur" },
            { label: "Focus", value: "Technology operations, platforms, AI" },
            { label: "Writing", value: "Essays on operations and AI, in preparation" },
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
