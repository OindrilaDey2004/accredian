"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiChevronDown,
  FiHelpCircle,
  FiMessageCircle,
  FiBookOpen,
  FiLayers,
} from "react-icons/fi";

const faqGroups = {
  "About the Course": [
    {
      question: "What types of corporate training programs does Accredian offer?",
      answer:
        "Programs span technology, data, AI, leadership, product, operations and other enterprise capability areas, with formats that can be tailored to teams and business goals.",
    },
    {
      question: "What domain specializations are available?",
      answer:
        "Learning pathways can cover technology, Gen-AI, leadership, digital transformation, operations, product innovation and fintech-focused capabilities.",
    },
    {
      question: "Who can enroll in these programs?",
      answer:
        "Programs are designed for professionals at different career stages, from emerging talent and technical teams to managers and senior leaders.",
    },
  ],

  "About the Delivery": [
    {
      question: "How are enterprise programs delivered?",
      answer:
        "Programs can be delivered through flexible learning formats, combining instructor-led sessions, digital learning experiences, workshops and applied projects.",
    },
    {
      question: "Can the learning plan be customized?",
      answer:
        "Yes. The learning journey can be adapted around organizational priorities, capability gaps, team profiles and preferred delivery schedules.",
    },
    {
      question: "Are programs suitable for distributed teams?",
      answer:
        "Yes. Delivery can be structured for in-person, virtual or blended teams depending on business requirements.",
    },
  ],

  Miscellaneous: [
    {
      question: "Can organizations request a consultation before enrolling?",
      answer:
        "Yes. Organizations can discuss their learning goals, workforce needs and capability priorities before choosing a suitable program structure.",
    },
    {
      question: "How is learning impact measured?",
      answer:
        "Impact can be tracked through participation, assessments, applied learning outcomes and other success measures aligned with program objectives.",
    },
    {
      question: "How do I enquire about enterprise training?",
      answer:
        "Use the Enquire Now option on the website to share your requirements and connect with the enterprise learning team.",
    },
  ],
};

type GroupName = keyof typeof faqGroups;

export default function FAQ() {
  const [activeGroup, setActiveGroup] =
    useState<GroupName>("About the Course");

  const [openIndex, setOpenIndex] = useState(0);

  const groupIcons: Record<GroupName, React.ReactNode> = {
    "About the Course": <FiBookOpen />,
    "About the Delivery": <FiLayers />,
    Miscellaneous: <FiMessageCircle />,
  };

  return (
    <section
      id="faqs"
      className="relative overflow-hidden bg-gradient-to-br from-[#0066c8] via-[#087fd4] to-[#10a9d7] py-20 sm:py-24 lg:py-28"
    >
      {/* Background circles */}
      <div className="pointer-events-none absolute -left-36 top-[-100px] h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-24 bottom-[-100px] h-[360px] w-[360px] rounded-full bg-cyan-200/20 blur-3xl" />

      {/* GIANT QUESTION MARK */}
      <div className="pointer-events-none absolute left-[4%] top-1/2 hidden -translate-y-1/2 lg:block">
        <div className="relative flex h-[500px] w-[350px] items-center justify-center">
          {/* glow behind */}
          <div className="absolute h-[280px] w-[280px] rounded-full bg-white/12 blur-[80px]" />

          {/* QUESTION MARK */}
          <div
            className="
              relative
              select-none
              text-[410px]
              font-black
              leading-none
              text-white/95
              drop-shadow-[0_24px_45px_rgba(0,70,140,0.22)]
            "
          >
            ?
          </div>

          {/* floating mini bubbles */}
          <div className="absolute left-4 top-28 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur">
            <FiHelpCircle />
          </div>

          <div className="absolute bottom-28 right-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur">
            <FiMessageCircle />
          </div>

          <div className="absolute right-10 top-16 h-3 w-3 rounded-full bg-cyan-200" />
          <div className="absolute left-12 bottom-20 h-2 w-2 rounded-full bg-white/70" />
          <div className="absolute right-2 bottom-44 h-4 w-4 rounded-full border border-white/50" />
        </div>
      </div>

      <div className="section-shell relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.6fr]">
          {/* LEFT COPY */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-20 text-white lg:pl-8"
          >
            <div className="mb-5 h-[3px] w-12 rounded-full bg-cyan-200" />

            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-cyan-100">
              Need Clarity?
            </p>

            <h2 className="mt-3 max-w-[420px] text-4xl font-black leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[54px]">
              Frequently Asked
              <br />
              <span className="text-cyan-100">Questions</span>
            </h2>

            <p className="mt-5 max-w-[380px] text-[15px] leading-7 text-blue-50/90">
              Quick answers about enterprise learning, program delivery and how
              we build customized training experiences.
            </p>

            <div className="mt-8 hidden max-w-[330px] rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md lg:block">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600">
                  <FiMessageCircle />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-cyan-100">
                    Still have questions?
                  </p>

                  <p className="mt-1 text-sm font-semibold text-white">
                    Our enterprise team can help.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FAQ PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="
              rounded-[32px]
              border border-white/50
              bg-white/94
              p-5
              shadow-[0_30px_80px_rgba(0,60,125,0.28)]
              backdrop-blur-xl
              sm:p-7
              lg:p-8
            "
          >
            {/* TABS */}
            <div className="grid gap-3 sm:grid-cols-3">
              {(Object.keys(faqGroups) as GroupName[]).map((group) => {
                const active = activeGroup === group;

                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => {
                      setActiveGroup(group);
                      setOpenIndex(0);
                    }}
                    className={`
                      flex items-center justify-center gap-2
                      rounded-2xl
                      px-4 py-3
                      text-sm
                      font-bold
                      transition-all
                      duration-300
                      ${
                        active
                          ? `
                            bg-gradient-to-r
                            from-blue-600
                            to-cyan-500
                            text-white
                            shadow-[0_10px_25px_rgba(0,122,210,0.25)]
                          `
                          : `
                            border border-slate-200
                            bg-slate-50
                            text-slate-600
                            hover:border-blue-200
                            hover:bg-blue-50
                            hover:text-blue-700
                          `
                      }
                    `}
                  >
                    <span className="text-base">{groupIcons[group]}</span>
                    {group}
                  </button>
                );
              })}
            </div>

            {/* QUESTIONS */}
            <div className="mt-6 space-y-4">
              {faqGroups[activeGroup].map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={item.question}
                    className={`
                      overflow-hidden
                      rounded-[20px]
                      border
                      transition-all duration-300
                      ${
                        isOpen
                          ? "border-blue-200 bg-blue-50/60 shadow-[0_12px_30px_rgba(14,116,185,0.08)]"
                          : "border-slate-200 bg-white"
                      }
                    `}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className="
                        flex w-full
                        items-center
                        justify-between
                        gap-5
                        px-5 py-5
                        text-left
                      "
                    >
                      <span className="text-[15px] font-extrabold leading-6 text-slate-950">
                        {item.question}
                      </span>

                      <span
                        className={`
                          flex h-8 w-8
                          shrink-0
                          items-center justify-center
                          rounded-full
                          transition-all duration-300
                          ${
                            isOpen
                              ? "rotate-180 bg-blue-600 text-white"
                              : "bg-blue-50 text-blue-600"
                          }
                        `}
                      >
                        <FiChevronDown />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: 0.28,
                          }}
                        >
                          <div className="px-5 pb-5">
                            <div className="mb-4 h-px w-full bg-blue-100" />

                            <p className="text-[14px] leading-7 text-slate-600">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* BOTTOM HELP STRIP */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#062d50] to-[#074a72] px-5 py-4 text-white sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.13em] text-cyan-200">
                  Can’t find your answer?
                </p>

                <p className="mt-1 text-sm font-semibold">
                  Tell us what your team needs.
                </p>
              </div>

              <a
                href="#contact"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-xl
                  bg-white
                  px-5 py-2.5
                  text-sm
                  font-bold
                  text-blue-700
                  shadow-sm
                  transition
                  hover:-translate-y-0.5
                  hover:shadow-lg
                "
              >
                Talk to Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}