"use client";

import { useEffect, useState } from "react";
import {
  FiMenu,
  FiX,
  FiArrowUpRight,
} from "react-icons/fi";
import { navItems } from "@/data/content";

export default function Navbar({
  onEnquire,
}: {
  onEnquire: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      let current = "#home";

      for (const item of navItems) {
        const id = item.href.replace("#", "");
        const element = document.getElementById(id);

        if (!element) continue;

        if (element.getBoundingClientRect().top <= 120) {
          current = item.href;
        }
      }

      setActive(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();

    const element = document.getElementById(
      href.replace("#", "")
    );

    if (!element) return;

    const top =
      element.getBoundingClientRect().top +
      window.scrollY -
      70;

    window.scrollTo({
      top,
      behavior: "smooth",
    });

    setActive(href);
    setOpen(false);
  };

  return (
    <header
      className={`
        fixed inset-x-0 top-0 z-50
        transition-all duration-300
        ${
          scrolled
            ? "border-b border-slate-200/70 bg-white/95 shadow-sm backdrop-blur-xl"
            : "bg-white/90 backdrop-blur-xl"
        }
      `}
    >
      <div className="section-shell flex h-16 items-center justify-between">
        <a
          href="#home"
          onClick={(e) =>
            handleNavigation(e, "#home")
          }
          className="leading-none"
        >
          <div className="text-[22px] font-black tracking-tight text-brand-600 sm:text-[24px]">
            accredian
          </div>

          <div className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.34em] text-slate-500 sm:text-[8px]">
            enterprise
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) =>
                handleNavigation(e, item.href)
              }
              className={`
                rounded-lg px-2.5 py-2
                text-xs font-bold
                transition
                ${
                  active === item.href
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-brand-600"
                }
              `}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onEnquire}
          className="primary-btn hidden py-2.5 lg:inline-flex"
        >
          Enquire Now
          <FiArrowUpRight className="ml-1" />
        </button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-700 lg:hidden"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white shadow-xl lg:hidden">
          <div className="section-shell grid gap-1 py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) =>
                  handleNavigation(e, item.href)
                }
                className={`
                  rounded-xl px-4 py-3
                  text-sm font-semibold
                  ${
                    active === item.href
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }
                `}
              >
                {item.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onEnquire();
              }}
              className="primary-btn mt-2 w-full"
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}