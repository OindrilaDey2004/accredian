"use client";

import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheckCircle,
  FiPlay,
  FiTrendingUp,
} from "react-icons/fi";

interface HeroProps {
  onEnquire: () => void;
}

export default function Hero({
  onEnquire,
}: HeroProps) {
  return (
    <section
      id="home"
      className="relative bg-white pt-[78px]"
    >
      <div className="section-shell">
        <div className="relative min-h-[600px] overflow-hidden rounded-[22px] bg-[#edf8ff] shadow-[0_20px_60px_rgba(15,70,120,0.10)] sm:rounded-[28px] lg:min-h-[680px]">
          {/* IMAGE */}
          <div className="absolute inset-0">
            <img
              src="/images/enterprise-hero.png"
              alt="Enterprise learning team"
              className="h-full w-full object-cover object-[67%_center] sm:object-[65%_center] lg:object-[66%_center]"
            />
          </div>

          {/* Desktop gradient */}
          <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(247,252,255,0.99)_0%,rgba(247,252,255,0.97)_34%,rgba(247,252,255,0.78)_50%,rgba(247,252,255,0.20)_70%,transparent_100%)] sm:block" />

          {/* Mobile overlay */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(247,252,255,.96)_0%,rgba(247,252,255,.93)_48%,rgba(247,252,255,.74)_75%,rgba(247,252,255,.35)_100%)] sm:hidden" />

          <div className="pointer-events-none absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_15%_40%,rgba(0,150,220,0.12),transparent_55%)] sm:w-[65%]" />

          <div className="relative z-10 flex min-h-[600px] items-start px-5 py-12 sm:min-h-[620px] sm:items-center sm:px-9 sm:py-16 lg:min-h-[680px] lg:px-12 xl:px-14">
            <div className="w-full max-w-[620px]">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/85 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.11em] text-blue-700 shadow-sm backdrop-blur sm:mb-5 sm:px-4 sm:text-[11px]"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Enterprise Learning Solutions
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="max-w-[610px] text-[36px] font-black leading-[1.04] tracking-[-0.045em] text-slate-950 min-[420px]:text-[40px] sm:text-[52px] lg:text-[60px] xl:text-[64px]"
              >
                Empowering Teams.
                <br />

                <span className="bg-gradient-to-r from-[#0077d8] via-[#00a8d8] to-[#00b9a8] bg-clip-text text-transparent">
                  Accelerating Growth.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16 }}
                className="mt-5 max-w-[545px] text-[14px] leading-6 text-slate-600 sm:mt-6 sm:text-[16px] sm:leading-7"
              >
                Build high-performing, future-ready
                teams through tailored learning
                journeys, industry expertise and
                outcome-driven enterprise training.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24 }}
                className="mt-6 grid gap-2.5 sm:flex sm:flex-wrap sm:gap-x-5"
              >
                {[
                  "Tailored Solutions",
                  "Industry-Relevant Learning",
                  "Measurable Outcomes",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-[12px] font-semibold text-slate-700 sm:text-[13px]"
                  >
                    <FiCheckCircle className="shrink-0 text-emerald-500" />
                    {item}
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32 }}
                className="mt-7 grid gap-3 sm:mt-9 sm:flex sm:flex-wrap"
              >
                <button
                  type="button"
                  onClick={onEnquire}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0074ce] to-[#00a3d7] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(0,117,212,.25)] sm:w-auto"
                >
                  Start Your Learning Journey
                  <FiArrowRight />
                </button>

                <a
                  href="#edge"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white/90 px-5 py-3 text-sm font-bold text-slate-800 shadow-sm sm:w-auto"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <FiPlay />
                  </span>
                  Explore Solutions
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="mt-7 inline-flex max-w-full items-center gap-3 rounded-2xl border border-white/80 bg-white/85 px-4 py-3 shadow-[0_12px_36px_rgba(15,45,75,.12)] backdrop-blur sm:mt-9 sm:gap-4 sm:px-5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-cyan-100 text-blue-700 sm:h-10 sm:w-10">
                  <FiTrendingUp />
                </div>

                <div>
                  <div className="text-[8px] font-bold uppercase tracking-[.12em] text-slate-400 sm:text-[9px]">
                    Enterprise Impact
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-base font-black text-slate-900 sm:text-lg">
                      10K+
                    </span>

                    <span className="text-[10px] text-slate-500 sm:text-xs">
                      professionals empowered
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-8 sm:h-12" />
    </section>
  );
}