export const metadata = {
  title: "Portfolio — Vishnu Nambiar",
  description:
    "Areas of work by Vishnu Nambiar: technology operations, operating models and AI adoption.",
};

const areas = [
  {
    title: "Technology operations",
    text: "Production platforms with clear ownership and reliability that can be measured.",
  },
  {
    title: "Operating models",
    text: "Organisation, governance and vendor arrangements that put decisions with the people closest to the work.",
  },
  {
    title: "AI adoption",
    text: "Practical use of AI, with controls, costs and data boundaries settled before launch.",
  },
];

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <p className="mb-6 text-[11px] uppercase tracking-[0.32em] text-[#8a7048]">
        Portfolio
      </p>
      <h1 className="font-serif text-5xl font-light text-[#1c1b19] sm:text-6xl">
        Portfolio
      </h1>
      <p className="mt-8 max-w-2xl font-serif text-xl font-light leading-relaxed text-[#3a3731]">
        The areas I work in.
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
        Case studies to follow.
      </p>
    </div>
  );
}
