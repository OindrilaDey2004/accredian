"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

export default function Partnerships() {
  return (
    <section
      id="clients"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-16 h-[320px] w-[320px] rounded-full bg-cyan-100/50 blur-[110px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-[300px] w-[300px] rounded-full bg-blue-100/50 blur-[110px]" />

      <div className="section-shell relative z-10">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-cyan-500" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cyan-700">
              Trusted Partnerships
            </span>
          </div>

          <h2 className="text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-[44px]">
            Our Proven{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Partnerships
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-slate-500 sm:text-base">
            Collaborating with leading organizations to create relevant,
            high-impact enterprise learning experiences.
          </p>
        </motion.div>

        {/* LOGO CARD */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto mt-12 max-w-[1180px]"
        >
          {/* BLUE OUTER GLOW */}
          <div className="pointer-events-none absolute inset-x-10 bottom-[-20px] h-24 rounded-full bg-blue-500/20 blur-[45px]" />

          <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-gradient-to-r from-blue-500/15 via-cyan-400/15 to-blue-500/15 blur-2xl" />

          {/* CARD */}
          <div
            className="
              group relative
              overflow-hidden
              rounded-[30px]
              border border-blue-200/80
              bg-white
              px-4 py-7
              shadow-[0_20px_55px_rgba(37,99,235,0.18),0_8px_25px_rgba(14,165,233,0.12)]
              transition-all duration-500
              hover:-translate-y-1
              hover:border-blue-300
              hover:shadow-[0_28px_80px_rgba(37,99,235,0.25),0_12px_35px_rgba(14,165,233,0.18)]
              sm:px-6
              sm:py-9
              lg:px-8
            "
          >
            {/* top gradient accent */}
            <div className="absolute left-1/2 top-0 h-[3px] w-36 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-400" />

            {/* subtle dotted background */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.018]">
              <div
                className="h-full w-full"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #2563eb 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              />
            </div>

            {/* LOGO IMAGE */}
            <div className="relative flex min-h-[150px] items-center justify-center rounded-[22px] bg-white px-2 py-4 sm:px-4">
              <Image
                src="/images/partner-logos.png"
                alt="Partner logos including Reliance Industries, HCL, IBM, CRIF, ADP and Bayer"
                width={1140}
                height={154}
                className="
                  h-auto
                  w-full
                  max-w-[1140px]
                  object-contain
                  transition-transform duration-500
                  group-hover:scale-[1.012]
                "
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* BOTTOM LINK */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-8 flex justify-center"
        >
          <a
            href="#testimonials"
            className="group inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors duration-300 hover:text-blue-600"
          >
            See how our partnerships create measurable learning impact
            <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}