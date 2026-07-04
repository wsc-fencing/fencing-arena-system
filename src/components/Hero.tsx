import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { scrollToSection } from "../lib/scroll";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/arena-render.png"
          alt="Fencing Arena System Modular Infrastructure"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/20" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-primary/30 bg-black/30 backdrop-blur-sm text-primary text-sm font-medium tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
              Premium Modular Infrastructure
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.9]">
              <span className="block text-white">Where Fencing</span>
              <span className="block text-white">Meets</span>
              <span className="block text-primary text-glow">Architecture</span>
            </h1>

            <p className="text-xl sm:text-2xl text-primary font-display font-semibold italic tracking-wide">
              Fencing is not a warehouse sport.
            </p>

            <p className="text-lg sm:text-xl text-foreground/80 font-light leading-relaxed max-w-2xl">
              Fencing Arena System redefines fencing infrastructure with modular,
              glass-enclosed arenas — designed for performance, safety, and
              spectator engagement.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <button
                onClick={() => scrollToSection("#products")}
                className="group relative flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-display font-bold tracking-widest uppercase overflow-hidden hover:box-glow transition-all duration-300 w-full sm:w-auto"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Concepts
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </button>

              <button
                onClick={() => scrollToSection("#concept")}
                className="flex items-center justify-center px-8 py-4 bg-black/40 backdrop-blur-md border border-primary/40 text-primary hover:bg-primary/10 font-display font-bold tracking-widest uppercase transition-all duration-300 w-full sm:w-auto"
              >
                Our Vision
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-20 left-0 right-0 z-10 hidden md:block"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8 text-sm font-display font-medium tracking-widest uppercase text-foreground/80">
            <span>Fully Modular</span>
            <div className="h-4 w-px bg-primary/40" />
            <span>Glass & Steel Construction</span>
            <div className="h-4 w-px bg-primary/40" />
            <span>Club-Ready Turnkey</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs text-primary/70 uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/70 to-transparent" />
      </motion.div>
    </section>
  );
}
