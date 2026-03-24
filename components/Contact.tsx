import React, { useState } from 'react';
import { submitToSheets } from '../services/sheetsService';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    setSubmitting(true);
    await submitToSheets({
      ...form,
      source: 'contact',
      timestamp: new Date().toISOString(),
    });
    setSubmitting(false);
    setSubmitted(true);
    setForm({ name: '', phone: '', email: '', message: '' });

    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative bg-dark-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-brand text-sm font-semibold tracking-widest uppercase">კონტაქტი</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
            დაგვიკავშირდით <span className="text-gradient">დღესვე</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="reveal-left">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-muted mb-2">სახელი *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl bg-dark-300 border border-white/10 text-white placeholder-white/30 transition-all duration-300"
                  placeholder="თქვენი სახელი"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">ტელეფონი *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl bg-dark-300 border border-white/10 text-white placeholder-white/30 transition-all duration-300"
                  placeholder="+995 5XX XXX XXX"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">ელ-ფოსტა</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl bg-dark-300 border border-white/10 text-white placeholder-white/30 transition-all duration-300"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">შეტყობინება</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl bg-dark-300 border border-white/10 text-white placeholder-white/30 transition-all duration-300 resize-none"
                  placeholder="თქვენი შეტყობინება..."
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-brand text-white font-semibold rounded-xl transition-all duration-500 hover:bg-brand-light orange-glow-hover disabled:opacity-50"
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    იგზავნება...
                  </span>
                ) : submitted ? (
                  'გაიგზავნა წარმატებით!'
                ) : (
                  'გაგზავნა'
                )}
              </button>
            </form>
          </div>

          {/* Map + Info */}
          <div className="reveal-right space-y-6">
            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-white/10 h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2978.534693!2d44.8015!3d41.6938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sTbilisi%2C+Georgia!5e0!3m2!1sen!2s!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mardieli Group Location"
              />
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-300 border border-white/5 hover:border-brand/20 transition-colors">
                <div className="w-11 h-11 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-muted">ტელეფონი</div>
                  <a href="tel:+995555123456" className="text-white hover:text-brand transition-colors">
                    +995 555 123 456
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-300 border border-white/5 hover:border-brand/20 transition-colors">
                <div className="w-11 h-11 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-muted">ელ-ფოსტა</div>
                  <a href="mailto:info@mardieli.ge" className="text-white hover:text-brand transition-colors">
                    info@mardieli.ge
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-300 border border-white/5 hover:border-brand/20 transition-colors">
                <div className="w-11 h-11 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-muted">მისამართი</div>
                  <span className="text-white">თბილისი, საქართველო</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
