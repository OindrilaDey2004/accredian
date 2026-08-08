"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiMail,
  FiMapPin,
  FiPhone,
  FiUsers,
  FiX,
} from "react-icons/fi";

type EnquireModalProps = {
  open: boolean;
  onClose: () => void;
};

type FormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  domain: string;
  candidates: string;
  deliveryMode: string;
  location: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  domain: "",
  candidates: "",
  deliveryMode: "",
  location: "",
};

const domains = [
  "Product & Innovation",
  "Gen-AI",
  "Leadership",
  "Tech & Data",
  "Operations",
  "Digital Enterprise",
  "Fintech",
  "Other",
];

const deliveryModes = [
  "Online",
  "Offline",
  "Hybrid",
  "Not Sure Yet",
];

export default function EnquireModal({
  open,
  onClose,
}: EnquireModalProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  const updateField = (
    field: keyof FormData,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.company.trim() ||
      !form.domain ||
      !form.candidates.trim() ||
      !form.deliveryMode ||
      !form.location.trim()
    ) {
      setStatus("error");
      setMessage("Please complete all required fields.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message || "Unable to submit enquiry."
        );
      }

      setStatus("success");
      setMessage(
        "Thank you! Our enterprise learning team will get in touch with you shortly."
      );

      setForm(initialForm);
    } catch (error) {
      setStatus("error");

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div
      className="
        fixed inset-0 z-[9999]
        flex items-center justify-center
        bg-[#001b36]/70
        p-3
        backdrop-blur-md
        sm:p-5
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="
          relative
          grid
          max-h-[94vh]
          w-full
          max-w-[1100px]
          overflow-y-auto
          rounded-[30px]
          bg-white
          shadow-[0_35px_100px_rgba(0,30,70,0.35)]
          lg:grid-cols-[0.82fr_1.18fr]
        "
      >
        {/* CLOSE */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry form"
          className="
            absolute right-4 top-4 z-50
            flex h-10 w-10
            items-center justify-center
            rounded-full
            border border-slate-200
            bg-white
            text-slate-600
            shadow-md
            transition-all duration-300
            hover:rotate-90
            hover:bg-slate-950
            hover:text-white
          "
        >
          <FiX />
        </button>

        {/* =====================================
            LEFT BRAND PANEL
        ====================================== */}
        <div
          className="
            relative overflow-hidden
            bg-gradient-to-br
            from-[#043c73]
            via-[#087dcc]
            to-[#08aad7]
            px-7 py-9
            text-white
            sm:px-10 sm:py-11
            lg:min-h-[720px]
            lg:px-11
          "
        >
          {/* decorative shapes */}
          <div className="pointer-events-none absolute -left-28 -top-24 h-72 w-72 rounded-full border-[60px] border-white/5" />

          <div className="pointer-events-none absolute -bottom-36 -right-28 h-[360px] w-[360px] rounded-full border-[75px] border-cyan-200/10" />

          <div className="pointer-events-none absolute right-8 top-24 h-28 w-28 rounded-full bg-cyan-300/10 blur-2xl" />

          <div className="relative z-10">
            {/* LOGO */}
            <div className="inline-flex flex-col">
              <div className="text-[30px] font-black leading-none tracking-[-0.04em] text-white">
                accredian
              </div>

              <div className="mt-1 text-[8px] font-bold uppercase tracking-[0.36em] text-cyan-100">
                enterprise
              </div>
            </div>

            <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-cyan-50 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-cyan-200" />
              Enterprise Learning
            </div>

            <h2 className="mt-6 max-w-[420px] text-[35px] font-black leading-[1.06] tracking-[-0.045em] sm:text-[40px]">
              Let&apos;s build your
              <br />
              <span className="text-cyan-100">
                next learning journey.
              </span>
            </h2>

            <p className="mt-5 max-w-[400px] text-[14px] leading-7 text-blue-50/90">
              Tell us what your teams need. We&apos;ll help you
              explore a learning solution aligned with your
              business goals.
            </p>

            {/* BENEFITS */}
            <div className="mt-9 space-y-4">
              {[
                "Tailored enterprise solutions",
                "Industry-relevant learning",
                "Expert-led guidance",
                "Measurable business impact",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-cyan-100 backdrop-blur">
                    <FiCheckCircle />
                  </div>

                  <span className="text-[14px] font-semibold text-white">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* MINI STATS */}
            <div className="mt-10 grid grid-cols-3 gap-2 border-t border-white/15 pt-7">
              <div>
                <div className="text-xl font-black text-white">
                  10K+
                </div>
                <div className="mt-1 text-[9px] uppercase leading-4 tracking-[0.08em] text-blue-100">
                  Professionals
                </div>
              </div>

              <div>
                <div className="text-xl font-black text-white">
                  200+
                </div>
                <div className="mt-1 text-[9px] uppercase leading-4 tracking-[0.08em] text-blue-100">
                  Sessions
                </div>
              </div>

              <div>
                <div className="text-xl font-black text-white">
                  5K+
                </div>
                <div className="mt-1 text-[9px] uppercase leading-4 tracking-[0.08em] text-blue-100">
                  Learners
                </div>
              </div>
            </div>

            {/* advisor */}
            <div className="mt-9 rounded-[22px] border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-lg">
                  <FiPhone />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-100">
                    Speak with our Advisor
                  </p>

                  <p className="mt-1 text-sm font-semibold text-white">
                    Let&apos;s discuss your training goals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================
            RIGHT FORM
        ====================================== */}
        <div className="relative px-6 py-9 sm:px-9 sm:py-11 lg:px-11">
          <div className="pr-10">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cyan-600">
              Start a Conversation
            </p>

            <h3 className="mt-2 text-[30px] font-black tracking-[-0.035em] text-slate-950">
              Enquire Now
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Share a few details and our enterprise team will
              connect with you.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            {/* NAME EMAIL */}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" required>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) =>
                    updateField("name", event.target.value)
                  }
                  placeholder="Enter Name"
                  className={inputClasses}
                />
              </Field>

              <Field label="Work Email" required>
                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      updateField("email", event.target.value)
                    }
                    placeholder="Enter Email"
                    className={`${inputClasses} pl-11`}
                  />
                </div>
              </Field>
            </div>

            {/* PHONE COMPANY */}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Phone Number" required>
                <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100">
                  <div className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
                    +91
                  </div>

                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    placeholder="Enter phone number"
                    className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </div>
              </Field>

              <Field label="Company Name" required>
                <div className="relative">
                  <FiBriefcase className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type="text"
                    value={form.company}
                    onChange={(event) =>
                      updateField("company", event.target.value)
                    }
                    placeholder="Enter company name"
                    className={`${inputClasses} pl-11`}
                  />
                </div>
              </Field>
            </div>

            {/* DOMAIN CANDIDATES */}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Domain" required>
                <select
                  value={form.domain}
                  onChange={(event) =>
                    updateField("domain", event.target.value)
                  }
                  className={inputClasses}
                >
                  <option value="">
                    Select Domain
                  </option>

                  {domains.map((domain) => (
                    <option
                      key={domain}
                      value={domain}
                    >
                      {domain}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                label="Number of Candidates"
                required
              >
                <div className="relative">
                  <FiUsers className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type="number"
                    min="1"
                    value={form.candidates}
                    onChange={(event) =>
                      updateField(
                        "candidates",
                        event.target.value
                      )
                    }
                    placeholder="Enter No. of candidates"
                    className={`${inputClasses} pl-11`}
                  />
                </div>
              </Field>
            </div>

            {/* MODE */}
            <Field
              label="Mode of Delivery"
              required
            >
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {deliveryModes.map((mode) => {
                  const selected =
                    form.deliveryMode === mode;

                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() =>
                        updateField(
                          "deliveryMode",
                          mode
                        )
                      }
                      className={`
                        rounded-xl
                        border
                        px-3 py-3
                        text-xs
                        font-bold
                        transition-all
                        duration-300
                        ${
                          selected
                            ? `
                              border-blue-500
                              bg-gradient-to-r
                              from-blue-600
                              to-cyan-500
                              text-white
                              shadow-[0_8px_20px_rgba(0,120,215,0.20)]
                            `
                            : `
                              border-slate-200
                              bg-white
                              text-slate-600
                              hover:border-blue-300
                              hover:bg-blue-50
                              hover:text-blue-700
                            `
                        }
                      `}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </Field>

            {/* LOCATION */}
            <Field label="Preferred Location" required>
              <div className="relative">
                <FiMapPin className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  value={form.location}
                  onChange={(event) =>
                    updateField(
                      "location",
                      event.target.value
                    )
                  }
                  placeholder="Eg: Gurugram, Delhi, India"
                  className={`${inputClasses} pl-11`}
                />
              </div>
            </Field>

            {/* STATUS */}
            {message && (
              <div
                className={`
                  rounded-xl
                  border
                  px-4 py-3
                  text-sm
                  ${
                    status === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-red-200 bg-red-50 text-red-600"
                  }
                `}
              >
                {message}
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="
                group
                flex w-full
                items-center justify-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-[#0877d1]
                via-[#0789d5]
                to-[#08a7d6]
                px-6 py-4
                text-sm
                font-extrabold
                text-white
                shadow-[0_14px_35px_rgba(0,120,210,0.24)]
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_20px_45px_rgba(0,120,210,0.32)]
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {status === "loading"
                ? "Submitting..."
                : "Submit Enquiry"}

              {status !== "loading" && (
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              )}
            </button>

            <p className="text-center text-[10px] leading-5 text-slate-400">
              By submitting this form, you agree to be
              contacted regarding enterprise learning
              solutions.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

const inputClasses =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100";

function Field({
  label,
  required = false,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[12px] font-bold text-slate-700">
        {label}

        {required && (
          <span className="ml-1 text-blue-600">
            *
          </span>
        )}
      </span>

      {children}
    </label>
  );
}