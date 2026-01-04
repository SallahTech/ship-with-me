"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  Code2, 
  Rocket, 
  Layers, 
  MessageCircle, 
  CheckCircle2, 
  Zap,
  Star,
  Clock,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Mail,
  Instagram,
  Twitter,
  Linkedin
} from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function Home() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <main className="min-h-screen gradient-bg overflow-hidden">
      {/* Animated background glow */}
      <div className="fixed inset-0 gradient-glow pointer-events-none animate-glow" />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass glass-hover mb-8">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-cyan-300">Available for new projects</span>
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent leading-tight"
          >
            I Help Founders Ship Clean,<br />
            Scalable MVPs — Fast
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto"
          >
            React • Next.js • Node • Clean Architecture
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://cal.com/your-username"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden inline-flex items-center justify-center rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-8 py-6 text-lg font-semibold shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 hover:scale-105 border-2 border-transparent hover:border-cyan-400/50"
              >
                {/* Glowing gradient border effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 rounded-md opacity-50 group-hover:opacity-75 blur-sm transition-opacity -z-10" />
                <span className="relative z-10 flex items-center gap-2">
                  Book a Free Call
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-6 text-lg font-semibold glass glass-hover border-cyan-500/30 text-cyan-300 hover:text-cyan-200 hover:border-cyan-400/50 cursor-pointer"
              >
                Get a Code Review
              </Button>
            </div>
            <p className="text-sm text-gray-400 mt-2">Free 15–30 min intro call</p>
          </motion.div>
        </div>
        
        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </section>

      {/* What I Do Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            >
              What I Do
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-400 max-w-2xl mx-auto"
            >
              Focused services to get your product to market faster
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Code2,
                title: "Code Reviews & Performance Fixes",
                description: "Deep-dive analysis of your codebase. Identify bottlenecks, security issues, and optimization opportunities. Get actionable feedback with prioritized fixes.",
                gradient: "from-blue-500/20 to-cyan-500/20",
                iconColor: "text-blue-400"
              },
              {
                icon: Rocket,
                title: "MVP & Feature Development",
                description: "Build production-ready features and MVPs using modern stack. Clean code, scalable architecture, and best practices from day one.",
                gradient: "from-purple-500/20 to-pink-500/20",
                iconColor: "text-purple-400"
              },
              {
                icon: Layers,
                title: "Architecture & Scaling Advice",
                description: "Strategic guidance on system design, scaling strategies, and technical decisions. Avoid costly mistakes before they happen.",
                gradient: "from-cyan-500/20 to-blue-500/20",
                iconColor: "text-cyan-400"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`glass glass-hover rounded-2xl p-8 bg-gradient-to-br ${service.gradient} border border-white/10`}
              >
                <div className={`w-14 h-14 rounded-xl glass flex items-center justify-center mb-6 ${service.iconColor}`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-gray-300 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            >
              How It Works
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-400"
            >
              Simple, transparent process
            </motion.p>
          </motion.div>

          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "Reach Out",
                description: "Send me a message with your project details, timeline, and goals. I'll respond within 24 hours.",
                icon: MessageCircle
              },
              {
                step: "02",
                title: "Quick Call or Review",
                description: "We'll have a brief call to align on scope, or I'll review your codebase and provide initial feedback.",
                icon: CheckCircle2
              },
              {
                step: "03",
                title: "I Deliver Clean, Production-Ready Code",
                description: "You receive well-structured, documented code that follows best practices and is ready to deploy.",
                icon: Zap
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass glass-hover rounded-2xl p-8 flex flex-col sm:flex-row items-start gap-6 border border-white/10"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl glass flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30">
                    <span className="text-2xl font-bold text-blue-400">{item.step}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <item.icon className="w-6 h-6 text-cyan-400" />
                    <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Me Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            >
              Why Me
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Star,
                title: "Senior-Level Experience",
                description: "Years of experience building production systems at scale",
                color: "text-yellow-400"
              },
              {
                icon: Rocket,
                title: "Startup-Focused",
                description: "I understand the urgency and constraints of early-stage startups",
                color: "text-blue-400"
              },
              {
                icon: Clock,
                title: "Fast Turnaround",
                description: "Quick delivery without compromising on quality",
                color: "text-green-400"
              },
              {
                icon: MessageSquare,
                title: "Clear Communication",
                description: "Regular updates, transparent process, no surprises",
                color: "text-purple-400"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass glass-hover rounded-xl p-6 text-center border border-white/10"
              >
                <div className={`w-12 h-12 rounded-lg glass flex items-center justify-center mx-auto mb-4 ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            >
              Pricing Preview
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-400 mb-2"
            >
              Transparent pricing, no hidden fees
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-cyan-400 font-semibold"
            >
              No long-term contracts
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Starter",
                price: "€99",
                description: "Perfect for quick fixes and small improvements",
                features: [
                  "Code review (up to 500 lines)",
                  "Written feedback report",
                  "Priority fixes list",
                  "Email support"
                ],
                popular: false
              },
              {
                name: "Builder",
                price: "€499",
                description: "Ideal for feature development and MVPs",
                features: [
                  "Full feature development",
                  "Code review & refactoring",
                  "Architecture consultation",
                  "1 week turnaround",
                  "Direct communication"
                ],
                popular: true
              },
              {
                name: "Premium",
                price: "€999+",
                description: "For complex projects and ongoing support",
                features: [
                  "Custom scope",
                  "Multi-week projects",
                  "Ongoing support",
                  "Priority scheduling",
                  "Dedicated communication channel"
                ],
                popular: false
              }
            ].map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`glass glass-hover rounded-2xl p-8 border-2 ${
                  tier.popular 
                    ? "border-cyan-500/50 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 relative" 
                    : "border-white/10"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full glass border border-cyan-500/50 text-cyan-400 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2 text-white">{tier.name}</h3>
                  <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    {tier.price}
                  </div>
                  <p className="text-gray-400 text-sm">{tier.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.popular ? "default" : "outline"}
                  className={`w-full ${
                    tier.popular 
                      ? "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white border-0" 
                      : "glass-hover border-cyan-500/30 text-cyan-300 hover:text-cyan-200"
                  }`}
                >
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass glass-hover rounded-3xl p-12 sm:p-16 border border-white/10 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent"
            >
              Let's Build Something<br />That Actually Ships
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
            >
              Ready to move fast without cutting corners? Let's talk about your project.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Button
                size="lg"
                onClick={scrollToContact}
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white border-0 px-10 py-7 text-lg font-semibold shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-all cursor-pointer hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Contact Me
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            >
              Let's Build Something That Ships
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-400 max-w-2xl mx-auto"
            >
              Reach out and I'll respond within 24 hours.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass glass-hover rounded-3xl p-8 sm:p-12 border border-white/10 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10"
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Form (UI Only) */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-white">Send a Message</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 rounded-lg glass border border-white/10 bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 rounded-lg glass border border-white/10 bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg glass border border-white/10 bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>
                  <a
                    href="mailto:sallahbbc@gmail.com?subject=Project Inquiry&body=Hi, I'd like to discuss my project..."
                    className="inline-flex items-center justify-center w-full px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold transition-all hover:scale-105 shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Send via Email
                  </a>
                </form>
              </div>

              {/* Contact Links */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-white">Or Reach Out Directly</h3>
                <div className="space-y-4">
                  <a
                    href="mailto:sallahbbc@gmail.com"
                    className="flex items-center gap-4 p-4 rounded-xl glass glass-hover border border-white/10 group cursor-pointer transition-all hover:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50"
                  >
                    <div className="w-12 h-12 rounded-lg glass flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 group-hover:border-blue-400/50 transition-all">
                      <Mail className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-400">Email</p>
                      <p className="text-white font-medium group-hover:text-cyan-300 transition-colors">
                        sallahbbc@gmail.com
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                  </a>

                  <div className="pt-4">
                    <p className="text-sm text-gray-400 mb-4">Connect on social</p>
                    <div className="flex gap-4">
                      <a
                        href="https://instagram.com/your-username"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-14 h-14 rounded-xl glass glass-hover border border-white/10 flex items-center justify-center group cursor-pointer transition-all hover:border-pink-500/50 hover:bg-pink-500/10 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50"
                        aria-label="Instagram"
                      >
                        <Instagram className="w-6 h-6 text-gray-400 group-hover:text-pink-400 transition-colors" />
                      </a>
                      <a
                        href="https://x.com/your-username"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-14 h-14 rounded-xl glass glass-hover border border-white/10 flex items-center justify-center group cursor-pointer transition-all hover:border-blue-500/50 hover:bg-blue-500/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50"
                        aria-label="X (Twitter)"
                      >
                        <Twitter className="w-6 h-6 text-gray-400 group-hover:text-blue-400 transition-colors" />
                      </a>
                      <a
                        href="https://linkedin.com/in/your-username"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-14 h-14 rounded-xl glass glass-hover border border-white/10 flex items-center justify-center group cursor-pointer transition-all hover:border-cyan-500/50 hover:bg-cyan-500/10 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Ship With Me. Built with Next.js & Tailwind CSS.</p>
        </div>
      </footer>
    </main>
  )
}

