"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMessageCircle,
  FiBell,
} from "react-icons/fi";

const testimonials = [
  {
    company: "ADP",
    logo: "/images/adp-logo.png",
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
    author: "ADP Team",
    role: "Enterprise Learning Partner",
  },
  {
    company: "Bayer",
    logo: "/images/bayer-logo.png",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
    author: "Bayer Team",
    role: "Enterprise Learning Partner",
  },
  {
    company: "Reliance Industries",
    logo: "/images/reliance-logo.png",
    quote:
      "Choosing Accredian for the learning and development of our employees was a beneficial decision. The value derived from the courses is immense and their support team is always there to help our employees.",
    author: "Reliance Industries Team",
    role: "Enterprise Learning Partner",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const goPrevious = () => {
    setActiveIndex(
      (current) =>
        (current - 1 + testimonials.length) % testimonials.length
    );
  };

  const goNext = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  const active = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#f6fbff] to-[#edf7ff] py-20 sm:py-24 lg:py-28"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-36 top-20 h-[400px] w-[400px] rounded-full bg-cyan-100/50 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-blue-100/50 blur-[120px]" />

      <div className="section-shell relative z-10">
        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mx-auto mb-4 h-[3px] w-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-cyan-600">
            Client Voices
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-[44px]">
            Testimonials from{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Our Partners
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-slate-500">
            What our clients are saying.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[0.75fr_1.55fr]">
          {/* ========================================
              PHONE
          ========================================= */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative flex justify-center"
          >
            {/* blue glow */}
            <div className="pointer-events-none absolute top-1/2 h-[370px] w-[280px] -translate-y-1/2 rounded-full bg-blue-500/20 blur-[70px]" />

            <div
              className="
                relative
                w-[285px]
                rounded-[46px]
                border-[8px]
                border-[#063d71]
                bg-gradient-to-b
                from-[#075ba6]
                via-[#087bd0]
                to-[#08a4d6]
                p-4
                shadow-[0_35px_80px_rgba(0,76,150,0.30)]
                sm:w-[310px]
              "
            >
              {/* top notch only */}
              <div className="mx-auto mb-4 h-[23px] w-[92px] rounded-full bg-[#032d55]" />

              {/* PHONE SCREEN */}
              <div className="min-h-[430px] rounded-[32px] bg-gradient-to-b from-[#eef8ff] to-white p-4">
                {/* phone heading */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-500">
                      Partner Feedback
                    </p>

                    <h3 className="mt-1 text-[18px] font-black text-slate-950">
                      Testimonials
                    </h3>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-md">
                    <FiBell />
                  </div>
                </div>

                {/* BRAND NOTIFICATIONS */}
                <div className="mt-7 space-y-4">
                  {testimonials.map((item, index) => {
                    const isActive = activeIndex === index;

                    return (
                      <button
                        key={item.company}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        className={`
                          w-full
                          rounded-[20px]
                          border
                          p-4
                          text-left
                          transition-all
                          duration-300
                          ${
                            isActive
                              ? `
                                border-blue-300
                                bg-gradient-to-r
                                from-blue-600
                                to-cyan-500
                                text-white
                                shadow-[0_12px_30px_rgba(0,120,220,0.25)]
                              `
                              : `
                                border-blue-100
                                bg-white
                                shadow-[0_8px_24px_rgba(18,82,130,0.08)]
                                hover:-translate-y-0.5
                                hover:border-blue-200
                              `
                          }
                        `}
                      >
                        <div className="flex items-center gap-4">
                          {/* LOGO */}
                          <div
                            className={`
                              flex h-[54px] w-[66px]
                              shrink-0
                              items-center
                              justify-center
                              rounded-xl
                              p-2
                              ${
                                isActive
                                  ? "bg-white"
                                  : "bg-blue-50"
                              }
                            `}
                          >
                            <Image
                              src={item.logo}
                              alt={`${item.company} logo`}
                              width={60}
                              height={40}
                              className="max-h-[38px] w-auto object-contain"
                            />
                          </div>

                          {/* ONLY COMPANY NAME */}
                          <div className="min-w-0 flex-1">
                            <p
                              className={`
                                text-[14px]
                                font-extrabold
                                ${
                                  isActive
                                    ? "text-white"
                                    : "text-slate-950"
                                }
                              `}
                            >
                              {item.company}
                            </p>

                            <div
                              className={`
                                mt-2
                                flex
                                items-center
                                gap-2
                                text-[10px]
                                font-semibold
                                ${
                                  isActive
                                    ? "text-blue-100"
                                    : "text-blue-500"
                                }
                              `}
                            >
                              <FiMessageCircle />
                              View testimonial
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* bottom phone indicator */}
              <div className="mx-auto mt-4 h-[5px] w-24 rounded-full bg-white/60" />
            </div>
          </motion.div>

          {/* ========================================
              FULL TESTIMONIAL
          ========================================= */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative"
          >
            {/* glow behind card */}
            <div className="pointer-events-none absolute inset-x-10 bottom-[-18px] h-24 rounded-full bg-blue-500/20 blur-[45px]" />

            <div
              className="
                relative
                min-h-[400px]
                overflow-hidden
                rounded-[32px]
                border border-blue-100
                bg-white/95
                p-7
                shadow-[0_28px_80px_rgba(22,83,145,0.15)]
                backdrop-blur-xl
                sm:p-9
                lg:p-11
              "
            >
              {/* quotation mark */}
              <div className="pointer-events-none absolute right-8 top-2 text-[120px] font-black leading-none text-blue-50">
                “
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{
                    opacity: 0,
                    y: 18,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -18,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                  className="relative z-10"
                >
                  {/* LOGO HEADER */}
                  <div className="flex items-center gap-4">
                    <div className="flex min-h-[70px] min-w-[105px] items-center justify-center rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-sm">
                      <Image
                        src={active.logo}
                        alt={`${active.company} logo`}
                        width={90}
                        height={55}
                        className="max-h-[50px] w-auto object-contain"
                      />
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-600">
                        Partner Story
                      </p>

                      <h3 className="mt-1 text-xl font-black text-slate-950">
                        {active.company}
                      </h3>
                    </div>
                  </div>

                  {/* quote */}
                  <p className="mt-8 max-w-[760px] text-[21px] font-medium leading-[1.65] tracking-[-0.015em] text-slate-800 sm:text-[24px]">
                    “{active.quote}”
                  </p>

                  {/* author */}
                  <div className="mt-8">
                    <p className="text-[15px] font-extrabold text-slate-950">
                      — {active.author}
                    </p>

                    <p className="mt-1 text-[13px] text-slate-500">
                      {active.role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* CONTROLS */}
              <div className="absolute bottom-3 left-7 right-7 flex items-center justify-between sm:bottom-4 sm:left-9 sm:right-9 lg:left-11 lg:right-11">
                {/* indicators */}
                <div className="flex items-center gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show testimonial ${index + 1}`}
                      className={`
                        h-2.5
                        rounded-full
                        transition-all
                        duration-300
                        ${
                          activeIndex === index
                            ? "w-8 bg-gradient-to-r from-blue-600 to-cyan-400"
                            : "w-2.5 bg-blue-100 hover:bg-blue-200"
                        }
                      `}
                    />
                  ))}
                </div>

                {/* arrows */}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={goPrevious}
                    aria-label="Previous testimonial"
                    className="
                      flex h-11 w-11
                      items-center justify-center
                      rounded-full
                      border border-blue-200
                      bg-white
                      text-blue-700
                      shadow-sm
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:bg-blue-600
                      hover:text-white
                      hover:shadow-lg
                    "
                  >
                    <FiChevronLeft />
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next testimonial"
                    className="
                      flex h-11 w-11
                      items-center justify-center
                      rounded-full
                      bg-gradient-to-r
                      from-blue-600
                      to-cyan-500
                      text-white
                      shadow-[0_10px_25px_rgba(0,122,210,0.22)]
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:shadow-[0_16px_35px_rgba(0,122,210,0.30)]
                    "
                  >
                    <FiChevronRight />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}