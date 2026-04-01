"use client";

import { useState } from "react";

type FormData = {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  subject: string;
  enquiryType: string;
  message: string;
};

type FormState = "idle" | "loading" | "success" | "error";

const ENQUIRY_TYPES = [
  "General Enquiry",
  "Partnership & Collaboration",
  "Donation & Support",
  "Media & Press",
  "Programme Information",
  "Volunteer Opportunities",
  "Other",
];

const CONTACT_INFO = [
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "info@peaceanchor.org",
    href: "mailto:info@peaceanchor.org",
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Phone",
    value: "+254 703 469 944",
    href: "tel:+254703469944",
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Location",
    value: "Somalia (Nationwide Operations)",
    href: null,
  },
];

const ENGAGEMENT_AREAS = [
  {
    title: "Partnership & Collaboration",
    desc: "Join our network of NGOs, UN agencies, government institutions, and development partners working for peace in Somalia.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Donate & Support",
    desc: "Fund our field operations, peacebuilding programmes, and humanitarian access initiatives in hard-to-reach areas.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: "Media & Press",
    desc: "Access field reports, organizational profiles, and media resources. Request interviews, data, or field access.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    subject: "",
    enquiryType: "",
    message: "",
  });
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [apiError, setApiError] = useState<string>("");

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.email.trim()) e.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.enquiryType) e.enquiryType = "Please select an enquiry type.";
    if (!form.message.trim()) e.message = "Please include a message.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (apiError) {
      setApiError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setFormState("loading");
    setApiError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const data = await response.json();
      if (!data.success) {
        throw new Error("Server returned an error");
      }

      setFormState("success");
    } catch (error) {
      console.error("Submission error:", error);
      setApiError(
        error instanceof Error
          ? error.message
          : "An error occurred while sending your message. Please try again."
      );
      setFormState("error");
    }
  };

  const resetForm = () => {
    setFormState("idle");
    setForm({
      fullName: "",
      organization: "",
      email: "",
      phone: "",
      subject: "",
      enquiryType: "",
      message: "",
    });
    setErrors({});
    setApiError("");
  };

  const inputBase =
    "w-full bg-white border border-gray-200 px-4 py-3 text-[13px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#09145c] focus:ring-1 focus:ring-[#09145c] transition-colors duration-150";

  return (
    <section id="contact" className="w-full bg-white">

      {/* ── SECTION HEADER ── */}
      <div className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10">
          <div className="flex items-start gap-4">
            <div className="w-1 h-14 bg-[#09145c] flex-shrink-0 mt-1" />
            <div>
              <p className="text-[#09145c] text-[10px] font-black tracking-[0.35em] uppercase mb-1">
                Contact Us
              </p>
              <h2
                className="text-[#09145c] text-3xl md:text-4xl font-extrabold leading-tight"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Get in Touch
              </h2>
              <p className="text-gray-500 text-[13px] mt-2 max-w-xl leading-relaxed">
                Reach out for partnerships, donations, media enquiries, or general information about
                our work across Somalia.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── ENGAGEMENT STRIPS ── */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
            {ENGAGEMENT_AREAS.map((a) => (
              <div key={a.title} className="flex items-start gap-4 py-7 px-4 first:pl-0 last:pr-0 hover:bg-gray-50 transition-colors duration-150 group">
                <div className="w-9 h-9 bg-[#09145c]/8 flex items-center justify-center text-[#09145c] flex-shrink-0 group-hover:bg-[#09145c] group-hover:text-white transition-colors duration-200">
                  {a.icon}
                </div>
                <div>
                  <p className="text-[#09145c] text-[11px] font-black uppercase tracking-[0.12em] mb-1">{a.title}</p>
                  <p className="text-gray-500 text-[12px] leading-[1.7]">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14">
        <div className="grid lg:grid-cols-[1fr_340px] gap-12">

          {/* LEFT — Form */}
          <div>
            {formState === "success" ? (
              <div className="border border-gray-200 p-10 flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-green-50 flex items-center justify-center mb-5">
                  <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p
                  className="text-[#09145c] text-xl font-extrabold mb-2"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  Message Received
                </p>
                <p className="text-gray-500 text-[13px] leading-relaxed max-w-sm mb-6">
                  Thank you for contacting Peace Anchor Network. We will review your message and
                  respond within 2–3 business days.
                </p>
                <button
                  onClick={resetForm}
                  className="bg-[#09145c] text-white text-[11px] font-black uppercase tracking-[0.14em] px-6 py-2.5 hover:bg-[#0d1e85] transition-colors duration-150"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <p className="text-[10px] font-black tracking-[0.32em] uppercase text-[#09145c] mb-6 pb-3 border-b border-gray-100">
                  Contact Form
                </p>

                {/* API Error Alert */}
                {formState === "error" && apiError && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <p className="text-red-800 text-[13px] font-semibold">Error Sending Message</p>
                        <p className="text-red-700 text-[12px] mt-1">{apiError}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Row 1 */}
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`${inputBase} ${errors.fullName ? "border-red-400 ring-1 ring-red-400" : ""}`}
                    />
                    {errors.fullName && <p className="text-red-500 text-[11px] mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
                      Organization
                    </label>
                    <input
                      type="text"
                      name="organization"
                      value={form.organization}
                      onChange={handleChange}
                      placeholder="Your organization (optional)"
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@organization.org"
                      className={`${inputBase} ${errors.email ? "border-red-400 ring-1 ring-red-400" : ""}`}
                    />
                    {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+254 700 000 000"
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
                      Enquiry Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="enquiryType"
                      value={form.enquiryType}
                      onChange={handleChange}
                      className={`${inputBase} ${errors.enquiryType ? "border-red-400 ring-1 ring-red-400" : ""}`}
                    >
                      <option value="">Select enquiry type</option>
                      {ENQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {errors.enquiryType && <p className="text-red-500 text-[11px] mt-1">{errors.enquiryType}</p>}
                  </div>
                  <div>
                    <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Brief subject line"
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Please describe your enquiry, proposed collaboration, or how you wish to engage with PAN..."
                    className={`${inputBase} resize-none ${errors.message ? "border-red-400 ring-1 ring-red-400" : ""}`}
                  />
                  {errors.message && <p className="text-red-500 text-[11px] mt-1">{errors.message}</p>}
                </div>

                {/* Submit */}
                <div className="flex items-center justify-between">
                  <p className="text-gray-400 text-[11px]">
                    <span className="text-red-500">*</span> Required fields
                  </p>
                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="inline-flex items-center gap-2 bg-[#09145c] text-white text-[11px] font-black uppercase tracking-[0.14em] px-7 py-3 hover:bg-[#0d1e85] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150"
                  >
                    {formState === "loading" ? (
                      <>
                        <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT — Contact info sidebar */}
          <div className="space-y-5">

            {/* Contact details */}
            <div className="border border-gray-200">
              <div className="bg-[#09145c] px-5 py-3">
                <p className="text-white text-[10px] font-black tracking-[0.3em] uppercase">Contact Information</p>
              </div>
              <div className="divide-y divide-gray-100">
                {CONTACT_INFO.map((c) => (
                  <div key={c.label} className="flex items-start gap-4 px-5 py-4">
                    <div className="w-8 h-8 bg-[#09145c]/8 flex items-center justify-center text-[#09145c] flex-shrink-0">
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-black tracking-[0.2em] uppercase text-gray-400 mb-0.5">
                        {c.label}
                      </p>
                      {c.href ? (
                        <a href={c.href} className="text-[13px] text-[#09145c] font-semibold hover:underline">
                          {c.value}
                        </a>
                      ) : (
                        <p className="text-[13px] text-gray-700 font-medium">{c.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Response commitment */}
            <div className="border border-gray-200 bg-gray-50 p-5">
              <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase mb-3">Response Commitment</p>
              <div className="space-y-2">
                {[
                  { type: "General Enquiries", time: "2–3 business days" },
                  { type: "Partnership Requests", time: "1–3 business days" },
                  { type: "Media & Press", time: "24–48 hours" },
                  { type: "Urgent Field Issues", time: "Same day" },
                ].map((r) => (
                  <div key={r.type} className="flex items-center justify-between">
                    <span className="text-[12px] text-gray-600">{r.type}</span>
                    <span className="text-[11px] font-bold text-[#09145c] bg-[#09145c]/8 px-2 py-0.5">{r.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Principles note */}
            <div className="border-l-4 border-[#09145c] bg-[#09145c]/4 p-5">
              <p className="text-[10px] font-black tracking-[0.2em] uppercase text-[#09145c] mb-1.5">
                Our Principles
              </p>
              <p className="text-gray-600 text-[12px] leading-relaxed">
                All communications with PAN are handled with strict confidentiality.
                We operate under principles of neutrality, accountability, and Do No Harm.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}