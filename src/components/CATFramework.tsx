"use client";

import {
  useEffect,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import {
  FiBookOpen,
  FiActivity,
  FiTool,
  FiSearch,
  FiCheckCircle,
} from "react-icons/fi";

const stages = [
  {
    title: "Concept",
    subtitle: "Understand",
    description:
      "Build shared language, foundational clarity and the confidence to understand why a skill matters.",
    short:
      "Strong foundations before execution.",
    icon: <FiBookOpen />,
    points: [
      "Core principles",
      "Shared understanding",
      "Foundational clarity",
    ],
  },
  {
    title: "Application",
    subtitle: "Practice",
    description:
      "Turn concepts into decisions through guided scenarios, realistic cases and hands-on practice.",
    short:
      "Turn ideas into confident action.",
    icon: <FiActivity />,
    points: [
      "Business scenarios",
      "Guided practice",
      "Real-world application",
    ],
  },
  {
    title: "Tools",
    subtitle: "Execute",
    description:
      "Apply the right frameworks, workflows and resources to perform confidently in day-to-day work.",
    short:
      "Use the right tools to deliver outcomes.",
    icon: <FiTool />,
    points: [
      "Practical frameworks",
      "Modern workflows",
      "Everyday execution",
    ],
  },
];

export default function CATFramework() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex(
        (current) =>
          (current + 1) % stages.length
      );
    }, 2600);

    return () => clearInterval(timer);
  }, []);

  const active = stages[activeIndex];

  return (
    <section
      id="cat"
      className="overflow-hidden bg-gradient-to-br from-white via-[#f7fbff] to-[#edf7ff] py-14 sm:py-20 lg:py-28"
    >
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-4 h-[3px] w-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

          <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-cyan-600 sm:text-[11px]">
            The CAT Framework
          </p>

          <h2 className="mt-3 text-[30px] font-black tracking-[-.035em] text-slate-950 sm:text-4xl lg:text-[44px]">
            From learning to{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              real-world application
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[14px] leading-6 text-slate-500 sm:text-[15px] sm:leading-7">
            Explore how Concept, Application and
            Tools work together to move teams from
            understanding to confident execution.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[.85fr_1.4fr] lg:items-center">
          {/* SELECTORS */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:grid-cols-1 lg:gap-7">
            {stages.map((stage, index) => {
              const activeStage =
                activeIndex === index;

              return (
                <button
                  key={stage.title}
                  type="button"
                  onClick={() =>
                    setActiveIndex(index)
                  }
                  className="flex flex-col items-center text-center lg:flex-row lg:gap-6 lg:text-left"
                >
                  <div
                    className={`
                      flex aspect-square w-full max-w-[108px]
                      flex-col items-center justify-center
                      rounded-full border px-2 text-center
                      transition-all duration-300
                      sm:max-w-[130px]
                      lg:h-[156px] lg:w-[156px]
                      ${
                        activeStage
                          ? "border-blue-300 bg-gradient-to-br from-blue-600 via-[#0a82d6] to-cyan-500 text-white shadow-[0_18px_45px_rgba(0,117,214,.25)]"
                          : "border-blue-100 bg-white text-slate-950 shadow-[0_12px_30px_rgba(20,80,130,.08)]"
                      }
                    `}
                  >
                    <div
                      className={`
                        flex h-9 w-9 items-center justify-center
                        rounded-full text-[18px]
                        sm:h-11 sm:w-11 sm:text-[21px]
                        ${
                          activeStage
                            ? "bg-white/15 text-white"
                            : "bg-blue-50 text-blue-600"
                        }
                      `}
                    >
                      {stage.icon}
                    </div>

                    <p className="mt-2 text-[8px] font-bold uppercase tracking-[.1em] sm:text-[9px] lg:mt-3 lg:text-[10px]">
                      {stage.subtitle}
                    </p>

                    <h3 className="mt-1 text-[13px] font-black sm:text-[15px] lg:text-[19px]">
                      {stage.title}
                    </h3>
                  </div>

                  <div className="hidden max-w-[190px] lg:block">
                    <p className="text-[14px] font-bold text-slate-700">
                      {stage.short}
                    </p>

                    <p className="mt-1 text-[12px] text-slate-400">
                      Click to explore this stage
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* MONITOR */}
          <div className="mx-auto w-full max-w-[720px]">
            <div className="rounded-[20px] border-[5px] border-[#07548d] bg-gradient-to-br from-[#0a6ebb] via-[#087fcf] to-[#08a6d5] p-[7px] shadow-[0_25px_65px_rgba(0,74,145,.22)] sm:rounded-[28px] sm:border-[7px] sm:p-[10px]">
              <div className="relative min-h-[340px] overflow-hidden rounded-[14px] bg-gradient-to-br from-[#f7fcff] via-white to-[#eef8ff] p-4 sm:min-h-[410px] sm:rounded-[20px] sm:p-7">
                <div className="flex items-start justify-between border-b border-blue-100 pb-4">
                  <div>
                    <p className="text-[8px] font-extrabold uppercase tracking-[.12em] text-cyan-600 sm:text-[10px]">
                      CAT Learning Explorer
                    </p>

                    <h3 className="mt-1 text-[16px] font-black text-slate-950 sm:text-[20px]">
                      Explore the learning journey
                    </h3>
                  </div>
                </div>

                {/* TRACK */}
                <div className="relative mx-auto mt-6 h-[58px] max-w-[520px] sm:mt-8 sm:h-[72px]">
                  <div className="absolute left-[10%] right-[10%] top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500" />

                  {[0, 1, 2].map((index) => {
                    const positions = [
                      "10%",
                      "50%",
                      "90%",
                    ];

                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() =>
                          setActiveIndex(index)
                        }
                        style={{
                          left:
                            positions[index],
                        }}
                        className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2px] border-white bg-cyan-300"
                      />
                    );
                  })}

                  <motion.div
                    animate={{
                      left:
                        activeIndex === 0
                          ? "10%"
                          : activeIndex === 1
                            ? "50%"
                            : "90%",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 20,
                    }}
                    className="pointer-events-none absolute top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-[60%] items-center justify-center rounded-full border-[4px] border-white bg-gradient-to-br from-blue-600 to-cyan-500 text-[20px] text-white shadow-lg sm:h-[62px] sm:w-[62px] sm:text-[28px]"
                  >
                    <FiSearch />
                  </motion.div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                    }}
                    className="mt-3 rounded-[18px] border border-blue-100 bg-white/95 p-4 shadow-sm sm:mt-5 sm:rounded-[24px] sm:p-6"
                  >
                    <div className="flex items-start gap-3 sm:gap-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-[20px] text-white sm:h-16 sm:w-16 sm:text-[28px]">
                        {active.icon}
                      </div>

                      <div>
                        <p className="text-[8px] font-bold uppercase tracking-[.15em] text-cyan-600 sm:text-[10px]">
                          {active.subtitle}
                        </p>

                        <h4 className="mt-1 text-[20px] font-black text-slate-950 sm:text-[25px]">
                          {active.title}
                        </h4>

                        <p className="mt-2 text-[11px] leading-5 text-slate-500 sm:mt-3 sm:text-[13px] sm:leading-6">
                          {active.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-2 sm:mt-6 sm:grid-cols-3">
                      {active.points.map(
                        (point) => (
                          <div
                            key={point}
                            className="flex items-center gap-2 rounded-xl bg-blue-50 px-3 py-2 text-[10px] font-semibold text-slate-700 sm:py-3 sm:text-[11px]"
                          >
                            <FiCheckCircle className="shrink-0 text-cyan-500" />
                            {point}
                          </div>
                        )
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mx-auto h-9 w-[75px] bg-gradient-to-b from-[#07548d] to-[#064470] sm:h-[60px] sm:w-[105px]" />

            <div className="mx-auto h-[9px] w-[150px] rounded-[50%] bg-[#07548d] sm:h-[14px] sm:w-[230px]" />
          </div>
        </div>
      </div>
    </section>
  );
}