/**
 * Contact Page – Professional contact form
 * Apple Design Expert: Clean, spacious, trust-building.
 */

import React, { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { PageHero, GlowCard, ScrollRevealText } from '../components/SharedUI';
import { useSEO } from '../hooks/useSEO';

export default function ContactPage() {
  useSEO({ title: 'Kontakt', description: 'Schreib mir – ob Praktikum, Werkstudentenstelle oder fachlicher Austausch.' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fallback until backend is integrated
    const mailtoLink = `mailto:hello@juliuskampmann.de?subject=Kontaktanfrage%20Website&body=Name:%20${encodeURIComponent(formData.name)}%0AEmail:%20${encodeURIComponent(formData.email)}%0A%0ANachricht:%0A${encodeURIComponent(formData.message)}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        label="Kontakt"
        title="Let's"
        titleBold="Connect."
        subtitle="Interesse an einer Zusammenarbeit oder einfach nur Austausch über Technologie? Schreib mir."
      />

      <section className="max-w-[1200px] mx-auto px-8 pb-40">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* ── Contact Info ── */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <ScrollRevealText
                text="Ob Praktikum, Werkstudentenstelle oder einfach fachlicher Austausch – ich freue mich über jede Nachricht."
                className="text-[clamp(18px,2.5vw,26px)] leading-[1.4] font-display font-light tracking-tight mb-12"
              />

              <div className="space-y-8">
                <GlowCard>
                  <div className="p-8 flex items-start gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-blue-600" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-sm font-display font-bold tracking-tight mb-1">E-Mail</h3>
                      <a href="mailto:hello@juliuskampmann.de" className="font-sans text-[13px] text-slate-500 hover:text-blue-600 transition-colors">
                        hello@juliuskampmann.de
                      </a>
                    </div>
                  </div>
                </GlowCard>

                <GlowCard delay={0.1}>
                  <div className="p-8 flex items-start gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-blue-600" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-sm font-display font-bold tracking-tight mb-1">Standort</h3>
                      <p className="font-sans text-[13px] text-slate-500">Deutschland</p>
                    </div>
                  </div>
                </GlowCard>
              </div>
            </motion.div>
          </div>

          {/* ── Contact Form ── */}
          <div className="md:col-span-7">
            <GlowCard delay={0.15}>
              <div className="p-10 md:p-14">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
                      <Send className="w-7 h-7 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-display font-bold tracking-tight mb-3">E-Mail-Client wird geöffnet</h3>
                    <p className="font-sans text-[14px] text-slate-500">
                      Da das Formular-Backend noch in Arbeit ist, öffnet sich dein E-Mail-Programm mit deinen vorgefertigten Daten.
                      Falls nicht, sende mir gerne direkt eine Mail an <a href="mailto:hello@juliuskampmann.de" className="text-blue-500 hover:underline">hello@juliuskampmann.de</a>.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div>
                      <label htmlFor="contact-name" className="block text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-transparent border-b-2 border-slate-200 focus:border-blue-600 outline-none py-3 font-sans text-[15px] text-slate-900 transition-colors placeholder:text-slate-300"
                        placeholder="Dein Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">E-Mail</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-transparent border-b-2 border-slate-200 focus:border-blue-600 outline-none py-3 font-sans text-[15px] text-slate-900 transition-colors placeholder:text-slate-300"
                        placeholder="deine@email.de"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">Nachricht</label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        className="w-full bg-transparent border-b-2 border-slate-200 focus:border-blue-600 outline-none py-3 font-sans text-[15px] text-slate-900 transition-colors resize-none placeholder:text-slate-300"
                        placeholder="Wie kann ich dir helfen?"
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-slate-900 text-white py-4 rounded-full text-[11px] font-sans font-bold uppercase tracking-[0.2em] shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-colors"
                    >
                      Nachricht senden
                    </motion.button>
                  </form>
                )}
              </div>
            </GlowCard>
          </div>
        </div>
      </section>
    </>
  );
}
