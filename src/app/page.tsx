import Link from "next/link";

const pillars = [
  {
    title: "Product and platforms",
    text: "What to build, how it is architected, and how it serves customers and the business.",
  },
  {
    title: "Engineering and operations",
    text: "Teams, ownership and delivery that keep systems reliable and decisions close to the work.",
  },
  {
    title: "AI and the commercial case",
    text: "Where AI earns its place, and how technology spend is governed, justified and measured.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-6 pb-24 pt-24 sm:pt-36 lg:pt-44">
        <p className="mb-8 text-[11px] uppercase tracking-[0.32em] text-[#7a6240]">
          Technology executive
        </p>
        <h1 className="font-serif text-5xl font-light leading-[1.05] text-[#1c1b19] sm:text-7xl">
          Vishnu Nambiar
        </h1>
        <p className="mt-10 max-w-2xl font-serif text-2xl font-light leading-relaxed text-[#3a3731] sm:text-3xl">
          Technology leader across fintech, e-commerce and enterprise software.
          I write about technology: what we build, how we run it and what it
          earns.
        </p>
      </section>

      <div className="mx-auto max-w-5xl px-6">
        <hr className="border-[#d9d2c3]" />
      </div>

      <section className="mx-auto grid max-w-5xl gap-14 px-6 py-24 md:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title}>
            <h2 className="mb-4 font-serif text-2xl font-light text-[#1c1b19]">
              {p.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#6f6a60]">{p.text}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-28">
        <Link
          href="/contact"
          className="inline-flex items-center gap-4 border-b border-[#1c1b19] pb-2 text-[11px] uppercase tracking-[0.3em] text-[#1c1b19] transition-colors hover:border-[#7a6240] hover:text-[#7a6240]"
        >
          Contact <span aria-hidden>→</span>
        </Link>
      </section>
    </div>
  );
}
