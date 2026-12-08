export const metadata = {
  title: "Contact — Vishnu Nambiar",
  description: "Get in touch with Vishnu Nambiar via LinkedIn.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <div className="max-w-2xl">
        <p className="mb-6 text-[11px] uppercase tracking-[0.32em] text-[#8a7048]">
          Contact
        </p>
        <h1 className="font-serif text-5xl font-light text-[#1c1b19] sm:text-6xl">
          Contact
        </h1>
        <p className="mt-8 font-serif text-xl font-light leading-relaxed text-[#3a3731]">
          For conversations about technology operations, platforms or AI
          adoption, please write via LinkedIn.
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
    </div>
  );
}
