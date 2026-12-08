export const metadata = {
  title: "Contact — Vishnu Nambiar",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <div className="grid gap-16 md:grid-cols-[1fr_1fr] md:gap-24">
        <div>
          <p className="mb-6 text-[11px] uppercase tracking-[0.32em] text-[#8a7048]">
            Contact
          </p>
          <h1 className="font-serif text-5xl font-light text-[#1c1b19] sm:text-6xl">
            Get in touch
          </h1>
          <p className="mt-8 font-serif text-xl font-light leading-relaxed text-[#3a3731]">
            For conversations about technology operations, platforms or AI
            adoption.
          </p>

          <div className="mt-16 border-t border-[#d9d2c3] pt-8">
            <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-[#8a7048]">
              LinkedIn
            </p>
            <a
              href="https://ph.linkedin.com/in/vishnunambiar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border-b border-[#1c1b19] pb-2 text-[11px] uppercase tracking-[0.3em] text-[#1c1b19] transition-colors hover:border-[#8a7048] hover:text-[#8a7048]"
            >
              View profile <span aria-hidden>↗</span>
            </a>
          </div>
        </div>

        <div className="relative">
          <p className="mb-6 text-[11px] uppercase tracking-[0.28em] text-[#8a7048]">
            Email form
          </p>
          <p className="font-serif text-3xl font-light text-[#1c1b19]">Coming soon.</p>
          <p className="mt-6 max-w-md font-serif text-lg font-light leading-relaxed text-[#3a3731]">
            For now, LinkedIn is the fastest way to reach me.
          </p>
        </div>
      </div>
    </div>
  );
}
