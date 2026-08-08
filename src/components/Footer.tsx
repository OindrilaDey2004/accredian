import {
  FiMail,
  FiMapPin,
} from "react-icons/fi";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";

export default function Footer() {
  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/accredianlearn",
      icon: FaFacebookF,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/accredianedu/",
      icon: FaLinkedinIn,
    },
    {
      name: "X",
      href: "https://x.com/accredianedu",
      icon: FaXTwitter,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/accredian_edu",
      icon: FaInstagram,
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/channel/UCE0L_4ADPU2iyKnDJ0xRzyA",
      icon: FaYoutube,
    },
  ];

  return (
    <footer className="border-t border-slate-200 bg-[#081d35] text-slate-300">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.1fr_.8fr_1.1fr]">
        {/* BRAND */}
        <div>
          <div className="text-2xl font-black tracking-tight text-white">
            accredian
          </div>

          <div className="mt-1 text-[9px] uppercase tracking-[.35em] text-blue-300">
            enterprise
          </div>

          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
            Empowering enterprises through expert learning and strategic skill
            development.
          </p>

          {/* SOCIAL ICONS */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Accredian ${name}`}
                title={name}
                className="
                  group
                  flex h-10 w-10
                  items-center justify-center
                  rounded-full
                  border border-white/10
                  bg-white/10
                  text-[17px]
                  text-white
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-cyan-400/50
                  hover:bg-gradient-to-br
                  hover:from-blue-600
                  hover:to-cyan-500
                  hover:shadow-[0_10px_25px_rgba(14,165,233,0.25)]
                "
              >
                <Icon className="transition-transform duration-300 group-hover:scale-110" />
              </a>
            ))}
          </div>
        </div>

        {/* NAVIGATION */}
        <div>
          <h3 className="font-bold text-white">
            Accredian
          </h3>

          <div className="mt-4 grid gap-2 text-sm">
            <a
              href="#home"
              className="transition-colors duration-300 hover:text-cyan-300"
            >
              Home
            </a>

            <a
              href="#clients"
              className="transition-colors duration-300 hover:text-cyan-300"
            >
              Clients
            </a>

            <a
              href="#edge"
              className="transition-colors duration-300 hover:text-cyan-300"
            >
              Accredian Edge
            </a>

            <a
              href="#programs"
              className="transition-colors duration-300 hover:text-cyan-300"
            >
              Programs
            </a>

            <a
              href="#cat"
              className="transition-colors duration-300 hover:text-cyan-300"
            >
              CAT Framework
            </a>

            <a
              href="#approach"
              className="transition-colors duration-300 hover:text-cyan-300"
            >
              How It Works
            </a>

            <a
              href="#faqs"
              className="transition-colors duration-300 hover:text-cyan-300"
            >
              FAQs
            </a>

            <a
              href="#testimonials"
              className="transition-colors duration-300 hover:text-cyan-300"
            >
              Testimonials
            </a>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-bold text-white">
            Contact Us
          </h3>

          <div className="mt-4 space-y-4 text-sm text-slate-400">
            <a
              href="mailto:enterprise@accredian.com"
              className="group flex items-start gap-3 transition-colors duration-300 hover:text-cyan-300"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-300 transition group-hover:bg-cyan-400/15">
                <FiMail />
              </span>

              <span className="pt-1">
                enterprise@accredian.com
              </span>
            </a>

            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-300">
                <FiMapPin />
              </span>

              <p className="pt-1 leading-6">
                2nd Floor, Tower 1,
                <br />
                Unitech Cyber Park,
                <br />
                Gurugram, Haryana
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-3 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © 2026 Accredian Enterprise Clone. Internship assignment demo.
          </span>

          <span>
            Built with Next.js + Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  );
}