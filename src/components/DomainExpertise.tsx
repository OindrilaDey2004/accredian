"use client";

import { motion } from "framer-motion";
import {
  FiZap,
  FiCpu,
  FiUsers,
  FiMonitor,
  FiSettings,
  FiGlobe,
  FiBarChart2,
} from "react-icons/fi";

const domains = [
  {
    title: "Product & Innovation Hub",
    icon: <FiZap />,
    variant: "blue",
  },
  {
    title: "Gen-AI Mastery",
    icon: <FiCpu />,
    variant: "white",
  },
  {
    title: "Leadership Elevation",
    icon: <FiUsers />,
    variant: "blue",
  },
  {
    title: "Tech & Data Insights",
    icon: <FiMonitor />,
    variant: "white",
  },
  {
    title: "Operations Excellence",
    icon: <FiSettings />,
    variant: "blue",
  },
  {
    title: "Digital Enterprise",
    icon: <FiGlobe />,
    variant: "white",
  },
  {
    title: "Fintech Innovation Lab",
    icon: <FiBarChart2 />,
    variant: "blue",
  },
];

export default function DomainExpertise() {
  return (
    <section
      id="programs"
      className="relative overflow-hidden bg-[#f7fbff] py-20 sm:py-24"
    >
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-cyan-100/60 blur-[100px]" />

      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-blue-100/60 blur-[100px]" />

      <div className="section-shell relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mx-auto mb-4 h-[3px] w-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

          <h2 className="text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-[44px]">
            Our Domain{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-slate-500 sm:text-base">
            Specialized programs designed to build capability and fuel
            innovation across critical business domains.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-12">
          {domains.map((domain, index) => {
            const blue = domain.variant === "blue";

            const desktopPosition =
              index <= 3
                ? "xl:col-span-3"
                : index === 4
                  ? "xl:col-span-3 xl:col-start-3"
                  : "xl:col-span-3";

            return (
              <motion.article
                key={domain.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                }}
                className={`
                  ${desktopPosition}
                  group
                  relative
                  min-h-[130px]
                  overflow-visible
                  rounded-[24px]
                  border
                  pb-6
                  pl-[95px]
                  pr-7
                  pt-6
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  ${
                    blue
                      ? `
                        border-blue-500/20
                        bg-gradient-to-br
                        from-[#0878d8]
                        via-[#066ec7]
                        to-[#075fae]
                        text-white
                        shadow-[0_20px_50px_rgba(3,105,190,0.22)]
                        hover:shadow-[0_28px_65px_rgba(3,105,190,0.32)]
                      `
                      : `
                        border-slate-200
                        bg-white/95
                        text-slate-950
                        shadow-[0_18px_45px_rgba(18,65,105,0.10)]
                        backdrop-blur-xl
                        hover:border-blue-200
                        hover:shadow-[0_26px_60px_rgba(18,85,150,0.16)]
                      `
                  }
                `}
              >
                {/* Decorative glow */}
                <div
                  className={`
                    pointer-events-none
                    absolute
                    right-[-30px]
                    top-[-30px]
                    h-28
                    w-28
                    rounded-full
                    blur-3xl
                    transition-all
                    duration-500
                    ${
                      blue
                        ? "bg-cyan-300/10 group-hover:bg-cyan-300/20"
                        : "bg-blue-200/20 group-hover:bg-blue-200/35"
                    }
                  `}
                />

                {/* Peeking icon */}
                <div
                  className={`
                    absolute
                    -left-5
                    top-1/2
                    flex
                    h-[80px]
                    w-[80px]
                    -translate-y-1/2
                    items-center
                    justify-center
                    rounded-[24px]
                    border-[5px]
                    shadow-[0_15px_35px_rgba(0,70,150,0.18)]
                    transition-all
                    duration-500
                    group-hover:-left-2
                    group-hover:scale-110
                    ${
                      blue
                        ? `
                          border-[#f7fbff]
                          bg-white
                          text-blue-600
                        `
                        : `
                          border-[#f7fbff]
                          bg-gradient-to-br
                          from-blue-600
                          to-cyan-500
                          text-white
                        `
                    }
                  `}
                >
                  <div className="text-[31px] transition-transform duration-500 group-hover:scale-110">
                    {domain.icon}
                  </div>
                </div>

                {/* Centered title */}
                <div className="relative z-10 flex h-full min-h-[78px] items-center">
                  <h3
                    className={`
                      text-[18px]
                      font-extrabold
                      leading-snug
                      ${
                        blue
                          ? "text-white"
                          : "text-slate-950"
                      }
                    `}
                  >
                    {domain.title}
                  </h3>
                </div>

                {/* Small accent */}
                <div
                  className={`
                    absolute
                    bottom-5
                    right-6
                    h-[3px]
                    w-8
                    rounded-full
                    transition-all
                    duration-500
                    group-hover:w-12
                    ${
                      blue
                        ? "bg-cyan-300"
                        : "bg-gradient-to-r from-blue-500 to-cyan-400"
                    }
                  `}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}