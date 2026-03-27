export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-white/95 shadow-sm backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <div className="text-2xl font-bold text-brand">Qualoan</div>
        <nav className="hidden gap-6 md:flex text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-brand">Products</a>
          <a href="#about" className="hover:text-brand">How it works</a>
          <a href="#contact" className="hover:text-brand">Contact</a>
        </nav>
        <a
          href="#contact"
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          Get Started
        </a>
      </div>
    </header>
  );
}
