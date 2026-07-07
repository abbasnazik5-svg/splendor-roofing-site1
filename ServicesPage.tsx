import React from "react";
import { motion } from "motion/react";
import { reviewsList } from "../data";
import { Star, MessageSquare, ExternalLink, MapPin } from "lucide-react";
import { ClientAvatar } from "./ClientAvatar";

export function ReviewsPage() {
  // Use the real reviews from data.ts
  const reviews = reviewsList;

  // Real verified Google rating
  const googleRating = "5.0";
  const googleReviewCount = "925";

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-16 text-left">

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 text-center lg:text-left max-w-3xl"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold tracking-wider uppercase mb-4 bg-white/5 border border-[var(--ember)]/25 text-[var(--ember)]">
          <MessageSquare className="h-3.5 w-3.5" />
          Client Testimonials
        </span>
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-medium tracking-tight text-white leading-none mb-3">
          What Clients Think <span className="italic font-normal text-[var(--ember)]">About Our Services</span>
        </h1>
        <p className="text-sm sm:text-base text-white/70 font-medium">
          Real reviews from Bergen, Essex, Passaic, and Hudson County homeowners. Real craftsmanship, real results.
        </p>
      </motion.div>

      {/* Stats Row - Real verified data */}
      <div className="mb-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="rounded-full px-6 py-4 bg-white/5 border border-[var(--ember)]/15 backdrop-blur-md flex items-center justify-center"
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-[var(--ember)]">{googleRating}</p>
            <p className="text-xs text-white/50 font-semibold uppercase tracking-wider mt-1">Google Rating</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="rounded-full px-6 py-4 bg-white/5 border border-[var(--ember)]/15 backdrop-blur-md flex items-center justify-center"
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-[var(--ember)]">{googleReviewCount}+</p>
            <p className="text-xs text-white/50 font-semibold uppercase tracking-wider mt-1">Google Reviews</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="rounded-full px-6 py-4 bg-white/5 border border-[var(--ember)]/15 backdrop-blur-md flex items-center justify-center"
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-[var(--ember)]">{reviews.length}</p>
            <p className="text-xs text-white/50 font-semibold uppercase tracking-wider mt-1">Featured Here</p>
          </div>
        </motion.div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Testimonials Grid - Takes up 2 columns on desktop */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-max">
            {reviews.map((rev, index) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-5 bg-[#13100a]/80 border border-[var(--ember)]/15 border-l-2 border-l-[var(--ember)] backdrop-blur-sm group hover:border-[var(--ember)]/30 transition-all duration-300"
              >
                {/* Avatar, Name, Service */}
                <div className="flex items-start gap-4 mb-4">
                  <ClientAvatar name={rev.name} />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-white truncate">{rev.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-white/50 mt-0.5">
                      <MapPin className="h-3 w-3 text-[var(--ember)]" />
                      <span>{rev.location}</span>
                    </div>
                    <span className="inline-block mt-2 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--ember)]/15 border border-[var(--ember)]/25 text-[var(--ember)]">
                      {rev.service}
                    </span>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm text-white/80 leading-relaxed mb-4">
                  "{rev.text}"
                </p>

                {/* Date at bottom */}
                <p className="text-xs text-white/45 font-medium">{rev.date}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column - Google Review CTA */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl p-6 bg-[#13100a]/80 border border-[var(--ember)]/15 backdrop-blur-sm sticky top-8"
          >
            {/* CTA Header */}
            <div className="mb-6 flex items-center gap-3 pb-6 border-b border-white/10">
              <div className="h-12 w-12 rounded-full bg-[var(--ember)]/20 border border-[var(--ember)]/30 flex items-center justify-center text-[var(--ember)] flex-shrink-0">
                <Star className="h-6 w-6 fill-[var(--ember)]" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-white">
                  Had a great experience?
                </h3>
                <p className="text-xs text-white/60 font-medium mt-0.5">
                  Share your review on Google
                </p>
              </div>
            </div>

            <p className="text-sm text-white/75 font-medium leading-relaxed mb-5">
              Your feedback helps other homeowners find reliable roofing services. We'd love to hear about your experience with Splendor.
            </p>

            {/* Google Review Button */}
            <a
              href="{{GOOGLE REVIEW LINK}}"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 rounded-full py-3.5 px-5 font-display text-sm font-bold transition-all duration-300 hover:scale-[1.02] text-black"
              style={{
                background: "linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%), linear-gradient(180deg, var(--btn-gradient-from), var(--btn-gradient-to))",
                boxShadow: "var(--btn-glow-shadow)",
              }}
            >
              <ExternalLink className="h-4 w-4" />
              Leave a Google Review
            </a>

            {/* Additional info */}
            <p className="text-[10px] text-white/40 text-center mt-4 font-medium">
              Reviews are verified through Google Business
            </p>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
