"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { LogoMark } from "@/components/logo"
import {
  Code2,
  Rocket,
  Layers,
  CheckCircle2,
  Star,
  Clock,
  MessageSquare,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react"

const services = [
  {
    code: "ITEM 01",
    icon: Code2,
    title: "Code Reviews & Performance Fixes",
    description:
      "A deep read of your codebase — bottlenecks, security gaps, and the fixes worth doing first, ranked by impact.",
  },
  {
    code: "ITEM 02",
    icon: Rocket,
    title: "MVP & Feature Development",
    description:
      "Production-ready features and MVPs on React, Next.js, and Node. Clean architecture from the first commit.",
  },
  {
    code: "ITEM 03",
    icon: Layers,
    title: "Architecture & Scaling Advice",
    description:
      "Straight guidance on system design and scaling decisions, before they turn into expensive rewrites.",
  },
]

const route = [
  {
    status: "DISPATCH",
    title: "Reach out",
    description: "Send your project details, timeline, and goal. You'll hear back within 24 hours.",
  },
  {
    status: "IN TRANSIT",
    title: "Quick call or review",
    description: "A short call to align on scope, or a first pass on your codebase with initial feedback.",
  },
  {
    status: "DELIVERED",
    title: "Clean, production-ready code",
    description: "Well-structured, documented code that follows best practice and is ready to deploy.",
  },
]

const traits = [
  { icon: Star, title: "Senior-level experience", description: "Years building production systems at scale" },
  { icon: Rocket, title: "Startup-focused", description: "I know the urgency and constraints of early-stage work" },
  { icon: Clock, title: "Fast turnaround", description: "Quick delivery without cutting on quality" },
  { icon: MessageSquare, title: "Clear communication", description: "Regular updates, transparent process, no surprises" },
]

const rates = [
  {
    name: "Starter",
    price: "€99",
    description: "Quick fixes and small improvements",
    features: ["Code review (up to 500 lines)", "Written feedback report", "Priority fixes list", "Email support"],
    recommended: false,
  },
  {
    name: "Builder",
    price: "€499",
    description: "Feature development and MVPs",
    features: ["Full feature development", "Code review & refactoring", "Architecture consultation", "1 week turnaround", "Direct communication"],
    recommended: true,
  },
  {
    name: "Premium",
    price: "€999+",
    description: "Complex projects and ongoing support",
    features: ["Custom scope", "Multi-week projects", "Ongoing support", "Priority scheduling", "Dedicated channel"],
    recommended: false,
  },
]

export default function Home() {
  const reduceMotion = useReducedMotion()
  const t = (duration: number) => (reduceMotion ? 0 : duration)

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <main className="min-h-screen bg-ink text-paper">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-blueline/20 bg-ink/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 cursor-pointer group -ml-1 pl-1 pr-3 py-2"
            aria-label="SallahTech — back to top"
          >
            <LogoMark className="w-8 h-8 flex-shrink-0" />
            <span className="flex items-baseline gap-2">
              <span className="font-stencil text-xl tracking-wide uppercase group-hover:text-signal transition-colors">
                SallahTech
              </span>
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.15em] text-paper-dim">
                · Ship With Me
              </span>
            </span>
          </button>
          <button
            onClick={scrollToContact}
            className="font-mono text-xs uppercase tracking-[0.15em] text-paper-dim hover:text-signal transition-colors cursor-pointer flex items-center gap-1.5 -mr-3 px-3 py-3"
          >
            Contact
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/70 to-ink" aria-hidden="true" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-28 sm:pt-32 sm:pb-36">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: t(0.5) }}
            className="font-mono text-xs sm:text-sm tracking-[0.2em] text-signal uppercase mb-6"
          >
            Manifest No. SWM-204 — Available for new projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: t(0.6), delay: t(0.1) }}
            className="font-stencil uppercase text-6xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight max-w-4xl"
          >
            Ship clean code.
            <br />
            Ship it fast.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: t(0.6), delay: t(0.2) }}
            className="mt-8 text-lg sm:text-xl text-paper-dim max-w-xl leading-relaxed"
          >
            Freelance software development for founders who need a working product, not a slide deck.
            React, Next.js, Node — built to scale, documented, and handed off clean.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: t(0.6), delay: t(0.3) }}
            className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <a
              href="https://cal.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              className="stamp-btn"
            >
              Book a free call
              <ArrowRight className="w-4 h-4" />
            </a>
            <button onClick={scrollToContact} className="stamp-btn stamp-btn-outline cursor-pointer">
              Get a code review
            </button>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: t(0.6), delay: t(0.4) }}
            className="mt-4 text-sm text-paper-dim font-mono"
          >
            Free 15–30 min intro call · reply within 24 hours
          </motion.p>
        </div>
      </section>

      {/* What I Do — manifest */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-blueline/15">
        <div className="max-w-5xl mx-auto">
          <SectionHeading eyebrow="Cargo Manifest" heading="What I Do" reduceMotion={!!reduceMotion} />

          <div className="border-t border-blueline/20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: t(0.5), delay: t(index * 0.08) }}
                className="group grid grid-cols-1 sm:grid-cols-[120px_48px_1fr] gap-4 sm:gap-8 items-start py-8 border-b border-blueline/20"
              >
                <span className="font-mono text-xs tracking-[0.15em] text-signal uppercase">{service.code}</span>
                <service.icon className="w-6 h-6 text-blueline" />
                <div>
                  <h3 className="font-stencil uppercase text-2xl tracking-wide mb-2">{service.title}</h3>
                  <p className="text-paper-dim leading-relaxed max-w-xl">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — shipment route */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-blueline/15 bg-ink-2/40">
        <div className="max-w-5xl mx-auto">
          <SectionHeading eyebrow="Shipment Route" heading="How It Works" reduceMotion={!!reduceMotion} />

          <div className="relative">
            {/* Route line */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: t(0.8), ease: "easeOut" }}
              style={{ transformOrigin: "top" }}
              className="absolute left-[27px] sm:left-[31px] top-3 bottom-3 w-px border-l border-dashed border-blueline/50 sm:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: t(0.8), ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
              className="hidden sm:block absolute top-[31px] left-[31px] right-[31px] h-px border-t border-dashed border-blueline/50"
              aria-hidden="true"
            />

            <div className="flex flex-col sm:flex-row sm:justify-between gap-10 sm:gap-6">
              {route.map((stop, index) => (
                <motion.div
                  key={stop.status}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: t(0.5), delay: t(0.3 + index * 0.15) }}
                  className="relative flex sm:flex-col gap-5 sm:gap-4 sm:max-w-[260px]"
                >
                  <div className="relative z-10 flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-signal bg-ink flex items-center justify-center font-mono text-sm text-signal">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <span className="font-mono text-xs tracking-[0.15em] text-blueline uppercase">{stop.status}</span>
                    <h3 className="font-stencil uppercase text-xl tracking-wide mt-1 mb-2">{stop.title}</h3>
                    <p className="text-paper-dim text-sm leading-relaxed">{stop.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Me */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-blueline/15">
        <div className="max-w-5xl mx-auto">
          <SectionHeading eyebrow="Why Ship With Me" heading="Why Me" reduceMotion={!!reduceMotion} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-blueline/20 border border-blueline/20">
            {traits.map((trait, index) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: t(0.5), delay: t(index * 0.08) }}
                className="bg-ink p-7"
              >
                <trait.icon className="w-5 h-5 text-signal mb-4" />
                <h3 className="font-medium text-base mb-2">{trait.title}</h3>
                <p className="text-paper-dim text-sm leading-relaxed">{trait.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing — rate card */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-blueline/15 bg-ink-2/40">
        <div className="max-w-5xl mx-auto">
          <SectionHeading eyebrow="Rate Card" heading="Pricing" sub="No long-term contracts." reduceMotion={!!reduceMotion} />

          <div className="grid md:grid-cols-3 gap-6">
            {rates.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: t(0.5), delay: t(index * 0.1) }}
                className={`relative perforation p-8 border border-blueline/20 bg-ink flex flex-col ${
                  tier.recommended ? "border-signal/60" : ""
                }`}
              >
                {tier.recommended && (
                  <div className="rate-stamp absolute -top-5 right-6 bg-ink px-3 py-1 text-xs font-medium">
                    Recommended
                  </div>
                )}
                <h3 className="font-stencil uppercase text-2xl tracking-wide mb-1">{tier.name}</h3>
                <p className="text-paper-dim text-sm mb-6">{tier.description}</p>
                <div className="font-mono tabular text-4xl text-signal mb-6">{tier.price}</div>
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-paper-dim">
                      <CheckCircle2 className="w-4 h-4 text-blueline flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={scrollToContact}
                  className={`w-full rounded-none font-mono text-xs uppercase tracking-[0.12em] h-11 cursor-pointer ${
                    tier.recommended
                      ? "bg-signal text-ink hover:bg-signal/90"
                      : "bg-transparent border border-paper/30 text-paper hover:bg-paper/5"
                  }`}
                >
                  Get started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-blueline/15 overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-60" aria-hidden="true" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: t(0.6) }}
          className="relative max-w-3xl mx-auto text-center"
        >
          <h2 className="font-stencil uppercase text-5xl sm:text-6xl leading-[0.95] tracking-tight mb-6">
            Let&apos;s build something
            <br />
            that ships.
          </h2>
          <p className="text-lg text-paper-dim mb-10 max-w-md mx-auto">
            Ready to move fast without cutting corners? Tell me about your project.
          </p>
          <button onClick={scrollToContact} className="stamp-btn">
            Contact me
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-blueline/15 scroll-mt-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeading eyebrow="Get In Touch" heading="Tell me about your project" sub="Reach out and I'll reply within 24 hours." reduceMotion={!!reduceMotion} />

          <div className="grid md:grid-cols-2 gap-12 border-t border-blueline/20 pt-12">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-blueline mb-6">Send a message</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm text-paper-dim mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-blueline/30 text-paper placeholder-paper-dim/50 focus:outline-none focus:border-signal transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-paper-dim mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-blueline/30 text-paper placeholder-paper-dim/50 focus:outline-none focus:border-signal transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-paper-dim mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-blueline/30 text-paper placeholder-paper-dim/50 focus:outline-none focus:border-signal transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <a
                  href="mailto:sallahbbc@gmail.com?subject=Project Inquiry&body=Hi, I'd like to discuss my project..."
                  className="stamp-btn w-full justify-center mt-2"
                >
                  <Mail className="w-4 h-4" />
                  Send via email
                </a>
              </form>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-blueline mb-6">Or reach out directly</h3>
              <a
                href="mailto:sallahbbc@gmail.com"
                className="flex items-center gap-4 py-4 border-b border-blueline/20 group"
              >
                <Mail className="w-5 h-5 text-signal flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-xs text-paper-dim">Email</p>
                  <p className="group-hover:text-signal transition-colors">sallahbbc@gmail.com</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-paper-dim group-hover:text-signal transition-colors" />
              </a>

              <div className="pt-6">
                <p className="text-xs text-paper-dim mb-4 font-mono uppercase tracking-[0.15em]">Connect on social</p>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com/your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 border border-blueline/30 flex items-center justify-center hover:border-signal hover:text-signal transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="https://x.com/your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 border border-blueline/30 flex items-center justify-center hover:border-signal hover:text-signal transition-colors"
                    aria-label="X (Twitter)"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href="https://linkedin.com/in/your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 border border-blueline/30 flex items-center justify-center hover:border-signal hover:text-signal transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-10 px-4 sm:px-6 lg:px-8 border-t border-blueline/20">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-paper-dim font-mono">
          <p>© {new Date().getFullYear()} SallahTech — Ship With Me</p>
          <p>Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </footer>
    </main>
  )
}

function SectionHeading({
  eyebrow,
  heading,
  sub,
  reduceMotion,
}: {
  eyebrow: string
  heading: string
  sub?: string
  reduceMotion: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: reduceMotion ? 0 : 0.5 }}
      className="mb-14"
    >
      <span className="font-mono text-xs tracking-[0.2em] text-signal uppercase">{eyebrow}</span>
      <h2 className="font-stencil uppercase text-4xl sm:text-5xl tracking-wide mt-3">{heading}</h2>
      {sub && <p className="text-paper-dim mt-3 max-w-md">{sub}</p>}
    </motion.div>
  )
}
