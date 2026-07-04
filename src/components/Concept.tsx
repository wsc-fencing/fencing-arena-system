import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Box,
  Cable,
  DollarSign,
  Frame,
  Users,
} from "lucide-react";
import { scrollToSection } from "../lib/scroll";

const problems = [
  "Athlete experience and performance suffer",
  "Spectator appeal and event potential are limited",
  "Sponsorship and premium revenue remain out of reach",
  "Club differentiation and growth stall",
];

const visionCards = [
  {
    icon: Box,
    title: "Modular Structure",
    desc: "Each component is designed to be assembled, expanded, or relocated. Start with a single 2-piste arena today — scale to a full multi-piste club tomorrow.",
  },
  {
    icon: Frame,
    title: "Glass & Steel Frame",
    desc: "Transparent walls and clean steel profiles create an open, premium environment that showcases the sport from every angle. Built to be seen.",
  },
  {
    icon: Cable,
    title: "Seamless Integration",
    desc: "Integrated cable management, floor lighting systems, and scoring equipment built into the architecture from day one — no retrofitting, no compromise.",
  },
];

const benefits = [
  {
    icon: Users,
    number: "01",
    title: "More Members, Better Retention",
    desc: "A premium environment increases trial-to-member conversion and keeps athletes engaged. Your facility becomes the reason people choose you — and stay.",
  },
  {
    icon: DollarSign,
    number: "02",
    title: "New Revenue Streams",
    desc: "Hosting events and clinics. Sponsorship and naming rights. Retail and food & beverage. Premium memberships and VIP experiences. Infrastructure that pays for itself.",
  },
  {
    icon: Award,
    number: "03",
    title: "A Stronger Brand",
    desc: "Your club becomes a flagship facility — built to be seen. A clear, modern concept that elevates club standards and supports growth and visibility in your region.",
  },
];

const phases = [
  "Core pistes + integrated scoring system",
  "Glass enclosure + spectator experience",
  "Lounge, retail + sponsorship activation",
  "Full turnkey facility delivered in weeks",
];

export function Concept() {
  return (
    <section id="concept" className="py-24 sm:py-32 relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto mb-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-display text-primary tracking-[0.2em] uppercase font-bold mb-4"
          >
            The Problem
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-display font-bold uppercase tracking-tight text-white mb-8 leading-tight"
          >
            Most Clubs Operate in{" "}
            <span className="text-primary">Improvised Spaces</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-foreground/70 font-light leading-relaxed mb-10 max-w-2xl"
          >
            Hidden, noisy, and visually disconnected from the sport&apos;s intensity
            — improvised facilities are holding clubs back.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {problems.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 text-foreground/60 font-light"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-[1px] w-full bg-white/5 mb-24"
        />

        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-display text-primary tracking-[0.2em] uppercase font-bold mb-4"
          >
            The Vision
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-display font-bold uppercase tracking-tight text-white mb-6"
          >
            A Purpose-Built Environment —{" "}
            <span className="text-primary">A Standard</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-foreground/70 font-light leading-relaxed"
          >
            A modular, transparent, enclosed fencing arena that makes fencing feel
            like a modern sport. A destination. A standard.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {visionCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="p-8 leather-card border border-[#C9A96E]/20 hover:border-[#C9A96E]/50 transition-colors duration-300"
            >
              <div className="w-14 h-14 bg-accent/30 border border-primary/20 flex items-center justify-center text-primary mb-6">
                <card.icon className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <h4 className="font-display font-bold text-white uppercase tracking-wide text-xl mb-3">
                {card.title}
              </h4>
              <p className="text-muted-foreground leading-relaxed font-light">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-display text-primary tracking-[0.2em] uppercase font-bold mb-4"
            >
              Why It Works
            </motion.p>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-display font-bold uppercase tracking-tight text-white"
            >
              Built for <span className="text-primary">Club Owners</span>
            </motion.h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="relative p-8 border border-white/8 bg-white/2 hover:border-primary/30 transition-colors duration-300 group"
              >
                <span className="absolute top-6 right-8 text-5xl font-black text-primary/10 font-display group-hover:text-primary/20 transition-colors duration-300">
                  {item.number}
                </span>
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6">
                  <item.icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <h4 className="font-display font-bold text-white uppercase tracking-wide text-lg mb-3">
                  {item.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div className="relative group perspective-1000">
            <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 border border-primary/30" />
            <img
              src="/arena-render.png"
              alt="Modular Fencing Facility"
              className="relative z-10 w-full h-auto object-cover border border-white/10 shadow-2xl transition-transform duration-700 hover:rotate-0 -rotate-2"
            />
          </div>

          <div className="space-y-8">
            <h3 className="text-3xl sm:text-4xl font-display font-bold uppercase tracking-tight text-white leading-tight">
              Built to Scale —
              <br />
              <span className="text-primary">Phase by Phase</span>
            </h3>

            <p className="text-foreground/70 font-light leading-relaxed">
              Modular design supports phased rollouts so you can grow your facility
              at your own pace, without disruption to your current operations.
            </p>

            <ul className="space-y-4">
              {phases.map((phase) => (
                <li
                  key={phase}
                  className="flex items-start gap-3 text-lg text-foreground/80 font-light"
                >
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  {phase}
                </li>
              ))}
            </ul>

            <button
              onClick={() => scrollToSection("#contact")}
              className="mt-8 inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-display font-bold tracking-widest uppercase hover:bg-primary/90 transition-colors"
            >
              Request a Concept Layout
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
