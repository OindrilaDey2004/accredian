"use client";

import { motion } from "framer-motion";
import {
  FiTarget,
  FiLayers,
  FiBookOpen,
  FiUsers,
  FiCpu,
  FiTrendingUp,
} from "react-icons/fi";

const edgeItems = [
  {
    title: "Tailored Solutions",
    description:
      "Programs customized to your organization’s goals, capability gaps and business priorities.",
    icon: <FiTarget />,
  },
  {
    title: "Innovative Framework",
    description:
      "Practical, scalable learning designed around concepts, application and tools.",
    icon: <FiLayers />,
  },
  {
    title: "Diverse Offerings",
    description:
      "Courses across industries, seniority levels and fast-emerging capabilities.",
    icon: <FiBookOpen />,
  },
  {
    title: "Expert Guidance",
    description:
      "Industry practitioners bring real-world experience into every learning journey.",
    icon: <FiUsers />,
  },
  {
    title: "Advanced Technology",
    description:
      "Modern LMS, digital workflows and data-led learning experiences.",
    icon: <FiCpu />,
  },
  {
    title: "Proven Impact",
    description:
      "Programs aligned with measurable capability uplift and business outcomes.",
    icon: <FiTrendingUp />,
  },
];

export default function AccredianEdge() {
  return (
    <section
      id="edge"
      className="relative overflow-hidden bg-white py-14 sm:py-20 lg:pt-24"
    >
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mx-auto mb-4 h-[3px] w-9 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

          <h2 className="text-[30px] font-black tracking-[-.035em] text-slate-950 sm:text-4xl lg:text-[44px]">
            Designed for the way{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              enterprises actually learn
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[14px] leading-6 text-slate-500 sm:text-base">
            A flexible learning system that
            balances relevance, scale and
            measurable outcomes.
          </p>
        </motion.div>

        {/* MOBILE/TABLET SAFE BLUE AREA */}
        <div className="relative mt-10 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0ca0df] via-[#087dcb] to-[#075da9] px-4 py-8 sm:px-6 sm:py-10 lg:min-h-[700px] lg:rounded-none lg:bg-transparent lg:px-0 lg:py-0">
          {/* DESKTOP WAVES ONLY */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            <svg
              viewBox="0 0 1440 760"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="
                  M0,145
                  C190,55 355,70 520,155
                  C690,245 850,235 1010,145
                  C1165,55 1300,65 1440,140
                  L1440,760
                  L0,760 Z
                "
                fill="#EAF6FF"
              />
            </svg>

            <svg
              viewBox="0 0 1440 760"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient
                  id="edgeWave"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#11A7E8"
                  />
                  <stop
                    offset="45%"
                    stopColor="#138CD9"
                  />
                  <stop
                    offset="100%"
                    stopColor="#0867C8"
                  />
                </linearGradient>
              </defs>

              <path
                d="
                  M0,185
                  C170,95 350,95 520,180
                  C690,265 850,260 1010,170
                  C1170,80 1310,90 1440,165
                  L1440,760 L0,760 Z
                "
                fill="url(#edgeWave)"
              />
            </svg>

            <svg
              viewBox="0 0 1440 760"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="
                  M0,355
                  C175,435 350,425 515,345
                  C685,265 845,265 1010,350
                  C1165,430 1310,425 1440,360
                  L1440,760 L0,760 Z
                "
                fill="#075EA9"
                opacity="0.68"
              />
            </svg>
          </div>

          <div className="relative z-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-10 lg:pb-[170px] lg:pt-28">
            {edgeItems.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.05,
                }}
                className="group flex min-h-[210px] flex-col items-center justify-center rounded-[22px] border border-white/60 bg-white/85 px-5 py-6 text-center shadow-[0_18px_45px_rgba(5,62,120,.18)] backdrop-blur-xl sm:min-h-[230px] sm:rounded-[26px] lg:min-h-[250px] lg:bg-white/70 lg:px-7 lg:py-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[25px] text-blue-600 shadow-[0_10px_30px_rgba(0,111,219,.18)] sm:h-16 sm:w-16 sm:text-[28px]">
                  {item.icon}
                </div>

                <h3 className="mt-4 text-[16px] font-extrabold text-slate-950 sm:mt-5 sm:text-[18px]">
                  {item.title}
                </h3>

                <p className="mt-2 max-w-[280px] text-[12px] leading-5 text-slate-600 sm:mt-3 sm:text-[14px] sm:leading-6">
                  {item.description}
                </p>

                <div className="mt-4 h-[3px] w-9 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 sm:mt-5" />
              </motion.article>
            ))}
          </div>

          {/* Desktop bottom wave */}
          <svg
            viewBox="0 0 1440 150"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-[-1px] left-0 z-10 hidden h-[135px] w-full lg:block"
          >
            <path
              d="
                M0,85
                C180,135 350,125 520,80
                C700,35 870,35 1040,80
                C1210,125 1325,120 1440,75
                L1440,150 L0,150 Z
              "
              fill="white"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}