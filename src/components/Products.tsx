import { motion } from "framer-motion";
import { Building2, Grid3x3, Lightbulb, Warehouse } from "lucide-react";

const products = [
  {
    icon: Grid3x3,
    title: "Modular Piste Systems",
    description:
      "Eight parallel pistes at 16-meter competition length, optimized for clean installation and integrated cable management. The foundation of a facility built for performance — not improvisation.",
  },
  {
    icon: Lightbulb,
    title: "Integrated Scoring Environment",
    description:
      "Floor-based lighting indicators paired with traditional scoring machines. A touch illuminates instantly — dramatically improving readability for athletes, coaches, and spectators alike.",
  },
  {
    icon: Building2,
    title: "Glass Arena Structure",
    description:
      "Covered structure and glass-enclosed architecture that lets clubs deploy compact, premium, and highly visible spaces anywhere. A facility designed to be seen — from the street, from across the room.",
  },
  {
    icon: Warehouse,
    title: "Turnkey Facility Design",
    description:
      "Complete, ready-to-use fencing arenas featuring multiple pistes, dedicated spectator areas, and club spaces including lounge, bar, and retail. A repeatable model that supports growth from day one.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 },
  },
};

export function Products() {
  return (
    <section id="products" className="py-24 sm:py-32 relative leather-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto mb-16 sm:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-display text-primary tracking-[0.2em] uppercase font-bold mb-4 text-center"
          >
            What We Build
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-display font-bold uppercase tracking-tight text-white text-center leading-tight"
          >
            The Infrastructure{" "}
            <span className="text-primary">Fencing Deserves</span>
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto text-center mb-16 sm:mb-24">
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl sm:text-2xl font-display font-light italic text-[#C9A96E] leading-relaxed"
          >
            &ldquo;A purpose-built environment that makes fencing feel like a modern
            sport. A destination. A standard.&rdquo;
          </motion.blockquote>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-[1px] w-32 bg-[#C9A96E]/40 mx-auto mt-10"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-6 sm:gap-8"
        >
          {products.map((product) => (
            <motion.div
              key={product.title}
              variants={itemVariants}
              className="group leather-card border border-[#C9A96E]/20 overflow-hidden hover:border-[#C9A96E]/60 transition-colors duration-500 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#C9A96E]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 p-8 sm:p-10 h-full flex flex-col">
                <div className="w-14 h-14 bg-background border border-white/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:bg-[#C9A96E] group-hover:text-black group-hover:border-[#C9A96E] transition-all duration-500">
                  <product.icon className="w-6 h-6" strokeWidth={1.5} />
                </div>

                <h4 className="text-2xl font-display font-bold uppercase tracking-wide text-white mb-4">
                  {product.title}
                </h4>

                <p className="text-foreground/80 leading-relaxed font-light flex-grow">
                  {product.description}
                </p>

                <div className="mt-8 pt-6 border-t border-[#C9A96E]/20 flex items-center text-[#C9A96E] text-sm font-display uppercase tracking-widest font-bold opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  Concept In Development
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
