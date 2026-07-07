import React from "react";
import { motion } from "motion/react";
import { processSteps } from "../data";
import { ArrowUpRight, ShieldCheck, CircleCheck as CheckCircle, Sparkles, MessageSquare, Award, Wrench, TrendingUp, Shield, Lightbulb } from "lucide-react";

export function ProcessPage() {
  const standOutFeatures = [
    {
      icon: Wrench,
      title: "Professional Tools",
      description: "Quality materials and expert techniques",
    },
    {
      icon: TrendingUp,
      title: "Proven Results",
      description: "Serving Northern NJ since 2008",
    },
    {
      icon: Shield,
      title: "Licensed & Insured",
      description: "Full protection for your property",
    },
    {
      icon: Lightbulb,
      title: "Clear Communication",
      description: "Know exactly what happens next",
    },
  ];

  return (
    <div className="relative z-10 w-full bg-[#0a0805] min-h-screen">
      {/* Main container with padding */}
      <div className="mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-12 text-left">
        {/* Header section */}
        <div className="mb-16 text-center">
          <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[var(--ember)] font-extrabold tracking-wider uppercase mb-4 border border-[var(--ember)]/30 bg-[var(--ember)]/5">
            <Award className="h-3.5 w-3.5" />
            Our Method
          </span>
          <h1 className="font-serif text-[clamp(2.2rem,4.8vw,4.2rem)] font-medium tracking-tight text-white leading-none mb-4">
            The Process.{" "}
            <span className="italic font-normal text-[var(--ember-glow)]">
              Fast, Clear, Done.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base text-white/70 font-medium">
            We combine thorough on-site inspections, itemized proposals,
            and expert craftsmanship to deliver a flawless,
            stress-free experience.
          </p>
        </div>

        {/* Process Steps Grid with Timeline */}
        <div className="relative mb-20">
          {/* Desktop timeline connector */}
          <div className="hidden lg:block absolute top-1/4 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--ember)]/20 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start relative z-10">
            {processSteps.map((step, i) => {
              const Icon = step.icon || Award;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative group/card h-full"
                >
                  {/* Card container */}
                  <div className="bg-[#111008]/80 backdrop-blur-[20px] rounded-2xl border border-[var(--ember)]/20 p-6 sm:p-8 flex flex-col h-full relative overflow-hidden">
                    {/* Gold bottom glow */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/3 bg-[var(--ember-glow)]/10 blur-3xl rounded-full pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />

                    {/* Content wrapper */}
                    <div className="relative z-10">
                      {/* Step number badge */}
                      <div className="mb-6">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[var(--ember)]/20 border border-[var(--ember)]/40">
                            <span className="text-xl font-bold text-[var(--ember)]">
                              {String(step.number).padStart(2, "0")}
                            </span>
                          </span>
                          {step.tag && (
                            <span className="text-[10px] font-black uppercase tracking-widest text-[var(--ember)] bg-[var(--ember)]/10 px-2.5 py-1 rounded-full border border-[var(--ember)]/20">
                              {step.tag}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Icon and title section */}
                      <div className="mb-5">
                        {step.icon && (
                          <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--ember)]/10">
                            <Icon className="w-5 h-5 text-[var(--ember)]" />
                          </div>
                        )}
                        {step.subtitle && (
                          <p className="text-xs sm:text-[12px] text-[var(--ember-glow)] font-bold uppercase tracking-wider mb-2">
                            {step.subtitle}
                          </p>
                        )}
                        <h3 className="font-serif text-lg sm:text-xl font-medium text-white mb-3 leading-snug group-hover/card:text-[var(--ember-glow)] transition-colors duration-300">
                          {step.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-[13.5px] leading-relaxed text-white/70 font-medium mb-6">
                        {step.desc}
                      </p>

                      {/* Checklist */}
                      {step.checklist && step.checklist.length > 0 && (
                        <div className="mb-6 space-y-2">
                          {step.checklist.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-[var(--ember)] flex-shrink-0 mt-0.5" />
                              <span className="text-xs text-white/60">
                                {item}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Bottom status bar */}
                    <div className="relative z-10 mt-auto pt-5 border-t border-[var(--ember)]/10 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">
                        Status: Guaranteed
                      </span>
                      <div className="flex gap-1.5">
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            i >= 0 ? "bg-[var(--ember)]" : "bg-white/20"
                          }`}
                        />
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            i >= 1 ? "bg-[var(--ember)]" : "bg-white/20"
                          }`}
                        />
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            i >= 2 ? "bg-[var(--ember)]" : "bg-white/20"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Why We Stand Out Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-white mb-3">
              Why We Stand Out
            </h2>
            <p className="text-white/60 text-sm sm:text-base">
              Our commitment to excellence across every aspect of your project
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {standOutFeatures.map((feature, idx) => {
              const FeatureIcon = feature.icon;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-[#111008]/80 backdrop-blur-[20px] rounded-xl border border-[var(--ember)]/20 p-6 sm:p-7 flex gap-4 group/feature relative overflow-hidden"
                >
                  {/* Feature glow */}
                  <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-[var(--ember-glow)]/10 blur-2xl rounded-full pointer-events-none opacity-0 group-hover/feature:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10 flex-shrink-0">
                    <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-[var(--ember)]/20 border border-[var(--ember)]/40">
                      <FeatureIcon className="w-5 h-5 text-[var(--ember)]" />
                    </div>
                  </div>

                  <div className="relative z-10 flex-1 min-w-0">
                    <h3 className="font-semibold text-sm sm:text-base text-white mb-1 group-hover/feature:text-[var(--ember-glow)] transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-white/60">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="relative">
          {/* Ambient glow behind CTA */}
          <div className="absolute inset-0 rounded-2xl bg-[var(--ember-glow)]/5 blur-3xl pointer-events-none" />

          <div className="relative z-10 bg-[#111008]/80 backdrop-blur-[20px] rounded-2xl border border-[var(--ember)]/20 p-8 sm:p-12 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-white mb-4">
              The Process. Fast, Clear, Done.
            </h2>
            <p className="text-white/70 text-sm sm:text-base mb-8 max-w-2xl mx-auto">
              Ready to experience a stress-free, transparent construction
              process? Get your free inspection and digital contract today.
            </p>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-7 sm:px-9 py-3.5 sm:py-4 bg-[var(--ember)] text-white font-bold text-sm sm:text-base rounded-lg hover:bg-[var(--ember-glow)] transition-colors duration-300 shadow-lg shadow-[var(--ember)]/20 hover:shadow-xl hover:shadow-[var(--ember)]/30"
            >
              Get Your Free Inspection
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
