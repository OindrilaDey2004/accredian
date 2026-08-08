"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";
import {
  FiAward,
  FiBookOpen,
  FiUsers,
  FiArrowUpRight,
} from "react-icons/fi";

const stats = [
  {
    value: 10000,
    suffix: "+",
    short: true,
    title: "Professionals Trained",
    description:
      "for exceptional career success",
    icon: <FiAward />,
  },
  {
    value: 200,
    suffix: "+",
    title: "Enterprise Sessions",
    description:
      "with customized learning excellence",
    icon: <FiBookOpen />,
  },
  {
    value: 5000,
    suffix: "+",
    short: true,
    title: "Active Learners",
    description:
      "engaged in expertise courses",
    icon: <FiUsers />,
  },
];

function AnimatedNumber({
  value,
  suffix,
  short,
  start,
}: {
  value: number;
  suffix: string;
  short?: boolean;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let frame: number;
    const startTime = performance.now();
    const duration = 1500;

    const animate = (now: number) => {
      const progress = Math.min(
        (now - startTime) / duration,
        1
      );

      const eased =
        1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  if (short && value >= 1000) {
    return (
      <>
        {(count / 1000).toFixed(
          count < 1000 ? 1 : 0
        )}
        K{suffix}
      </>
    );
  }

  return (
    <>
      {count.toLocaleString()}
      {suffix}
    </>
  );
}

export default function TrackRecord() {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="stats"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="section-shell">
        <div className="overflow-hidden rounded-[24px] bg-[#032945] shadow-[0_25px_70px_rgba(3,41,69,.18)] sm:rounded-[30px]">
          <div className="grid lg:grid-cols-[1.15fr_2.65fr]">
            <div className="px-6 py-9 sm:px-9 sm:py-11 lg:px-10">
              <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-cyan-300 sm:text-[12px]">
                Impact Snapshot
              </p>

              <h2 className="mt-3 max-w-[330px] text-[28px] font-black leading-tight text-white sm:text-[34px]">
                Learning that shows up in the numbers.
              </h2>

              <p className="mt-4 max-w-[360px] text-[13px] leading-6 text-slate-300 sm:text-[14px]">
                A quick view of the scale,
                participation and enterprise reach
                behind our learning experiences.
              </p>

              <a
                href="#testimonials"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-cyan-300"
              >
                See partner outcomes
                <FiArrowUpRight />
              </a>
            </div>

            <div className="grid sm:grid-cols-3">
              {stats.map((stat) => (
                <article
                  key={stat.title}
                  className="flex min-h-[230px] flex-col items-center justify-center border-t border-white/10 px-5 py-8 text-center sm:min-h-[300px] sm:border-l sm:border-t-0 lg:min-h-[330px]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-300/10 text-[25px] text-cyan-300 sm:h-16 sm:w-16 sm:text-[30px]">
                    {stat.icon}
                  </div>

                  <h3 className="mt-5 text-[38px] font-black leading-none text-white sm:text-[42px] lg:text-[48px]">
                    <AnimatedNumber
                      value={stat.value}
                      suffix={stat.suffix}
                      short={stat.short}
                      start={visible}
                    />
                  </h3>

                  <h4 className="mt-3 text-[15px] font-extrabold text-white sm:text-[16px]">
                    {stat.title}
                  </h4>

                  <p className="mt-2 max-w-[210px] text-[12px] leading-5 text-[#89bfe0] sm:text-[13px]">
                    {stat.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}