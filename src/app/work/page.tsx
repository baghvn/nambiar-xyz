export const metadata = {
  title: "Portfolio — Vishnu Nambiar",
  description: "Areas of work and selected engagements by Vishnu Nambiar.",
};

const areas = [
  {
    title: "Technology operations",
    text: "Running production platforms with clear ownership, measurable reliability and teams that can keep up with change.",
  },
  {
    title: "Operating models",
    text: "Structuring organisations, governance and vendor relationships so technology decisions are made close to the work.",
  },
  {
    title: "AI adoption",
    text: "Turning AI from demonstrations into dependable tools, with the controls, costs and data boundaries worked out up front.",
  },
];

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <p className="mb-6 text-[11px] uppercase tracking-[0.32em] text-[#8a7048]">
        Portfolio
      </p>
      <h1 className="font-serif text-5xl font-light text-[#1c1b19] sm:text-6xl">
        Work
      </h1>
      <p className="mt-8 max-w-2xl font-serif text-xl font-light leading-relaxed text-[#3a3731]">
        Three areas I spend most of my time on.
      </p>

      <div className="mt-20 divide-y divide-[#d9d2c3] border-y border-[#d9d2c3]">
        {areas.map((a, i) => (
          <div
            key={a.title}
            className="grid gap-6 py-12 md:grid-cols-[1fr_2fr] md:gap-16"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-sm text-[#8a7048]">
                0{i + 1}
              </span>
              <h2 className="font-serif text-2xl font-light text-[#1c1b19]">
                {a.title}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#6f6a60] sm:text-base">
              {a.text}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-16 max-w-2xl text-sm leading-relaxed text-[#6f6a60]">
        Selected engagements will be added here once each one has been reviewed
        for what can be shared publicly.
      </p>
    </div>
  );
}
