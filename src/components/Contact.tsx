import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Loader2 } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

const steps = [
  {
    number: "01",
    label: "Discovery call",
    desc: "15–30 minutes to understand your space and goals",
  },
  {
    number: "02",
    label: "Concept & layout",
    desc: "Pistes, circulation, lounge and retail options for your facility",
  },
  {
    number: "03",
    label: "Budget & timeline",
    desc: "A clear investment range and delivery schedule",
  },
  {
    number: "04",
    label: "Installation planning",
    desc: "Phased rollout coordinated around your operations",
  },
];

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Server error");

      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 6000);
    } catch {
      alert(
        "Something went wrong. Please try again or email us directly at thibault@fencingas.com",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 relative bg-card/50 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-display text-primary tracking-[0.2em] uppercase font-bold mb-4"
            >
              How a Project Starts
            </motion.p>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-display font-bold uppercase tracking-tight text-white"
            >
              From First Call to{" "}
              <span className="text-primary">First Piste</span>
            </motion.h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative p-6 border border-white/8 bg-white/2 hover:border-primary/30 transition-colors duration-300"
              >
                <span className="text-4xl font-black text-primary/15 font-display block mb-3">
                  {step.number}
                </span>
                <h4 className="font-display font-bold text-white uppercase tracking-wide text-base mb-2">
                  {step.label}
                </h4>
                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                  {step.desc}
                </p>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-[1px] bg-primary/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-display text-primary tracking-[0.2em] uppercase font-bold mb-4">
              Next Step
            </h2>

            <h3 className="text-4xl sm:text-5xl font-display font-bold uppercase tracking-tight text-white mb-6">
              Request Your <br />
              <span className="text-secondary">Concept Layout</span>
            </h3>

            <p className="text-lg text-secondary/70 font-light mb-8 max-w-md leading-relaxed">
              If you&apos;re a club owner, operator, or federation partner exploring
              facility upgrades — reach out to receive renderings, technical
              specifications, and a pilot concept tailored to your space.
            </p>

            <div className="space-y-6 text-secondary/80">
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-secondary/50 mb-1">
                  Contact
                </span>
                <span className="text-base text-foreground/60 font-light mb-1">
                  Thibault Ferage
                </span>
                <a
                  href="mailto:thibault@fencingas.com"
                  className="text-xl font-display text-white hover:text-primary transition-colors"
                >
                  thibault@fencingas.com
                </a>
              </div>

              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-secondary/50 mb-1">
                  Website
                </span>
                <a
                  href="https://fencingas.com"
                  className="text-base text-foreground/50 hover:text-primary transition-colors font-light"
                >
                  fencingas.com
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel p-8 sm:p-10 relative overflow-hidden"
          >
            {submitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-card z-20 text-center px-6"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-display font-bold text-white uppercase tracking-wide mb-2">
                  Inquiry Received
                </h4>
                <p className="text-secondary/70">
                  Thank you for your interest. We&apos;ll be in touch shortly with
                  your concept information.
                </p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-display uppercase tracking-widest text-secondary/70 mb-2"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  {...register("name")}
                  className="w-full bg-background/50 border border-white/10 px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all rounded-none"
                  placeholder="John Doe"
                />
                {errors.name && (
                  <span className="text-red-400 text-xs mt-1 block">
                    {errors.name.message}
                  </span>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-display uppercase tracking-widest text-secondary/70 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="w-full bg-background/50 border border-white/10 px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all rounded-none"
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <span className="text-red-400 text-xs mt-1 block">
                    {errors.email.message}
                  </span>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-display uppercase tracking-widest text-secondary/70 mb-2"
                >
                  Tell Us About Your Facility
                </label>
                <textarea
                  id="message"
                  rows={5}
                  {...register("message")}
                  className="w-full bg-background/50 border border-white/10 px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all rounded-none resize-none"
                  placeholder="Describe your space, number of pistes, location, or goals..."
                />
                {errors.message && (
                  <span className="text-red-400 text-xs mt-1 block">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-display font-bold tracking-widest uppercase hover:bg-primary/90 transition-colors disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Request a Concept Layout"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
