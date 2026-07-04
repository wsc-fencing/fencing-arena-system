import { scrollToSection } from "../lib/scroll";

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-background py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <img
              src="/logo.png"
              alt="Fencing Arena System"
              className="h-14 w-auto object-contain [mix-blend-mode:screen] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
              onClick={scrollTop}
            />
            <p className="text-sm text-secondary/40">
              Modernizing fencing infrastructure for the next generation.
            </p>
          </div>

          <div className="flex items-center gap-8">
            <button
              onClick={() => scrollToSection("#concept")}
              className="text-xs uppercase tracking-widest text-secondary/50 hover:text-white transition-colors"
            >
              Concept
            </button>
            <button
              onClick={() => scrollToSection("#products")}
              className="text-xs uppercase tracking-widest text-secondary/50 hover:text-white transition-colors"
            >
              Products
            </button>
            <button
              onClick={() => scrollToSection("#contact")}
              className="text-xs uppercase tracking-widest text-secondary/50 hover:text-white transition-colors"
            >
              Contact
            </button>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-secondary/40">
          <p>© {new Date().getFullYear()} Fencing Arena System. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-secondary/60 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-secondary/60 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
