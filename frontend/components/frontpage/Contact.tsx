"use client";

import { useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const ENQUIRY_TYPES = [
  "General Enquiry", "Partnership & Collaboration", "Donation & Support",
  "Media & Press", "Programme Information", "Volunteer Opportunities", "Other",
];

const CONTACT_INFO = [
  { label: "Email", value: "info@peaceanchor.org", href: "mailto:info@peaceanchor.org" },
  { label: "Phone", value: "+254 703 469 944", href: "tel:+254703469944" },
  { label: "Location", value: "Somalia (Nationwide Operations)", href: null },
];

const ENGAGEMENT_AREAS = [
  { title: "Partnership & Collaboration", desc: "Join our network of NGOs, UN agencies, government institutions, and development partners working for peace in Somalia." },
  { title: "Donate & Support", desc: "Fund field operations, peacebuilding programmes, and humanitarian access initiatives in hard-to-reach areas." },
  { title: "Media & Press", desc: "Access field reports, organizational profiles, and media resources. Request interviews, data, or field access." },
];

const RESPONSE_TIMES = [
  ["General Enquiries", "2–3 business days"],
  ["Partnership Requests", "1–3 business days"],
  ["Media & Press", "24–48 hours"],
  ["Urgent Field Issues", "Same day"],
];

const EMPTY_FORM = { fullName: "", organization: "", email: "", phone: "", subject: "", enquiryType: "", message: "" };
type FormData = typeof EMPTY_FORM;
type FormState = "idle" | "loading" | "success" | "error";

// ─── PRIMITIVES ───────────────────────────────────────────────────────────────

const inputCls = (err?: string) =>
  `w-full bg-white border px-4 py-3 text-[13px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#09145c] focus:ring-1 focus:ring-[#09145c] transition-colors ${err ? "border-red-400 ring-1 ring-red-400" : "border-gray-200"}`;

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="text-red-500 text-[11px] mt-1">{error}</p>}
    </div>
  );
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function Contact() {
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.email.trim()) e.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.enquiryType) e.enquiryType = "Please select an enquiry type.";
    if (!form.message.trim()) e.message = "Please include a message.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof FormData]) setErrors((p) => ({ ...p, [name]: undefined }));
    if (apiError) setApiError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormState("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!res.ok || !(await res.json()).success) throw new Error("Failed to send message");
      setFormState("success");
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "An error occurred. Please try again.");
      setFormState("error");
    }
  };

  return (
    <section id="contact" className="w-full bg-white">

      {/* HEADER */}
      <div className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10">
          <div className="flex items-start gap-4">
            <div className="w-1 h-14 bg-[#09145c] flex-shrink-0 mt-1" />
            <div>
              <p className="text-[#09145c] text-[10px] font-black tracking-[0.35em] uppercase mb-1">Contact Us</p>
              <h2 className="text-[#09145c] text-3xl md:text-4xl font-extrabold leading-tight" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                Get in Touch
              </h2>
              <p className="text-gray-500 text-[13px] mt-2 max-w-xl leading-relaxed">
                Reach out for partnerships, donations, media enquiries, or general information about our work across Somalia.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ENGAGEMENT STRIPS */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
            {ENGAGEMENT_AREAS.map((a) => (
              <div key={a.title} className="py-7 px-4 first:pl-0 last:pr-0 hover:bg-gray-50 transition-colors group">
                <p className="text-[#09145c] text-[11px] font-black uppercase tracking-[0.12em] mb-1.5">{a.title}</p>
                <p className="text-gray-500 text-[12px] leading-[1.7]">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14">
        <div className="grid lg:grid-cols-[1fr_320px] gap-12">

          {/* FORM */}
          <div>
            {formState === "success" ? (
              <div className="border border-gray-200 p-10 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-green-50 flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-[#09145c] text-xl font-extrabold mb-2" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  Message Received
                </p>
                <p className="text-gray-500 text-[13px] leading-relaxed max-w-sm mb-6">
                  Thank you for contacting Peace Anchor Network. We will review your message and respond within 2–3 business days.
                </p>
                <button
                  onClick={() => { setFormState("idle"); setForm(EMPTY_FORM); setErrors({}); setApiError(""); }}
                  className="bg-[#09145c] text-white text-[11px] font-black uppercase tracking-[0.14em] px-6 py-2.5 hover:bg-[#0d1e85] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <p className="text-[10px] font-black tracking-[0.32em] uppercase text-[#09145c] mb-6 pb-3 border-b border-gray-100">
                  Contact Form
                </p>

                {formState === "error" && apiError && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 flex items-start gap-3">
                    <svg className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-red-700 text-[12px]">{apiError}</p>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Full Name" required error={errors.fullName}>
                      <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Your full name" className={inputCls(errors.fullName)} />
                    </Field>
                    <Field label="Organization">
                      <input type="text" name="organization" value={form.organization} onChange={handleChange} placeholder="Your organization (optional)" className={inputCls()} />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Email Address" required error={errors.email}>
                      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@organization.org" className={inputCls(errors.email)} />
                    </Field>
                    <Field label="Phone Number">
                      <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+254 700 000 000" className={inputCls()} />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Enquiry Type" required error={errors.enquiryType}>
                      <select name="enquiryType" value={form.enquiryType} onChange={handleChange} className={inputCls(errors.enquiryType)}>
                        <option value="">Select enquiry type</option>
                        {ENQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </Field>
                    <Field label="Subject">
                      <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Brief subject line" className={inputCls()} />
                    </Field>
                  </div>

                  <Field label="Message" required error={errors.message}>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={6} placeholder="Describe your enquiry, proposed collaboration, or how you wish to engage with PAN..." className={`${inputCls(errors.message)} resize-none`} />
                  </Field>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <p className="text-gray-400 text-[11px]"><span className="text-red-500">*</span> Required fields</p>
                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="inline-flex items-center gap-2 bg-[#09145c] text-white text-[11px] font-black uppercase tracking-[0.14em] px-7 py-3 hover:bg-[#0d1e85] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                  >
                    {formState === "loading" ? (
                      <>
                        <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending…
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

          {/* SIDEBAR */}
          <aside className="space-y-4">
            <div className="border border-gray-200">
              <div className="bg-[#09145c] px-5 py-3">
                <p className="text-white text-[10px] font-black tracking-[0.3em] uppercase">Contact Information</p>
              </div>
              <div className="divide-y divide-gray-100">
                {CONTACT_INFO.map((c) => (
                  <div key={c.label} className="px-5 py-4">
                    <p className="text-[9px] font-black tracking-[0.2em] uppercase text-gray-400 mb-0.5">{c.label}</p>
                    {c.href
                      ? <a href={c.href} className="text-[13px] text-[#09145c] font-semibold hover:underline">{c.value}</a>
                      : <p className="text-[13px] text-gray-700 font-medium">{c.value}</p>
                    }
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-gray-200 bg-gray-50 p-5">
              <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase mb-3">Response Times</p>
              <div className="space-y-2">
                {RESPONSE_TIMES.map(([type, time]) => (
                  <div key={type} className="flex items-center justify-between gap-4">
                    <span className="text-[12px] text-gray-600">{type}</span>
                    <span className="text-[11px] font-bold text-[#09145c] bg-[#09145c]/8 px-2 py-0.5 flex-shrink-0">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-l-4 border-[#09145c] bg-[#09145c]/4 p-5">
              <p className="text-[10px] font-black tracking-[0.2em] uppercase text-[#09145c] mb-1.5">Confidentiality</p>
              <p className="text-gray-600 text-[12px] leading-relaxed">
                All communications are handled with strict confidentiality. We operate under principles of neutrality, accountability, and Do No Harm.
              </p>
            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}