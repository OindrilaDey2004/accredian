"use client";

import { motion } from "framer-motion";
import {
  FiSearch,
  FiClipboard,
  FiCalendar,
  FiBookOpen,
  FiMonitor,
  FiAward,
  FiEdit3,
  FiCpu,
  FiGlobe,
} from "react-icons/fi";

const steps = [
  {
    step: "STEP 01",
    title: "Skill Gap Analysis",
    description:
      "Assess current skills, capability gaps and development priorities.",
    icon: <FiSearch />,
  },
  {
    step: "STEP 02",
    title: "Customized Training Plan",
    description:
      "Create a tailored learning roadmap aligned with organizational goals.",
    icon: <FiClipboard />,
  },
  {
    step: "STEP 03",
    title: "Flexible Program Delivery",
    description:
      "Deliver impactful programs aligned with team schedules and availability.",
    icon: <FiCalendar />,
  },
];

export default function DeliverResults() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-gradient-to-b from-[#f8fcff] via-[#f2f9ff] to-white py-20 sm:py-24"
    >
      {/* SOFT SECTION GLOWS */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[430px] w-[430px] rounded-full bg-cyan-100/50 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[430px] w-[430px] rounded-full bg-blue-100/55 blur-[130px]" />

      {/* =====================================
          FULL SECTION EDUCATION DRAWING
      ====================================== */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.48]">
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          {/* LONG DOTTED PATH 1 */}
          <path
            d="
              M20 230
              C120 140 205 280 310 190
              C420 95 500 235 610 150
              C720 65 805 190 920 110
              C1040 30 1150 145 1270 65
              C1340 20 1380 40 1430 15
            "
            stroke="#8CCEFF"
            strokeWidth="2"
            strokeDasharray="8 10"
          />

          {/* LONG DOTTED PATH 2 */}
          <path
            d="
              M0 570
              C120 470 220 610 335 505
              C450 400 555 565 670 465
              C790 365 900 525 1015 425
              C1130 330 1245 475 1390 365
            "
            stroke="#A9DAFF"
            strokeWidth="2"
            strokeDasharray="7 10"
          />

          {/* CURVED SOLID ACCENT */}
          <path
            d="
              M70 400
              C220 335 335 440 470 375
              C610 305 730 395 865 330
              C1010 260 1130 350 1285 285
            "
            stroke="#B6E5FF"
            strokeWidth="3"
            opacity="0.65"
          />

          {/* GRADUATION CAP */}
          <g transform="translate(95 120)">
            <path
              d="M0 24L48 4L96 24L48 44L0 24Z"
              stroke="#63B7F7"
              strokeWidth="2.5"
            />
            <path
              d="M23 36V56C39 68 57 68 73 56V36"
              stroke="#63B7F7"
              strokeWidth="2.5"
            />
            <path
              d="M96 24V55"
              stroke="#63B7F7"
              strokeWidth="2.5"
            />
          </g>

          {/* OPEN BOOK */}
          <g transform="translate(350 55)">
            <path
              d="M0 16C18 5 35 6 50 16V64C34 53 17 53 0 64V16Z"
              stroke="#6ABAF5"
              strokeWidth="2.5"
            />
            <path
              d="M100 16C82 5 65 6 50 16V64C66 53 83 53 100 64V16Z"
              stroke="#6ABAF5"
              strokeWidth="2.5"
            />
            <path
              d="M50 16V64"
              stroke="#6ABAF5"
              strokeWidth="2.5"
            />
          </g>

          {/* PEN */}
          <g transform="translate(640 60) rotate(18)">
            <rect
              x="0"
              y="0"
              width="15"
              height="92"
              rx="7"
              stroke="#61B6F5"
              strokeWidth="2.5"
            />
            <path
              d="M0 78L7.5 102L15 78"
              stroke="#61B6F5"
              strokeWidth="2.5"
            />
          </g>

          {/* LIGHT BULB */}
          <g transform="translate(850 80)">
            <circle
              cx="40"
              cy="38"
              r="30"
              stroke="#69BAF6"
              strokeWidth="2.5"
            />
            <path
              d="M26 64C29 76 34 81 34 89H48C48 81 53 76 56 64"
              stroke="#69BAF6"
              strokeWidth="2.5"
            />
            <path
              d="M34 96H48M35 103H47"
              stroke="#69BAF6"
              strokeWidth="2.5"
            />
          </g>

          {/* LAPTOP */}
          <g transform="translate(1110 90)">
            <rect
              x="0"
              y="0"
              width="105"
              height="66"
              rx="8"
              stroke="#61B7F7"
              strokeWidth="2.5"
            />
            <path
              d="M-12 78H117"
              stroke="#61B7F7"
              strokeWidth="2.5"
            />
            <circle
              cx="53"
              cy="32"
              r="16"
              stroke="#61B7F7"
              strokeWidth="2.5"
            />
            <path
              d="M45 32L51 38L62 25"
              stroke="#61B7F7"
              strokeWidth="2.5"
            />
          </g>

          {/* CERTIFICATE */}
          <g transform="translate(1250 300)">
            <rect
              width="96"
              height="72"
              rx="8"
              stroke="#64B8F6"
              strokeWidth="2.5"
            />
            <circle
              cx="48"
              cy="29"
              r="13"
              stroke="#64B8F6"
              strokeWidth="2.5"
            />
            <path
              d="M40 48L34 68L48 60L62 68L56 48"
              stroke="#64B8F6"
              strokeWidth="2.5"
            />
          </g>

          {/* GEAR */}
          <g transform="translate(180 500)">
            <circle
              cx="30"
              cy="30"
              r="23"
              stroke="#7BC5F8"
              strokeWidth="2.5"
            />
            <circle
              cx="30"
              cy="30"
              r="8"
              stroke="#7BC5F8"
              strokeWidth="2.5"
            />
          </g>

          {/* GLOBE */}
          <g transform="translate(470 540)">
            <circle
              cx="28"
              cy="28"
              r="26"
              stroke="#75C2F8"
              strokeWidth="2.5"
            />
            <ellipse
              cx="28"
              cy="28"
              rx="11"
              ry="26"
              stroke="#75C2F8"
              strokeWidth="2.5"
            />
            <path
              d="M3 28H53"
              stroke="#75C2F8"
              strokeWidth="2.5"
            />
          </g>

          {/* BOOK STACK */}
          <g transform="translate(760 520)">
            <rect
              x="0"
              y="0"
              width="80"
              height="18"
              rx="4"
              stroke="#73C1F7"
              strokeWidth="2.5"
            />
            <rect
              x="10"
              y="22"
              width="80"
              height="18"
              rx="4"
              stroke="#73C1F7"
              strokeWidth="2.5"
            />
            <rect
              x="0"
              y="44"
              width="80"
              height="18"
              rx="4"
              stroke="#73C1F7"
              strokeWidth="2.5"
            />
          </g>

          {/* MONITOR */}
          <g transform="translate(1040 520)">
            <rect
              width="92"
              height="60"
              rx="7"
              stroke="#6CBEF7"
              strokeWidth="2.5"
            />
            <path
              d="M36 69H56M46 60V69"
              stroke="#6CBEF7"
              strokeWidth="2.5"
            />
            <circle
              cx="46"
              cy="29"
              r="14"
              stroke="#6CBEF7"
              strokeWidth="2.5"
            />
          </g>

          {/* EXTRA NODES */}
          {[
            [55, 230],
            [310, 190],
            [610, 150],
            [920, 110],
            [1270, 65],
            [335, 505],
            [670, 465],
            [1015, 425],
          ].map(([cx, cy], index) => (
            <circle
              key={index}
              cx={cx}
              cy={cy}
              r="5"
              fill="white"
              stroke="#6BBBF5"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>

      {/* SUBTLE FLOATING ICONS */}
      <div className="pointer-events-none absolute left-[5%] top-[44%] z-0 text-[30px] text-blue-200/50">
        <FiBookOpen />
      </div>

      <div className="pointer-events-none absolute left-[28%] top-[18%] z-0 text-[28px] text-cyan-200/50">
        <FiEdit3 />
      </div>

      <div className="pointer-events-none absolute right-[30%] top-[26%] z-0 text-[29px] text-blue-200/50">
        <FiCpu />
      </div>

      <div className="pointer-events-none absolute right-[7%] top-[48%] z-0 text-[30px] text-cyan-200/50">
        <FiGlobe />
      </div>

      {/* CONTENT */}
      <div className="section-shell relative z-10">
        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mx-auto mb-4 h-[3px] w-9 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-cyan-600">
            Our Delivery Approach
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-[44px]">
            How We Deliver{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Results That Matter
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-slate-500">
            A structured three-step approach that turns capability needs into
            measurable learning outcomes.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="relative mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
              }}
              className="
                group
                relative
                min-h-[275px]
                overflow-hidden
                rounded-[30px]
                border border-blue-200/80
                bg-white/78
                px-7 py-8
                text-center
                shadow-[0_22px_55px_rgba(37,99,235,0.20),0_10px_30px_rgba(14,165,233,0.12)]
                backdrop-blur-xl
                transition-all duration-500
                hover:-translate-y-2
                hover:border-blue-300
                hover:bg-white/88
                hover:shadow-[0_30px_80px_rgba(37,99,235,0.28),0_12px_40px_rgba(14,165,233,0.18)]
              "
            >
              {/* BLUE GLOW BEHIND CARD */}
              <div className="pointer-events-none absolute inset-x-8 bottom-[-18px] h-20 rounded-full bg-blue-500/20 blur-3xl" />

              {/* INNER GLOW */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cyan-200/20 blur-3xl transition-all duration-500 group-hover:bg-cyan-200/35" />

              {/* subtle number */}
              <span className="absolute right-5 top-5 text-[46px] font-black leading-none text-blue-50">
                0{index + 1}
              </span>

              {/* CENTERED ICON */}
              <div className="relative mx-auto flex h-[66px] w-[66px] items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-[27px] text-white shadow-[0_14px_32px_rgba(0,122,210,0.28)] transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-110">
                {item.icon}
              </div>

              {/* STEP */}
              <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-600">
                {item.step}
              </p>

              {/* TITLE */}
              <h3 className="mt-2 text-[20px] font-extrabold leading-snug text-slate-950">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mx-auto mt-3 max-w-[290px] text-[14px] leading-6 text-slate-500">
                {item.description}
              </p>

              {/* BOTTOM ACCENT */}
              <div className="mx-auto mt-7 h-[3px] w-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500 group-hover:w-16" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}