'use client';

export function Footer() {
  return (
    <footer className="py-10 px-6 max-w-7xl mx-auto border-t border-neutral-900">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-700 font-mono">
        <span>© {new Date().getFullYear()} Nabil Bazli</span>
        <div className="flex items-center gap-6">
          <a href="#work" className="hover:text-neutral-400 transition-colors duration-200">Work</a>
          <a href="#about" className="hover:text-neutral-400 transition-colors duration-200">About</a>
          <a href="#contact" className="hover:text-neutral-400 transition-colors duration-200">Contact</a>
        </div>
        <span className="hidden sm:block">Senior Software Engineer</span>
      </div>
    </footer>
  );
}
