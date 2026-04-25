"use client";

import { useState } from "react";
import Image from "next/image";

const contactDetails = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    label: "Email Us",
    value: "info@peaceanchor.org",
    href: "mailto:info@peaceanchor.org",
    description: "We respond within 24 hours",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
    label: "Call Us",
    value:(
      <>
      +252 616 620 768 <br /> +254 703 469 944
      </>
    ),
    href: "tel:+252616620768",
    description: "Mon–Fri, 8 AM – 5 PM EAT",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    label: "Where We Are",
    value: "Somalia",
    href: "#",
    description: "Nationwide Operations",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Replace with your actual form submission logic / API call
    await new Promise((res) => setTimeout(res, 1500));
    setStatus("sent");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section id="contact" className="bg-white">
      {/* Hero image banner */}
      <div className="relative w-full h-64 md:h-80 lg:h-96 overflow-hidden">
        <Image
          src="/peace.jpg"
          alt="Community gathering in Somalia"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Warm olive overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a3d2b]/60 via-[#1a3d2b]/40 to-[#1a3d2b]/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">

          <h2
            className="text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Let's Build Peace Together
          </h2>
          <p className="text-white/80 mt-3 max-w-xl text-sm md:text-base font-light">
            Whether you're a partner, donor, volunteer, or community member,
            your voice matters to us.
          </p>
        </div>
      </div>

      {/* Contact cards row */}
      <div className="bg-[#f7faf8] border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {contactDetails.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group flex flex-col items-center text-center gap-3 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#00a650]/30 transition-all duration-200"
            >
              <div className="w-14 h-14 rounded-full bg-[#e8f7ef] flex items-center justify-center text-[#00a650] group-hover:bg-[#00a650] group-hover:text-white transition-colors duration-200">
                {item.icon}
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-1">
                  {item.label}
                </p>
                <p className="text-[#1a3d2b] font-bold text-base group-hover:text-[#00a650] transition-colors">
                  {item.value}
                </p>
                <p className="text-gray-500 text-xs mt-0.5">{item.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Main contact section — image + form */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left: image collage + mission blurb */}
        <div className="flex flex-col gap-6">
          {/* Large image */}
          <div className="relative w-full h-72 md:h-80 rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/anchor.jpg"
              alt="Peace Anchor Network community work"
              fill
              className="object-cover object-center"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a3d2b]/50 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p
                className="text-white text-lg md:text-xl font-bold leading-snug"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                "Peace is not the absence of conflict. It is the presence of
                justice."
              </p>
            </div>
          </div>

          {/* Two smaller images side by side */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-44 rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/outreach.jpg"
                alt="Community outreach"
                fill
                className="object-cover object-top"
                sizes="25vw"
              />
            </div>
            <div className="relative h-44 rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/emp.jpg"
                alt="Youth empowerment"
                fill
                className="object-cover object-center"
                sizes="25vw"
              />
            </div>
          </div>

          {/* Mission note */}
          <div className="bg-[#1a3d2b] text-white rounded-2xl p-6 relative overflow-hidden">
            {/* Decorative anchor shape */}
            <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-[#00a650]/20" />
            <div className="absolute -right-2 -bottom-8 w-20 h-20 rounded-full bg-[#fff200]/10" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-0.5 bg-[#fff200]" />
                <span className="text-[#fff200] text-xs font-bold uppercase tracking-widest">
                  Our Mission
                </span>
              </div>
              <p className="text-white/90 text-sm leading-relaxed">
                Peace Anchor Network is dedicated to fostering reconciliation,
                resilience, and sustainable peace across Somalia through
                community-led peacebuilding programs.
              </p>
            </div>
          </div>
        </div>

        {/* Right: contact form */}
        <div>
          <div className="mb-8">
            <h3
              className="text-[#1a3d2b] text-2xl lg:text-3xl font-bold mb-2"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Send Us a Message
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Have a question, partnership inquiry, or want to support our work?
              Fill in the form and we'll get back to you shortly.
            </p>
          </div>

          {status === "sent" ? (
            <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#e8f7ef] flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-[#00a650]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h4 className="text-[#1a3d2b] font-bold text-xl">
                Message Received!
              </h4>
              <p className="text-gray-500 text-sm max-w-xs">
                Thank you for reaching out. Our team will respond within 24
                hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="name"
                    className="text-xs font-semibold text-[#1a3d2b] uppercase tracking-wide"
                  >
                    Full Name <span className="text-[#00a650]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400
                      focus:outline-none focus:border-[#00a650] focus:ring-2 focus:ring-[#00a650]/20 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold text-[#1a3d2b] uppercase tracking-wide"
                  >
                    Email Address <span className="text-[#00a650]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400
                      focus:outline-none focus:border-[#00a650] focus:ring-2 focus:ring-[#00a650]/20 transition-all"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="subject"
                  className="text-xs font-semibold text-[#1a3d2b] uppercase tracking-wide"
                >
                  Subject <span className="text-[#00a650]">*</span>
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 bg-white
                    focus:outline-none focus:border-[#00a650] focus:ring-2 focus:ring-[#00a650]/20 transition-all appearance-none"
                >
                  <option value="">Select a subject…</option>
                  <option value="partnership">Partnership Inquiry</option>
                  <option value="donation">Donation / Support</option>
                  <option value="volunteer">Volunteering</option>
                  <option value="media">Media & Press</option>
                  <option value="general">General Question</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="text-xs font-semibold text-[#1a3d2b] uppercase tracking-wide"
                >
                  Your Message <span className="text-[#00a650]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help or how you'd like to get involved…"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 resize-none
                    focus:outline-none focus:border-[#00a650] focus:ring-2 focus:ring-[#00a650]/20 transition-all"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="flex items-center justify-center gap-2 bg-[#00a650] text-white font-bold text-sm py-4 rounded-full
                  hover:bg-[#008c44] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed
                  transition-all duration-200 shadow-md hover:shadow-lg mt-1"
              >
                {status === "sending" ? (
                  <>
                    <svg
                      className="w-4 h-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>
                    Send Message
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-400 mt-1">
                By submitting this form you agree to our{" "}
                <a href="/privacy" className="text-[#00a650] hover:underline">
                  Privacy Policy
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}