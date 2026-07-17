export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative px-6 md:px-16 py-10 border-t hairline">
      <div className="max-w-editorial mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-xs text-charcoal/50 tracking-wide">
          © {year} Shariq Mushtaq Bhat
        </p>
        <p className="eyebrow text-charcoal/40">
          Commercial Professional — Transitioning into Luxury Hospitality
        </p>
      </div>
    </footer>
  );
}
