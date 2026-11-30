import Link from "next/link";

const writing = [
  {
    title: "Essays on technology, operations and AI",
    note: "First essays in preparation.",
  },
];

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20 sm:py-28 lg:py-40">
      {/* Identity */}
      <section className="max-w-2xl">
        <p className="text-xs tracking-[0.25em] uppercase text-[#888] mb-6">
          Technology · Operations · AI
        </p>
        <h1 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-5xl lg:text-6xl font-light leading-tight text-[#111] mb-8">
          Building technology that works at scale, and writing about what we
          learn along the way.
        </h1>
        <p className="text-sm sm:text-base text-[#555] leading-relaxed max-w-xl">
          Notes on platforms, operating models and the practical side of AI
          adoption.
        </p>
      </section>

      <hr className="my-16 border-[#e5e5e5]" />

      {/* Writing */}
      <section>
        <h2 className="text-xs tracking-[0.25em] uppercase text-[#111] mb-8">
          Writing
        </h2>
        <ul className="space-y-6">
          {writing.map((item) => (
            <li key={item.title} className="border-b border-[#e5e5e5] pb-6">
              <p className="text-lg sm:text-xl text-[#111] mb-2">{item.title}</p>
              <p className="text-sm text-[#888]">{item.note}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Photography placeholder */}
      <section className="mt-20">
        <h2 className="text-xs tracking-[0.25em] uppercase text-[#111] mb-4">
          Photography
        </h2>
        <p className="text-sm text-[#888]">Coming soon.</p>
      </section>

      {/* Contact */}
      <section className="mt-20">
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 text-xs tracking-widest uppercase text-[#111] border-b border-[#111] pb-1 hover:text-[#888] hover:border-[#888] transition-colors"
        >
          Get in touch
          <span>→</span>
        </Link>
      </section>
    </div>
  );
}
