import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { serviceDetails } from "../data";
import { ChevronDown, Check, Minus, Plus, ArrowRight, Layers } from "lucide-react";
import { ServiceDetail } from "../types";

interface ServicesPageProps {
  onNavigateToContact: (serviceName: string) => void;
  initialServiceId?: string;
}

export function ServicesPage({ onNavigateToContact, initialServiceId }: ServicesPageProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>(initialServiceId || "roofing");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const activeService = serviceDetails.find((s) => s.id === activeServiceId) || serviceDetails[0];

  const handleTabChange = (id: string) => {
    setActiveServiceId(id);
    setOpenFaqIndex(null);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-12 text-left">
      {/* Header section - dark luxury style */}
      <div className="mb-12 text-center lg:text-left">
        {/* Glass pill badge with gold text */}
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 bg-[#1a1410]/60 border border-[var(--ember)]/30 backdrop-blur-sm">
          <Layers className="h-3.5 w-3.5 text-[var(--ember)]" />
          <span className="text-xs font-extrabold tracking-wider uppercase text-[var(--ember)]">
            Our Craftsmanship
          </span>
        </div>

        {/* Large white serif heading with gold italic accent */}
        <h1 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] font-medium tracking-tight text-white leading-none">
          Bundled Solutions.{" "}
          <span className="italic font-normal text-[var(--ember)]">Uncompromising Quality.</span>
        </h1>

        <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/75 font-medium">
          Select a service to explore our premium materials, certified specifications, and warrantied installation methods.
        </p>
      </div>

      {/* Main grid: left sidebar + right content */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr] items-start">

        {/* Left sidebar: vertical service tabs */}
        <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-3 lg:pb-0 lg:overflow-visible">
          {serviceDetails.map((service) => {
            const Icon = service.icon;
            const isActive = service.id === activeServiceId;
            return (
              <button
                key={service.id}
                onClick={() => handleTabChange(service.id)}
                className={`flex items-center gap-3 rounded-2xl px-4 py-4 text-left transition-all duration-300 shrink-0 lg:shrink w-auto lg:w-full relative group ${
                  isActive
                    ? "bg-[#1a1410] border border-[var(--ember)] text-white"
                    : "bg-[#0d0b07]/60 border border-white/8 text-white/55 hover:text-white/75"
                }`}
              >
                {/* Icon circle */}
                <div
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-300 border ${
                    isActive
                      ? "bg-[var(--ember)]/15 border-[var(--ember)] text-[var(--ember)]"
                      : "bg-white/5 border-white/10 text-white/50 group-hover:border-[var(--ember)]/40 group-hover:text-[var(--ember)]/70"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                {/* Service name */}
                <div className="hidden sm:block flex-1">
                  <p className="text-sm font-bold tracking-tight text-white">
                    {service.title}
                  </p>
                  <p className="text-xs font-medium text-white/40">Premium Option</p>
                </div>

                {/* Gold indicator dot for active tab */}
                {isActive && (
                  <div className="h-2 w-2 rounded-full bg-[var(--ember)] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right content area: service details in dark glass panel */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeServiceId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#111008]/80 border border-[var(--ember)]/20 rounded-3xl p-8 sm:p-10 md:p-12 relative overflow-hidden"
            >
              {/* Subtle ambient glow */}
              <div className="pointer-events-none absolute -right-[15%] -top-[10%] h-[50%] w-[50%] rounded-full bg-[radial-gradient(circle,rgba(218,170,90,0.08)_0%,transparent_70%)]" />

              <div className="relative z-10">
                {/* Title + tagline section */}
                <div className="mb-8">
                  <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                    {activeService.title}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-[var(--ember)] italic font-medium">
                    "{activeService.tagline}"
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base leading-relaxed text-white/75 font-medium mb-10">
                  {activeService.description}
                </p>

                {/* Features grid - 2 columns */}
                <div className="mb-12">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 mb-5">
                    Key Features
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeService.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 group">
                        {/* Gold checkmark icon */}
                        <div className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-[var(--ember)]/20 border border-[var(--ember)]/40 flex items-center justify-center">
                          <Check className="h-3 w-3 text-[var(--ember)]" />
                        </div>
                        <span className="text-sm text-white font-medium group-hover:text-[var(--ember)] transition-colors duration-200">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Materials table */}
                {activeService.materials && activeService.materials.length > 0 && (
                  <div className="mb-12">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 mb-5">
                      Material Options
                    </h3>
                    <div className="space-y-3">
                      {activeService.materials.map((mat, i) => (
                        <div
                          key={i}
                          className="bg-[#0d0b07]/60 border border-white/8 rounded-xl p-5 hover:border-[var(--ember)]/30 transition-all duration-300"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                            <div>
                              <h4 className="font-semibold text-white text-sm">
                                {mat.name}
                              </h4>
                              <p className="text-xs text-white/50 mt-1">{mat.desc}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="inline-flex px-3 py-1 rounded-full bg-[var(--ember)]/15 border border-[var(--ember)]/30 text-xs font-bold text-[var(--ember)] whitespace-nowrap">
                                {mat.cost}
                              </span>
                            </div>
                          </div>
                          <div className="text-xs text-white/50 font-medium">
                            Lifespan: <span className="text-[var(--ember)]">{mat.lifespan}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* FAQ Accordion */}
                {activeService.faqs && activeService.faqs.length > 0 && (
                  <div className="mb-10">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 mb-5">
                      Frequently Asked Questions
                    </h3>
                    <div className="space-y-2">
                      {activeService.faqs.map((faq, idx) => {
                        const isOpen = openFaqIndex === idx;
                        return (
                          <div
                            key={idx}
                            className="bg-[#0d0b07]/60 border border-white/8 rounded-xl overflow-hidden"
                          >
                            <button
                              onClick={() => toggleFaq(idx)}
                              className="w-full flex items-center justify-between gap-4 p-5 text-left font-medium text-white hover:text-[var(--ember)] transition-colors duration-200"
                            >
                              <span className="text-sm">{faq.q}</span>
                              <div className="shrink-0 text-[var(--ember)]">
                                <ChevronDown
                                  className={`h-5 w-5 transition-transform duration-300 ${
                                    isOpen ? "rotate-180" : ""
                                  }`}
                                />
                              </div>
                            </button>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                >
                                  <div className="px-5 pb-5 pt-1 border-t border-white/8 text-sm leading-relaxed text-white/75 font-medium">
                                    {faq.a}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* CTA Button */}
                <div className="mt-12 pt-8 border-t border-white/8">
                  <button
                    onClick={() => onNavigateToContact(activeService.title)}
                    className="w-full flex items-center justify-center gap-2 rounded-full py-4 px-6 font-display text-sm font-bold uppercase tracking-wider text-[#0d0b07] transition-all duration-300 hover:shadow-lg hover:shadow-[var(--ember)]/20"
                    style={{
                      background: "linear-gradient(135deg, var(--ember) 0%, var(--ember-glow) 100%)",
                    }}
                  >
                    Get Free Estimate
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
