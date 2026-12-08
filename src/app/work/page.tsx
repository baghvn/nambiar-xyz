export const metadata = {
  title: "Portfolio — Vishnu Nambiar",
  description:
    "Areas of technology Vishnu Nambiar works in: product, platforms, engineering, operations and AI.",
};

const areas = [
  {
    title: "Product and platforms",
    text: "Product direction and platform architecture, with clear choices about what to build, buy or retire.",
  },
  {
    title: "Engineering and operations",
    text: "Engineering leadership, delivery and production operations, with clear ownership and reliability that can be measured.",
  },
  {
    title: "AI and the commercial side",
    text: "Practical use of AI, with controls, costs and data boundaries settled before launch. Vendor, budget and commercial decisions made with the same discipline.",
  },
];

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h1 className="font-serif text-5xl font-light text-[#1c1b19] sm:text-6xl">
        Portfolio
      </h1>
      <p className="mt-8 max-w-2xl font-serif text-xl font-light leading-relaxed text-[#3a3731]">
        The areas of technology I work in, from product to the commercial case.
      </p>

      <div className="mt-20 divide-y divide-[#d9d2c3] border-y border-[#d9d2c3]">
        {areas.map((a, i) => (
          <div
            key={a.title}
            className="grid gap-6 py-12 md:grid-cols-[1fr_2fr] md:gap-16"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-sm text-[#7a6240]">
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
