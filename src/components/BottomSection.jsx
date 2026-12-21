import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Phone,
  Mail,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Check,
  MapPin,
  ArrowUp,
} from "lucide-react";
import { businessData } from "../data/business";
import logoWhite from "../assets/logo-white.png";

export function Process() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-20 md:py-24 bg-surface-base border-b border-line">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink tracking-[-0.03em] leading-[1.1] mb-3">
            How We Build <span className="text-wine">Your Project</span>
          </h2>
          <p className="text-base sm:text-lg text-ink-secondary">
            Clear communication, reinforced groundwork, and dependable scheduling from first visit to final cleanup.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {businessData.process.map((step, idx) => (
            <motion.div
              key={step.title}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-surface-pure rounded-xl border border-line p-6 shadow-stone flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-lg bg-wine text-white font-display font-bold text-sm flex items-center justify-center mb-5">
                  {idx + 1}
                </div>
                <h3 className="font-display text-lg font-bold text-ink mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-20 md:py-28 bg-surface-pure border-b border-line">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Dual Authentic Photo Composition: Structural Groundwork + Finished Stone */}
          <motion.div
            whileHover={reduceMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-6 min-w-0 grid grid-cols-12 gap-4 items-end"
          >
            <div className="col-span-7">
              <div className="aspect-[3/4] rounded-xl overflow-hidden border border-line shadow-stone-lg bg-surface-muted">
                <img
                  src="/media/projects/walkway-01.jpg"
                  alt="Finished limestone retaining wall and flagstone walkway by Johnson and Johnson"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="col-span-5 space-y-4">
              <div className="bg-wine text-white p-4 sm:p-5 rounded-xl shadow-wine">
                <p className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
                  Solid Below.
                </p>
                <p className="text-xs sm:text-sm text-white/85 mt-1">
                  Rebar footings &amp; clean stone courses built to hold for decades.
                </p>
              </div>
              <div className="aspect-square rounded-xl overflow-hidden border border-line shadow-stone bg-surface-muted">
                <img
                  src="/media/projects/prep-01.jpg"
                  alt="Steel rebar and structural groundwork prepared before pouring concrete and stone"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Editorial Company Truth */}
          <div className="lg:col-span-6 min-w-0 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-[-0.03em] leading-[1.1]">
              {businessData.shortName}{" "}
              <span className="text-wine block text-2xl sm:text-3xl mt-1">
                {businessData.subtitle}
              </span>
            </h2>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              Serving homeowners across {businessData.location}, we specialize in structural retaining walls, custom stone mailboxes, outdoor kitchens, firepits, columns, walkways, patios, and flower beds.
            </p>

            <p className="text-base text-ink-secondary leading-relaxed">
              Great stonework starts beneath the surface. From steel-reinforced concrete footings and gravel drainage channels to hand-dressed Texas limestone and brick coping, our crew builds every project with structural integrity.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {businessData.whyChooseUs.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-surface-base border border-line text-sm font-semibold text-ink"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-surface-tint text-wine border border-line-wine flex items-center justify-center flex-shrink-0">
                    <Check size={12} strokeWidth={2.8} />
                  </span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const SERVICE_OPTIONS = businessData.services.map((s) => s.title);

export function Contact({ initialProject, initialNote }) {
  const [formData, setFormData] = useState(() => ({
    name: "",
    phone: "",
    email: "",
    project: initialProject || SERVICE_OPTIONS[0],
    message: initialNote || "",
  }));
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/5931b8350fa72d4b521f16c910559c9d",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `New Estimate Request from ${formData.name} - ${businessData.shortName}`,
            _template: "table",
            _captcha: "false",
            Nombre: formData.name,
            Telefono: formData.phone,
            Email: formData.email || "Not provided",
            Tipo_Proyecto: formData.project,
            Mensaje: formData.message || "No additional notes",
          }),
        }
      );

      const data = await response.json();

      if (
        response.ok &&
        (data.success === "true" || data.success === true || response.status === 200)
      ) {
        setStatus("success");
        setFormData({
          name: "",
          phone: "",
          email: "",
          project: SERVICE_OPTIONS[0],
          message: "",
        });
      } else if (
        data.message &&
        data.message.toLowerCase().includes("activation")
      ) {
        setStatus("needs-activation");
      } else {
        setStatus("error");
        setErrorMessage(
          data.message || "We could not send your request right now."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Connection issue while sending. Please call or message us on WhatsApp directly."
      );
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-surface-muted">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Direct Contact Column */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-[-0.03em] leading-[1.1] mb-4">
                Request Your <span className="text-wine">Free Estimate</span>
              </h2>
              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
                Call us directly, send a WhatsApp message with photos of your yard, or fill out the project form for a free on-site consultation.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={businessData.phoneHref}
                className="flex items-center gap-4 p-4 rounded-xl bg-surface-pure border border-line hover:border-wine shadow-stone transition-colors group"
              >
                <span className="w-12 h-12 rounded-lg bg-wine text-white flex items-center justify-center flex-shrink-0 group-hover:bg-wine-dark transition-colors">
                  <Phone size={21} />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-ink-muted">
                    Call or Text Directly
                  </span>
                  <span className="font-display text-lg sm:text-xl font-extrabold text-ink group-hover:text-wine transition-colors">
                    {businessData.phone}
                  </span>
                </div>
              </a>

              <a
                href={businessData.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-surface-pure border border-line hover:border-wine shadow-stone transition-colors group"
              >
                <span className="w-12 h-12 rounded-lg bg-surface-tint text-wine border border-line-wine flex items-center justify-center flex-shrink-0 group-hover:bg-wine group-hover:text-white transition-colors">
                  <MessageSquare size={21} />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-ink-muted">
                    WhatsApp Fast Quote
                  </span>
                  <span className="font-display text-base sm:text-lg font-bold text-ink group-hover:text-wine transition-colors">
                    Message {businessData.phone}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${businessData.email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-surface-pure border border-line hover:border-wine shadow-stone transition-colors group"
              >
                <span className="w-12 h-12 rounded-lg bg-surface-tint text-wine border border-line-wine flex items-center justify-center flex-shrink-0 group-hover:bg-wine group-hover:text-white transition-colors">
                  <Mail size={21} />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-ink-muted">
                    Email Address
                  </span>
                  <span className="font-semibold text-sm sm:text-base text-ink group-hover:text-wine transition-colors break-all">
                    {businessData.email}
                  </span>
                </div>
              </a>
            </div>

            <div className="p-4 rounded-xl bg-surface-tint border border-line-wine flex items-center gap-3 text-sm text-ink">
              <MapPin size={18} className="text-wine flex-shrink-0" />
              <span>
                Serving residential properties across{" "}
                <strong className="font-bold">{businessData.location}</strong>
              </span>
            </div>
          </div>

          {/* Right Integrated Light + Wine Red Form */}
          <div className="lg:col-span-7 min-w-0">
            <div className="bg-surface-pure rounded-xl border border-line shadow-stone-lg p-6 sm:p-8 md:p-10 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-wine" />

              {status === "success" ? (
                <div className="py-10 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <CheckCircle2 size={34} />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-ink">
                    Estimate Request Sent
                  </h3>
                  <p className="text-ink-secondary text-base max-w-md mx-auto">
                    Thank you! We received your project details at{" "}
                    <strong className="text-ink">{businessData.email}</strong>{" "}
                    and will reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 inline-flex items-center justify-center bg-wine hover:bg-wine-dark text-white font-bold px-6 py-3 rounded-lg text-sm transition-colors"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : status === "needs-activation" ? (
                <div className="py-10 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                    <AlertCircle size={34} />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-ink">
                    Form Activation Sent
                  </h3>
                  <p className="text-ink-secondary text-sm sm:text-base max-w-md mx-auto">
                    Please click the one-time confirmation button sent to{" "}
                    <strong className="text-ink">{businessData.email}</strong>{" "}
                    to activate direct inbox delivery.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 inline-flex items-center justify-center bg-wine hover:bg-wine-dark text-white font-bold px-6 py-3 rounded-lg text-sm transition-colors"
                  >
                    Back to Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                    Project Details
                  </h3>

                  {status === "error" && (
                    <div
                      role="alert"
                      className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 flex items-start gap-3 text-sm"
                    >
                      <AlertCircle size={18} className="flex-shrink-0 mt-0.5 text-wine" />
                      <div>
                        <p className="font-bold">Unable to submit form</p>
                        <p className="mt-0.5">{errorMessage}</p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="block text-sm font-bold text-ink">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Michael Carter"
                        className="w-full px-4 py-3 rounded-lg bg-surface-base border border-line-strong text-ink placeholder:text-ink-muted focus:bg-surface-pure focus:border-wine outline-none transition-colors text-sm sm:text-base"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="block text-sm font-bold text-ink">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(512) 555-0194"
                        className="w-full px-4 py-3 rounded-lg bg-surface-base border border-line-strong text-ink placeholder:text-ink-muted focus:bg-surface-pure focus:border-wine outline-none transition-colors text-sm sm:text-base"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block text-sm font-bold text-ink">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-lg bg-surface-base border border-line-strong text-ink placeholder:text-ink-muted focus:bg-surface-pure focus:border-wine outline-none transition-colors text-sm sm:text-base"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="project" className="block text-sm font-bold text-ink">
                        Service Needed *
                      </label>
                      <select
                        id="project"
                        name="project"
                        value={formData.project}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-surface-base border border-line-strong text-ink focus:bg-surface-pure focus:border-wine outline-none transition-colors text-sm sm:text-base"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-sm font-bold text-ink">
                      Project Description
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Approximate dimensions, slope or yard area, and desired stone style..."
                      className="w-full px-4 py-3 rounded-lg bg-surface-base border border-line-strong text-ink placeholder:text-ink-muted focus:bg-surface-pure focus:border-wine outline-none transition-colors resize-y text-sm sm:text-base"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-wine hover:bg-wine-dark active:scale-[0.99] disabled:opacity-60 text-white font-bold py-4 px-6 rounded-lg transition-all shadow-wine text-base flex items-center justify-center gap-2"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        <span>Sending Estimate Request...</span>
                      </>
                    ) : (
                      <span>Request Free Estimate</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-wine text-white border-t border-wine-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column matching Official Wine-Red Business Card */}
          <div className="md:col-span-5 space-y-5">
            <a href="#home" className="inline-block">
              <img
                src={logoWhite}
                alt={businessData.businessName}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-white/85 leading-relaxed max-w-sm">
              Stone walls, mailboxes, patios, firepits &amp; outdoor fireplaces, stone columns, walkways, outdoor kitchens, flower beds, and all types of custom stonework.
            </p>
            <div className="flex items-center gap-3">
              {businessData.facebook && (
                <a
                  href={businessData.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-lg bg-white/12 hover:bg-white hover:text-wine border border-white/20 flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              )}
              {businessData.instagram && (
                <a
                  href={businessData.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-lg bg-white/12 hover:bg-white hover:text-wine border border-white/20 flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Core Specialties Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Stonework Specialties
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-white/85">
              <li><a href="#services" className="hover:text-white hover:underline">Stone Walls</a></li>
              <li><a href="#services" className="hover:text-white hover:underline">Mailboxes</a></li>
              <li><a href="#services" className="hover:text-white hover:underline">Patios</a></li>
              <li><a href="#services" className="hover:text-white hover:underline">Firepits &amp; Fireplaces</a></li>
              <li><a href="#services" className="hover:text-white hover:underline">Stone Columns</a></li>
              <li><a href="#services" className="hover:text-white hover:underline">Walkways</a></li>
              <li><a href="#services" className="hover:text-white hover:underline">Outdoor Kitchens</a></li>
              <li><a href="#services" className="hover:text-white hover:underline">Flower Beds</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Direct Contact
            </h3>
            <a
              href={businessData.phoneHref}
              className="flex items-center gap-2.5 text-base font-extrabold text-white hover:underline"
            >
              <Phone size={16} />
              <span>{businessData.phone}</span>
            </a>
            <a
              href={`mailto:${businessData.email}`}
              className="flex items-center gap-2.5 text-sm text-white/85 hover:text-white break-all"
            >
              <Mail size={15} className="flex-shrink-0" />
              <span>{businessData.email}</span>
            </a>
            <p className="flex items-center gap-2.5 text-sm text-white/85 pt-1">
              <MapPin size={15} className="flex-shrink-0" />
              <span>{businessData.location}</span>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80">
          <p className="text-center sm:text-left">
            &copy; {year} {businessData.businessName} All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-bold text-white hover:underline"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
