"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

const services = [
  "Residential Interior",
  "Commercial Design",
  "Office Space",
  "3D Visualisation",
  "Renovation Planning",
  "Custom Furniture",
  "Design Consultation Only",
  "Not Sure Yet",
];
const budgets = [
  "Under £15,000",
  "£15,000 – £30,000",
  "£30,000 – £60,000",
  "£60,000 – £100,000",
  "£100,000+",
  "Prefer not to say",
];

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const inputBase =
    "w-full font-sans text-[14px] font-light text-charcoal bg-transparent border-b py-3.5 pr-4 outline-none transition-all duration-300 placeholder:text-stone/50 rounded-none";
  const labelBase =
    "block font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-stone mb-2";

  return (
    <div className="bg-warm-white p-6 sm:p-10 lg:p-14 border border-taupe">
      {submitted ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center mb-6">
            <span className="text-gold text-2xl">✓</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-light text-charcoal mb-3">
            Message Sent
          </h3>
          <p className="font-sans text-[14px] font-light text-stone max-w-xs leading-[1.8]">
            One of our designers will be in touch within 24 hours.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: "",
                email: "",
                phone: "",
                service: "",
                budget: "",
                message: "",
              });
            }}
            className="mt-8 font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-gold border-b border-gold pb-0.5 hover:text-charcoal hover:border-charcoal transition-colors bg-transparent border-t-0 border-l-0 border-r-0 cursor-pointer"
          >
            Send Another
          </button>
        </div>
      ) : (
        <>
          <h2 className="font-serif text-[24px] sm:text-[28px] font-light text-charcoal mb-2">
            Start the Conversation
          </h2>
          <p className="font-sans text-[13px] font-light text-stone mb-8 sm:mb-10 leading-[1.8]">
            Fill in your details for a free 30-minute discovery call.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              <div>
                <label className={labelBase}>Full Name *</label>
                <input
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  placeholder="Elena Mercer"
                  className={`${inputBase} ${focused === "name" ? "border-gold" : "border-taupe"}`}
                />
              </div>
              <div>
                <label className={labelBase}>Email Address *</label>
                <input
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  placeholder="you@example.com"
                  className={`${inputBase} ${focused === "email" ? "border-gold" : "border-taupe"}`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              <div>
                <label className={labelBase}>Phone Number</label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  onFocus={() => setFocused("phone")}
                  onBlur={() => setFocused(null)}
                  placeholder="+44 20 0000 0000"
                  className={`${inputBase} ${focused === "phone" ? "border-gold" : "border-taupe"}`}
                />
              </div>
              <div>
                <label className={labelBase}>Service Interested In *</label>
                <select
                  name="service"
                  required
                  value={form.service}
                  onChange={handleChange}
                  onFocus={() => setFocused("service")}
                  onBlur={() => setFocused(null)}
                  className={`${inputBase} cursor-pointer appearance-none ${focused === "service" ? "border-gold" : "border-taupe"} ${!form.service ? "text-stone/50" : ""}`}
                >
                  <option value="" disabled>
                    Select a service…
                  </option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={labelBase}>Approximate Budget</label>
              <div className="flex flex-wrap gap-2 sm:gap-3 mt-1">
                {budgets.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setForm({ ...form, budget: b })}
                    className={`font-sans text-[11px] font-normal tracking-[0.1em] px-3 sm:px-4 py-2 border transition-all duration-200 cursor-pointer ${form.budget === b ? "border-gold text-gold bg-gold/5" : "border-taupe text-stone hover:border-stone"}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelBase}>Tell Us About Your Project *</label>
              <textarea
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                placeholder="Describe your space, your vision…"
                className={`${inputBase} resize-none border ${focused === "message" ? "border-gold" : "border-taupe"}`}
              />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pt-1">
              <p className="font-sans text-[11px] font-light text-stone/60 max-w-xs leading-[1.6]">
                By submitting you agree to our{" "}
                <a
                  href="#"
                  className="text-stone underline hover:text-charcoal transition-colors"
                >
                  Privacy Policy
                </a>
                .
              </p>
              <button
                type="submit"
                className="w-full sm:w-auto shrink-0 font-sans text-[12px] font-medium tracking-[0.2em] uppercase bg-charcoal text-warm-white border border-charcoal px-8 sm:px-10 py-4 hover:bg-transparent hover:text-charcoal transition-all duration-300 cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
