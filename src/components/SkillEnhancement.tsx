"use client";

import { motion } from "framer-motion";
import {
  FiCpu,
  FiBriefcase,
  FiTrendingUp,
  FiAward,
} from "react-icons/fi";

const audiences = [
  {
    title: "Tech Professionals",
    text: "Enhance expertise, embrace tech, drive innovation.",
    icon: FiCpu,
  },
  {
    title: "Non-Tech Professionals",
    text: "Adapt digitally and collaborate confidently in tech-driven environments.",
    icon: FiBriefcase,
  },
  {
    title: "Emerging Professionals",
    text: "Develop powerful skills for rapid career growth.",
    icon: FiTrendingUp,
  },
  {
    title: "Senior Professionals",
    text: "Strengthen leadership and enhance strategic decision-making.",
    icon: FiAward,
  },
];

export default function SkillEnhancement() {
  return (
    <section
      id="audience"
      className="section-shell pb-20"
    >
      <div
        className="
          relative
          overflow-hidden
          rounded-[28px]
          bg-gradient-to-r
          from-[#0878da]
          via-[#0067c8]
          to-[#003b8e]
          px-6
          py-10
          text-white
          shadow-[0_24px_65px_rgba(0,83,160,0.22)]
          sm:px-9
          lg:px-12
        "
      >
        {/* Decorative glow */}
        <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl" />

        <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-blue-300/10 blur-3xl" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-[0.9fr_2.1fr] lg:items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{
              opacity: 0,
              x: -25,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.55,
            }}
          >
            <div
              className="
                inline-flex
                items-center
                rounded-full
                border border-white/20
                bg-white/10
                px-4
                py-2
                text-[11px]
                font-bold
                uppercase
                tracking-[0.16em]
                text-blue-100
                backdrop-blur
              "
            >
              Who Should Join?
            </div>

            <h2
              className="
                mt-4
                text-3xl
                font-black
                leading-tight
                tracking-[-0.035em]
                sm:text-4xl
              "
            >
              Strategic Skill
              <br />
              Enhancement
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-blue-100">
              Focused learning experiences for professionals at every stage of
              their career journey.
            </p>
          </motion.div>

          {/* AUDIENCE CARDS */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience, index) => {
              const Icon = audience.icon;

              return (
                <motion.div
                  key={audience.title}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    y: -6,
                  }}
                  className="
                    group
                    relative
                    min-h-[205px]
                    overflow-hidden
                    rounded-[22px]
                    border border-white/20
                    bg-white/10
                    p-5
                    backdrop-blur-md
                    transition-all
                    duration-300
                    hover:bg-white/15
                    hover:shadow-[0_18px_40px_rgba(0,30,80,0.16)]
                  "
                >
                  {/* subtle card glow */}
                  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-300/10 blur-2xl transition-all group-hover:bg-cyan-300/20" />

                  {/* ICON */}
                  <div
                    className="
                      relative
                      flex h-12 w-12
                      items-center
                      justify-center
                      rounded-xl
                      border border-white/20
                      bg-white/10
                      text-[23px]
                      text-white
                      shadow-sm
                      transition-all
                      duration-300
                      group-hover:scale-110
                      group-hover:bg-white
                      group-hover:text-blue-600
                    "
                  >
                    <Icon />
                  </div>

                  <h3 className="relative mt-4 text-[15px] font-extrabold leading-snug text-white">
                    {audience.title}
                  </h3>

                  <p className="relative mt-2 text-[12px] leading-5 text-blue-100">
                    {audience.text}
                  </p>

                  <div
                    className="
                      absolute
                      bottom-4
                      left-5
                      h-[3px]
                      w-7
                      rounded-full
                      bg-cyan-300
                      transition-all
                      duration-300
                      group-hover:w-12
                    "
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}