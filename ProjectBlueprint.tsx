import React from "react";
import { motion } from "motion/react";
import { MapPin, Award, Clock, ShieldCheck, ImagePlus, ArrowUpRight } from "lucide-react";
import { services } from "../data";

export function ProjectsPage() {
  // Counties we serve - real data
  const serviceCounties = [
    "Bergen", "Essex", "Hudson", "Passaic", "Morris", "Union"
  ];

  // Service categories for coming soon cards
  const serviceCategories = [
    { id: "roofing", label: "Roofing Projects", desc: "Full roof replacements and installations" },
    { id: "chimney", label: "Chimney Work", desc: "Masonry repairs and rebuilds" },
    { id: "gutters", label: "Gutter Systems", desc: "Seamless installations and repairs" },
    { id: "siding", label: "Siding Transformations", desc: "Vinyl, fiber cement, and wood" },
    { id: "skylights", label: "Skylight Installations", desc: "Natural light solutions" },
    { id: "emergency", label: "Emergency repairs", desc: "Storm damage and rapid response" },
  ];

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-12 text-left">
      {/* Header section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 text-center lg:text-left"
      >
        <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[var(--ember)] font-extrabold tracking-wider uppercase mb-4">
          <Award className="h-3.5 w-3.5" />
          Project Gallery
        </span>
        <h1 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] font-medium tracking-tight text-white leading-none">
          Our Work. <span className="italic font-normal text-[var(--ember-glow)]">Coming Soon.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/70 font-medium">
          We're documenting our best projects to share with you. In the meantime, see what our clients have to say in our reviews, or contact us to discuss your project.
        </p>
      </motion.div>

      {/* Real stats - counties served */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
      >
        {serviceCounties.map((county, idx) => (
          <motion.div
            key={county}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="glass-pill rounded-xl px-4 py-3 text-center border-white/5 group hover:border-[var(--ember)]/30 transition-all duration-300"
          >
            <MapPin className="h-3.5 w-3.5 text-[var(--ember)] mx-auto mb-1.5" />
            <p className="text-xs sm:text-sm font-bold text-white/85">{county}</p>
            <p className="text-[9px] font-black uppercase text-white/40 mt-0.5">County</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Coming Soon Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {serviceCategories.map((category, idx) => {
          const Icon = services.find(s => s.id === category.id)?.icon || Award;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#111008]/80 border border-[var(--ember)]/15 rounded-2xl p-6 flex flex-col items-center text-center relative group/card hover:border-[var(--ember)]/30 transition-all duration-300"
            >
              {/* Placeholder icon area */}
              <div className="w-full h-40 rounded-xl bg-[#0d0b07] border border-white/5 mb-5 flex items-center justify-center relative overflow-hidden">
                {/* Abstract pattern background */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_45%,rgba(217,119,6,0.1)_50%,transparent_55%)] bg-[length:8px_8px]" />
                </div>
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div className="h-14 w-14 rounded-full bg-[var(--ember)]/15 border border-[var(--ember)]/30 flex items-center justify-center">
                    <ImagePlus className="h-6 w-6 text-[var(--ember)]/60" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/30">Photos Coming</span>
                </div>
              </div>

              {/* Content */}
              <div className="grid h-9 w-9 place-items-center rounded-full bg-[var(--ember)]/15 border border-[var(--ember)]/25 text-[var(--ember)] mb-3">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="font-serif text-lg font-medium text-white mb-1">{category.label}</h3>
              <p className="text-xs text-white/60 font-medium">{category.desc}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Call to action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel rounded-3xl p-8 sm:p-10 text-center border-white/5"
      >
        <Clock className="h-10 w-10 text-[var(--ember)] mx-auto mb-4" />
        <h2 className="font-serif text-xl sm:text-2xl font-medium text-white mb-3">
          Want to see our work?
        </h2>
        <p className="text-sm text-white/70 font-medium max-w-lg mx-auto mb-6">
          While we prepare our project gallery, you can see what our clients say about working with us, or reach out to discuss your own project.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <motion.a
            href="#reviews"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-display text-xs font-bold uppercase tracking-wider text-white bg-white/10 border border-white/20 hover:bg-white/15 transition-colors"
          >
            Read Client Reviews
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-display text-xs font-bold uppercase tracking-wider text-black"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%), linear-gradient(180deg, var(--btn-gradient-from), var(--btn-gradient-to))",
              boxShadow: "var(--btn-glow-shadow)",
            }}
          >
            Get Free Estimate
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}
