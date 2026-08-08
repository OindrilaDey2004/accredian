"use client";

import { motion } from "framer-motion";
import {
  FiBookOpen,
  FiCpu,
  FiMonitor,
  FiAward,
  FiSettings,
  FiGlobe,
} from "react-icons/fi";

const courses = [
  {
    title: "Level Specific",
    description:
      "Beginner, mid-career, experienced professionals and enterprise leaders.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Topic Specific",
    description:
      "AI/ML, data analytics, cybersecurity, cloud, technology and product.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Industry Specific",
    description:
      "IT, healthcare, BFSI, pharma, education, consulting and manufacturing.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Program Specific",
    description:
      "Certificate, diploma, postgraduate and executive learning programs.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
  },
];

export default function CourseSegmentation() {
  return (
    <section
      id="course-segmentation"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#f8fcff] to-[#edf8ff] py-20 sm:py-24"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-32 top-0 h-[380px] w-[380px] rounded-full bg-cyan-100/40 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-blue-100/45 blur-[120px]" />

      <div className="section-shell relative z-10">
        {/* ============================
            DESKTOP VERSION
        ============================ */}
        <div className="relative hidden min-h-[620px] lg:block">
          {/* HEADING */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="absolute left-0 top-0 z-20 max-w-[720px]"
          >
            <div className="mb-5 h-[3px] w-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-cyan-600">
              Flexible Learning Pathways
            </p>

            <h2 className="mt-3 text-[40px] font-black leading-[1.07] tracking-[-0.045em] text-slate-950 xl:text-[46px]">
              Programs Built for{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Every Need
              </span>
            </h2>

            <p className="mt-5 max-w-[390px] text-[14px] leading-7 text-slate-500">
              Curated learning pathways designed around your industry,
              capability goals, professional level and business needs.
            </p>
          </motion.div>

          {/* =================================
              GENTLE CONNECTING PATH
          ================================= */}
          <svg
            viewBox="0 0 1200 620"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          >
            <defs>
              <linearGradient
                id="coursePathGradient"
                x1="0"
                y1="1"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#20C7E9" />
                <stop offset="100%" stopColor="#1976E8" />
              </linearGradient>
            </defs>

            {/* glow */}
            <path
              d="
                M120 520
                C190 515 205 485 255 472
                C325 454 340 425 405 410
                C475 392 505 365 565 350
                C635 332 665 305 730 290
                C805 272 835 245 900 230
                C970 214 1005 190 1080 180
              "
              fill="none"
              stroke="#67D9F3"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.13"
            />

            {/* main path */}
            <path
              d="
                M120 520
                C190 515 205 485 255 472
                C325 454 340 425 405 410
                C475 392 505 365 565 350
                C635 332 665 305 730 290
                C805 272 835 245 900 230
                C970 214 1005 190 1080 180
              "
              fill="none"
              stroke="url(#coursePathGradient)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {/* =================================
              CARDS
              Gentle bottom-left → top-right
          ================================= */}

          <CourseCard
            course={courses[0]}
            className="absolute bottom-[100px] left-[1%]"
            delay={0.05}
          />

          <CourseCard
            course={courses[1]}
            className="absolute bottom-[155px] left-[26%]"
            delay={0.12}
          />

          <CourseCard
            course={courses[2]}
            className="absolute bottom-[210px] left-[51%]"
            delay={0.19}
          />

          <CourseCard
            course={courses[3]}
            className="absolute bottom-[265px] right-[0%]"
            delay={0.26}
          />

          {/* =================================
              LARGE SPREAD-OUT LINE DRAWING
          ================================= */}
          <div className="pointer-events-none absolute bottom-[0px] right-[2%] z-0 h-[235px] w-[470px] opacity-[0.32]">
            <svg
              viewBox="0 0 520 250"
              className="h-full w-full"
              fill="none"
            >
              {/* Long flowing dotted connections */}
              <path
                d="
                  M10 153
                  C60 88 105 190 158 128
                  C210 68 260 153 311 100
                  C357 50 406 124 450 73
                  C478 42 500 52 514 30
                "
                stroke="#68B9F7"
                strokeWidth="2"
                strokeDasharray="7 8"
              />

              <path
                d="
                  M30 210
                  C83 238 117 170 173 195
                  C232 220 266 166 321 193
                  C374 218 420 178 478 211
                "
                stroke="#9ED4FA"
                strokeWidth="2"
                strokeDasharray="7 8"
              />

              {/* Graduation cap */}
              <g transform="translate(30 95)">
                <path
                  d="M0 18L34 4L68 18L34 32L0 18Z"
                  stroke="#63B7F7"
                  strokeWidth="2"
                />

                <path
                  d="M17 26V39C29 47 41 47 53 39V26"
                  stroke="#63B7F7"
                  strokeWidth="2"
                />

                <path
                  d="M68 18V40"
                  stroke="#63B7F7"
                  strokeWidth="2"
                />
              </g>

              {/* Open book */}
              <g transform="translate(143 52)">
                <path
                  d="M0 12C14 4 27 4 39 12V48C27 40 14 40 0 48V12Z"
                  stroke="#5EB7F8"
                  strokeWidth="2"
                />

                <path
                  d="M78 12C64 4 51 4 39 12V48C51 40 64 40 78 48V12Z"
                  stroke="#5EB7F8"
                  strokeWidth="2"
                />

                <path
                  d="M39 12V48"
                  stroke="#5EB7F8"
                  strokeWidth="2"
                />
              </g>

              {/* Laptop */}
              <g transform="translate(310 65)">
                <rect
                  x="0"
                  y="0"
                  width="70"
                  height="45"
                  rx="6"
                  stroke="#5DB8FA"
                  strokeWidth="2"
                />

                <circle
                  cx="35"
                  cy="22"
                  r="10"
                  stroke="#5DB8FA"
                  strokeWidth="2"
                />

                <path
                  d="M29 22L33 26L41 17"
                  stroke="#5DB8FA"
                  strokeWidth="2"
                />

                <path
                  d="M-7 52H77"
                  stroke="#5DB8FA"
                  strokeWidth="2"
                />
              </g>

              {/* Globe */}
              <g transform="translate(415 132)">
                <circle
                  cx="26"
                  cy="26"
                  r="24"
                  stroke="#6CC0FA"
                  strokeWidth="2"
                />

                <ellipse
                  cx="26"
                  cy="26"
                  rx="10"
                  ry="24"
                  stroke="#6CC0FA"
                  strokeWidth="2"
                />

                <path
                  d="M3 26H49"
                  stroke="#6CC0FA"
                  strokeWidth="2"
                />
              </g>

              {/* Gear */}
              <g transform="translate(205 171)">
                <circle
                  cx="27"
                  cy="27"
                  r="21"
                  stroke="#82C9F9"
                  strokeWidth="2"
                />

                <circle
                  cx="27"
                  cy="27"
                  r="7"
                  stroke="#82C9F9"
                  strokeWidth="2"
                />

                <path
                  d="
                    M27 0V7
                    M27 47V54
                    M0 27H7
                    M47 27H54
                  "
                  stroke="#82C9F9"
                  strokeWidth="2"
                />
              </g>

              {/* Light bulb */}
              <g transform="translate(105 177)">
                <circle
                  cx="24"
                  cy="20"
                  r="15"
                  stroke="#8ACBFA"
                  strokeWidth="2"
                />

                <path
                  d="M18 35H30M19 41H29"
                  stroke="#8ACBFA"
                  strokeWidth="2"
                />
              </g>

              {/* Nodes */}
              {[
                [10, 153],
                [158, 128],
                [311, 100],
                [450, 73],
                [173, 195],
                [321, 193],
              ].map(([cx, cy], index) => (
                <circle
                  key={index}
                  cx={cx}
                  cy={cy}
                  r="5"
                  fill="white"
                  stroke="#66B9F7"
                  strokeWidth="2"
                />
              ))}
            </svg>
          </div>

          {/* subtle floating icons */}
          <div className="pointer-events-none absolute bottom-[190px] right-[31%] text-[23px] text-blue-200/50">
            <FiBookOpen />
          </div>

          <div className="pointer-events-none absolute bottom-[85px] right-[18%] text-[23px] text-cyan-200/50">
            <FiCpu />
          </div>

          <div className="pointer-events-none absolute bottom-[165px] right-[4%] text-[23px] text-blue-200/50">
            <FiMonitor />
          </div>

          <div className="pointer-events-none absolute bottom-[35px] right-[30%] text-[22px] text-blue-200/40">
            <FiSettings />
          </div>

          <div className="pointer-events-none absolute bottom-[45px] right-[5%] text-[22px] text-cyan-200/40">
            <FiGlobe />
          </div>

          <div className="pointer-events-none absolute bottom-[115px] right-[10%] text-[22px] text-blue-200/40">
            <FiAward />
          </div>
        </div>

        {/* ============================
            TABLET / MOBILE
        ============================ */}
        <div className="lg:hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-12 max-w-2xl"
          >
            <div className="mb-4 h-[3px] w-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cyan-600">
              Flexible Learning Pathways
            </p>

            <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-0.03em] text-slate-950 sm:text-4xl">
              Programs Built for{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Every Need
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-500">
              Curated learning pathways designed around your industry,
              capability goals, professional level and business needs.
            </p>
          </motion.div>

          {/* Mobile/tablet staggered cards */}
          <div className="relative grid gap-8 md:grid-cols-2">
            {courses.map((course, index) => (
              <CourseCard
                key={course.title}
                course={course}
                delay={index * 0.08}
                className={
                  index % 2 === 1
                    ? "md:translate-y-8"
                    : ""
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   COURSE CARD
========================================== */

function CourseCard({
  course,
  className = "",
  delay = 0,
}: {
  course: {
    title: string;
    description: string;
    image: string;
  };
  className?: string;
  delay?: number;
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.55,
        delay,
      }}
      className={`
        group
        z-10
        w-full
        overflow-hidden
        rounded-[22px]
        border border-blue-100/90
        bg-white
        shadow-[0_18px_45px_rgba(21,87,145,0.13)]
        transition-all duration-500
        hover:-translate-y-2
        hover:shadow-[0_26px_60px_rgba(21,87,145,0.2)]
        lg:w-[255px]
        ${className}
      `}
    >
      {/* IMAGE */}
      <div className="relative h-[145px] overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        {/* Image → white fade */}
        <div
          className="
            pointer-events-none
            absolute inset-x-0 bottom-0
            h-[92px]
            bg-gradient-to-t
            from-white
            via-white/80
            to-transparent
          "
        />
      </div>

      {/* TEXT */}
      <div className="relative -mt-5 px-5 pb-6">
        <h3 className="text-[16px] font-extrabold text-blue-600">
          {course.title}
        </h3>

        <p className="mt-2 text-[11.5px] leading-5 text-slate-500">
          {course.description}
        </p>

        <div
          className="
            mt-4
            h-[3px]
            w-8
            rounded-full
            bg-gradient-to-r
            from-blue-600
            to-cyan-400
            transition-all
            duration-500
            group-hover:w-12
          "
        />
      </div>
    </motion.article>
  );
}