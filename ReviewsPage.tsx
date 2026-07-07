import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Clock, MapPin, Mail, ChevronDown, Plus, Minus, Calculator, Send, Check } from "lucide-react";

export function ContactPage() {
  // Calculator states
  const [serviceType, setServiceType] = useState<"roofing" | "siding" | "gutters" | "chimney" | "repairs">("roofing");
  const [size, setSize] = useState<number>(2000);
  const [materialTier, setMaterialTier] = useState<"standard" | "premium" | "ultra">("premium");
  const [condition, setCondition] = useState<"good" | "damaged" | "emergency">("good");

  // Booking details
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientMessage, setClientMessage] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingLocked, setBookingLocked] = useState(false);

  // FAQ state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !clientEmail) return;
    setBookingLocked(true);
  };

  const resetBooking = () => {
    setClientName("");
    setClientPhone("");
    setClientEmail("");
    setClientMessage("");
    setBookingDate("");
    setBookingLocked(false);
  };

  const faqsList = [
    {
      q: "How long does it take to get my estimate?",
      a: "After you submit your information, our team will contact you within one business day to schedule a free on-site inspection. We'll provide a detailed, itemized quote after assessing your property."
    },
    {
      q: "What if my roof has active leaks right now?",
      a: "Select the 'Emergency / Active Leak' condition or call our 24/7 hotline directly at 201-693-7788. We offer rapid emergency response services across Northern New Jersey."
    },
    {
      q: "Can I request changes or material upgrades after scheduling?",
      a: "Absolutely. When our specialist meets you, they bring material samples and color options, allowing you to fine-tune your material, color, and project details before work begins."
    },
    {
      q: "Do you work with home insurance adjusters?",
      a: "Yes. We provide detailed documentation and work directly with your insurance company to help secure coverage for storm damage and repairs."
    },
    {
      q: "Is the on-site inspection really free?",
      a: "100% free with no obligation. We inspect your property, explain our findings, and provide a transparent quote. You decide on your own timeline."
    }
  ];

  // Real counties served
  const counties = [
    "Bergen County", "Essex County", "Hudson County", "Passaic County",
    "Morris County", "Monmouth County", "Middlesex County", "Mercer County",
    "Hunterdon County", "Somerset County", "Sussex County", "Warren County",
    "Cumberland County", "Cape May County", "Atlantic County"
  ];

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-12 text-left">

      {/* 1. Header Grid */}
      <div className="mb-12 text-center lg:text-left">
        <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-white/90 font-extrabold tracking-wider uppercase mb-3 bg-[#111008]/80 border border-[var(--ember)]/20">
          <Phone className="h-3.5 w-3.5" />
          Request Estimate
        </span>
        <h1 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] font-medium tracking-tight text-white leading-none">
          Get Your Free Estimate. <span className="italic font-normal text-[var(--ember-glow)]">No Hidden Fees.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/75 font-medium">
          Tell us about your project and we'll provide a free on-site inspection with a detailed, transparent quote.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

        {/* 2. Right Side: Contact Info Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4 order-2 lg:order-1">

          <div className="rounded-2xl p-6 border border-[var(--ember)]/20 bg-[#111008]/80 text-left">
            <h3 className="font-serif text-lg sm:text-xl font-medium text-white mb-4">
              Connect with Our Team
            </h3>

            <div className="flex flex-col gap-4 text-xs sm:text-[13px] font-semibold text-white/85">

              <a href="tel:2016937788" className="flex items-center gap-3.5 p-3 rounded-xl hover:bg-white/5 transition-all group">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-[var(--storm-orange)]/15 border border-[var(--storm-orange)]/25 text-[var(--storm-orange)]">
                  <Phone className="h-4.5 w-4.5 group-hover:rotate-12 transition-transform duration-200" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-white/60">Call 24/7 Storm Line</p>
                  <p className="font-display text-sm font-black text-white mt-0.5">201-693-7788</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3 rounded-xl">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-[var(--ember)]/15 border border-[var(--ember)]/25 text-[var(--ember)]">
                  <Clock className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-white/60">Office Hours</p>
                  <p className="font-display text-sm font-black text-white mt-0.5">24/7 Response Available</p>
                </div>
              </div>

              <a href="mailto:info@splendorsidingandroofing.com" className="flex items-center gap-3.5 p-3 rounded-xl hover:bg-white/5 transition-all group">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-white/60">Email Us</p>
                  <p className="font-display text-sm font-black text-white mt-0.5">info@splendorsidingandroofing.com</p>
                </div>
              </a>

            </div>
          </div>

          <div className="rounded-2xl p-6 border border-[var(--ember)]/20 bg-[#111008]/80 text-left flex-1">
            <h3 className="font-serif text-lg sm:text-xl font-medium text-white mb-3">
              New Jersey Service Region
            </h3>
            <p className="text-xs text-white/75 font-semibold leading-relaxed mb-4">
              Serving homeowners across Northern and Central New Jersey since 2008:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-bold max-h-[280px] overflow-y-auto pr-1">
              {counties.map((county) => (
                <div key={county} className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-xl">
                  <MapPin className="h-3.5 w-3.5 text-[var(--ember)] shrink-0" />
                  <span className="text-white/90 truncate">{county}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 3. Left Side: Project Request Form */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="rounded-3xl p-6 sm:p-8 bg-[#111008]/80 border border-[var(--ember)]/20 relative h-full flex flex-col justify-between">
            <div className="pointer-events-none absolute -left-[20%] -bottom-[20%] z-0 h-[50%] w-[50%] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.08)_0%,transparent_75%)]" />

            <div className="relative z-10">

              {/* Form Heading */}
              <div className="flex items-center gap-2.5 mb-5 border-b border-[var(--ember)]/20 pb-4">
                <Calculator className="h-5 w-5 text-[var(--ember)]" />
                <h3 className="font-serif text-lg sm:text-xl font-medium text-white">
                  Tell Us About Your Project
                </h3>
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

                {/* 1. Service Type */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-white/60 mb-1.5 pl-1">
                    Service Type
                  </label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value as any)}
                    className="w-full rounded-xl bg-[#0d0b07] border border-white/10 px-3.5 py-2.5 text-xs font-bold text-white outline-none focus:border-[var(--ember)] cursor-pointer hover:border-white/20 transition-colors"
                  >
                    <option value="roofing">Roof Replacement</option>
                    <option value="siding">Full Siding Wrap</option>
                    <option value="gutters">Seamless Gutters</option>
                    <option value="chimney">Chimney Restoration</option>
                    <option value="repairs">Emergency Leak Fix</option>
                  </select>
                </div>

                {/* 2. Material Preference */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-white/60 mb-1.5 pl-1">
                    Material Preference
                  </label>
                  <select
                    value={materialTier}
                    onChange={(e) => setMaterialTier(e.target.value as any)}
                    className="w-full rounded-xl bg-[#0d0b07] border border-white/10 px-3.5 py-2.5 text-xs font-bold text-white outline-none focus:border-[var(--ember)] cursor-pointer hover:border-white/20 transition-colors"
                  >
                    <option value="standard">Standard Grade</option>
                    <option value="premium">Premium Quality</option>
                    <option value="ultra">Luxury / High-End</option>
                  </select>
                </div>

                {/* 3. Project Condition */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-white/60 mb-1.5 pl-1">
                    Current Situation
                  </label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value as any)}
                    className="w-full rounded-xl bg-[#0d0b07] border border-white/10 px-3.5 py-2.5 text-xs font-bold text-white outline-none focus:border-[var(--ember)] cursor-pointer hover:border-white/20 transition-colors"
                  >
                    <option value="good">Planned Upgrade</option>
                    <option value="damaged">Water Leaking / Damage</option>
                    <option value="emergency">Urgent / Storm Damage</option>
                  </select>
                </div>

                {/* 4. House Size Slider */}
                <div>
                  <div className="flex justify-between items-center mb-1.5 px-1 text-[10px] font-black uppercase tracking-wider text-white/60">
                    <span>Approx. Size</span>
                    <span className="text-[var(--ember)] font-display font-black text-xs">
                      {size} sq ft
                    </span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="6000"
                    step="100"
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[var(--ember)] focus:outline-none"
                  />
                  <div className="flex justify-between text-[8px] font-bold text-white/40 mt-1 uppercase">
                    <span>500</span>
                    <span>3000</span>
                    <span>6000</span>
                  </div>
                </div>

              </div>

              {/* Quote request message */}
              <div className="rounded-2xl p-5 border border-[var(--ember)]/20 bg-[#0d0b07]/60 text-center mb-6">
                <p className="text-sm text-white/90 font-semibold">
                  Submit your info to receive a <span className="text-[var(--ember)]">free on-site estimate</span> with a detailed, itemized quote.
                </p>
              </div>

              {/* Form segment or Confirmation overlay */}
              <AnimatePresence mode="wait">
                {!bookingLocked ? (
                  <motion.form
                    key="form"
                    onSubmit={handleBookingSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-3 pt-4 border-t border-[var(--ember)]/20"
                  >
                    <h4 className="text-xs font-black uppercase tracking-widest text-white mb-2">
                      Book Your Free On-Site Estimate
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Your Name"
                        className="rounded-xl bg-[#0d0b07] border border-white/10 px-3.5 py-3 text-[12.5px] font-bold text-white outline-none focus:border-[var(--ember)] focus:ring-1 focus:ring-[var(--ember)]/20 placeholder-white/30 transition-colors"
                      />
                      <input
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="Phone Number"
                        className="rounded-xl bg-[#0d0b07] border border-white/10 px-3.5 py-3 text-[12.5px] font-bold text-white outline-none focus:border-[var(--ember)] focus:ring-1 focus:ring-[var(--ember)]/20 placeholder-white/30 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="Email Address"
                        className="rounded-xl bg-[#0d0b07] border border-white/10 px-3.5 py-3 text-[12.5px] font-bold text-white outline-none focus:border-[var(--ember)] focus:ring-1 focus:ring-[var(--ember)]/20 placeholder-white/30 transition-colors"
                      />
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="rounded-xl bg-[#0d0b07] border border-white/10 px-3.5 py-3 text-[12.5px] font-bold text-white outline-none focus:border-[var(--ember)] focus:ring-1 focus:ring-[var(--ember)]/20 cursor-pointer transition-colors"
                      />
                    </div>

                    <textarea
                      value={clientMessage}
                      onChange={(e) => setClientMessage(e.target.value)}
                      placeholder="Tell us more about your project (optional)"
                      rows={2}
                      className="rounded-xl bg-[#0d0b07] border border-white/10 px-3.5 py-3 text-[12.5px] font-bold text-white outline-none focus:border-[var(--ember)] focus:ring-1 focus:ring-[var(--ember)]/20 placeholder-white/30 transition-colors resize-none"
                    />

                    <button
                      type="submit"
                      className="mt-3 flex items-center justify-center gap-2 rounded-full py-3.5 px-5 font-display text-xs font-black uppercase tracking-wider text-black shadow-lg hover:shadow-xl transition-shadow duration-300 w-full"
                      style={{
                        background: "linear-gradient(to right, var(--ember), var(--ember-glow))",
                      }}
                    >
                      Request Free On-Site Estimate
                      <Send className="h-3.5 w-3.5 transition-transform duration-300" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="pt-4 border-t border-[var(--ember)]/20 text-center flex flex-col items-center gap-3.5"
                  >
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                      <Check className="h-6 w-6 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-white">
                        Request Received, {clientName}!
                      </h4>
                      <p className="text-xs text-white/75 font-semibold mt-1 max-w-lg leading-relaxed">
                        We've received your request for <span className="text-[var(--ember-glow)] font-black">{bookingDate || "your selected date"}</span>. A team member will contact you at <span className="font-black">{clientPhone}</span> to confirm and schedule your free on-site estimate.
                      </p>
                    </div>
                    <button
                      onClick={resetBooking}
                      className="text-[10.5px] font-black uppercase tracking-wider text-white/60 hover:text-white bg-white/5 border border-white/10 hover:border-white/20 px-4 py-2 rounded-full cursor-pointer transition-colors"
                    >
                      Submit Another Request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </div>

      </div>

      {/* 4. ACCORDION FAQ ROW */}
      <div className="mt-16 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-[10.5px] font-black uppercase tracking-widest text-[var(--ember)] mb-2 inline-block">
            FAQS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white tracking-tight">
            Questions? We've got answers.
          </h2>
          <p className="text-xs sm:text-sm text-white/70 font-semibold mt-1">
            We've compiled answers to our most popular inquiries below.
          </p>
        </div>

        <div className="flex flex-col gap-3.5">
          {faqsList.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl overflow-hidden transition-all duration-300 border border-[var(--ember)]/20 bg-[#111008]/80"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-display text-[13.5px] sm:text-[14.5px] font-black text-white transition-colors duration-200 hover:text-[var(--ember-glow)] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <div className="grid h-6 w-6 place-items-center rounded-full bg-white/5 border border-white/10 shrink-0 text-[var(--ember)]">
                    {isOpen ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-[var(--ember)]/20 text-[12.5px] sm:text-[13.5px] leading-relaxed text-white/75 font-semibold">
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

    </div>
  );
}
