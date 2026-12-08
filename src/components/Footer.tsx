export default function Footer() {
  return (
    <footer className="mt-32 border-t border-[#d9d2c3] py-10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#7a6240]">
          © {new Date().getFullYear()} Vishnu Nambiar
        </span>
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#7a6240]">
          Technology · Product · Operations · AI
        </span>
      </div>
    </footer>
  );
}
