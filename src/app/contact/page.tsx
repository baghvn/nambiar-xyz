export const metadata = {
  title: "Contact — Vishnu Nambiar",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <div className="max-w-xl">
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
            Email
          </p>
          <a
            href="mailto:vishnu@nambiar.xyz"
            className="font-serif text-2xl text-[#1c1b19] transition-colors hover:text-[#8a7048]"
          >
            vishnu@nambiar.xyz
          </a>
        </div>
      </div>
    </div>
  );
}
