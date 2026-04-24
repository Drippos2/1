import React, { useState } from "react";
import { toast } from "sonner";
import { Phone, Mail, MapPin } from "lucide-react";
import { api, formatApiError } from "@/lib/api";
import { useLang } from "@/contexts/LangContext";

export default function ContactSection() {
  const { lang, tr } = useLang();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/contact", { ...form, language: lang });
      toast.success(tr("contact.sent"));
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section bg-[var(--bg-dark)]">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="overline mb-5">{tr("contact.overline")}</div>
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            {tr("contact.title")}
          </h2>

          <div className="mt-12 space-y-6 text-white/80">
            <a href="tel:+421949334341" className="flex items-center gap-4 hover:text-white" data-testid="contact-phone">
              <Phone size={18} className="text-[color:var(--primary)]" />
              <span className="font-display text-xl">+421 949 334 341</span>
            </a>
            <a href="mailto:info@penzion-strba.sk" className="flex items-center gap-4 hover:text-white" data-testid="contact-email">
              <Mail size={18} className="text-[color:var(--primary)]" />
              <span className="font-display text-xl">info@penzion-strba.sk</span>
            </a>
            <div className="flex items-start gap-4">
              <MapPin size={18} className="text-[color:var(--primary)] mt-1" />
              <div>
                <div className="font-display text-lg">Horská 1130/31</div>
                <div className="text-white/60 text-sm">059 41 Tatranská Štrba</div>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-7 glass-dark p-6 md:p-10 space-y-5" data-testid="contact-form">
          <div className="grid md:grid-cols-2 gap-5">
            <input
              className="input-dark"
              name="name"
              placeholder={tr("contact.name")}
              value={form.name}
              onChange={onChange}
              required
              data-testid="contact-name"
            />
            <input
              className="input-dark"
              name="email"
              type="email"
              placeholder={tr("contact.email")}
              value={form.email}
              onChange={onChange}
              required
              data-testid="contact-email-input"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <input
              className="input-dark"
              name="phone"
              placeholder={tr("contact.phone")}
              value={form.phone}
              onChange={onChange}
              data-testid="contact-phone-input"
            />
            <input
              className="input-dark"
              name="subject"
              placeholder={tr("contact.subject")}
              value={form.subject}
              onChange={onChange}
              data-testid="contact-subject"
            />
          </div>
          <textarea
            className="input-dark min-h-[160px] resize-y"
            name="message"
            placeholder={tr("contact.message")}
            value={form.message}
            onChange={onChange}
            required
            data-testid="contact-message"
          />
          <button
            type="submit"
            disabled={loading}
            data-testid="contact-submit"
            className="btn-primary disabled:opacity-60"
          >
            {loading ? "..." : tr("contact.send")}
          </button>
        </form>
      </div>
    </section>
  );
}
