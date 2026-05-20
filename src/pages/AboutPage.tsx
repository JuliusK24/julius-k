/**
 * About Page – Full professional story
 * Storywriter Agent: Authentic, honest, no exaggeration.
 */

import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { PageHero, GlowCard, ScrollRevealText } from '../components/SharedUI';
import { useSEO } from '../hooks/useSEO';

const timeline = [
  { year: '2024', title: 'Beginn der Ausbildung', description: 'Start als Fachinformatiker für Systemintegration in einem IT-Consulting-Unternehmen. Erste Berührungspunkte mit Enterprise-Infrastruktur.' },
  { year: '2025', title: 'Vertiefung & Spezialisierung', description: 'Intensiver Fokus auf Netzwerktechnik (CCNA-Vorbereitung) und erste eigene Container-Projekte im Homelab. Wachsendes Interesse an KI-Integration.' },
  { year: '2026', title: 'Portfolio & Zertifizierung', description: 'Aufbau dieses Portfolios als Dokumentation meiner Lernreise. Aktive Vorbereitung auf die CCNA-Zertifizierung und Vertiefung in Kubernetes.' },
];

const values = [
  { title: 'Ehrlichkeit', description: 'Ich zeige, was ich wirklich kann und was ich noch lerne. Kein Übertreiben, kein Blenden.' },
  { title: 'Hands-On', description: 'Theorie allein reicht nicht. Jede Technologie, die ich lerne, wird in einem praktischen Projekt angewendet.' },
  { title: 'Zukunftsorientierung', description: 'Container, Cloud, KI – ich investiere meine Zeit in Technologien, die morgen gebraucht werden.' },
];

export default function AboutPage() {
  useSEO({ title: 'Über Mich', description: 'Die ehrliche Geschichte meiner Lernreise als Fachinformatiker für Systemintegration.' });
  return (
    <>
      <PageHero
        label="Über Mich"
        title="Die"
        titleBold="Geschichte."
        subtitle="Authentisch. Keine aufgeblähten Buzzwords. Einfach der ehrliche Stand meiner Lernreise."
      />

      {/* ── Portrait + Intro ── */}
      <section className="max-w-[1200px] mx-auto px-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border border-black/5">
              <img src="/images/julius-portrait.jpeg" alt="Julius Kampmann" className="w-full h-full object-cover" />
            </div>
          </motion.div>
          <div className="md:col-span-7">
            <ScrollRevealText
              text="Ich bin Julius – Fachinformatiker in Ausbildung, stationiert in einem IT-Consulting-Haus. Mein Alltag besteht aus Support, Infrastruktur und dem ständigen Drang, Dinge zu verstehen, die über den Tellerrand hinausgehen."
              className="text-[clamp(20px,3vw,32px)] leading-[1.4] font-display font-light tracking-tight mb-10"
            />
          </div>
        </div>
      </section>

      {/* ── Scroll Statement ── */}
      <section className="max-w-[1100px] mx-auto px-8 pb-32">
        <ScrollRevealText
          text="Ich glaube nicht an Abkürzungen. Jede Technologie, die ich hier zeige, habe ich selbst aufgesetzt, konfiguriert und dabei Fehler gemacht, aus denen ich gelernt habe."
          className="text-[clamp(24px,4vw,48px)] leading-[1.3] font-display font-light tracking-tight text-slate-900"
        />
      </section>

      {/* ── Timeline ── */}
      <section className="max-w-[1200px] mx-auto px-8 pb-32">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16">
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-blue-600">Werdegang</span>
          <h2 className="text-[clamp(32px,5vw,60px)] leading-[1] font-display font-light tracking-tight mt-4">
            Mein <span className="font-black">Weg.</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {timeline.map((item, i) => (
            <GlowCard key={i} delay={i * 0.1}>
              <div className="p-10 md:p-14 flex flex-col md:flex-row gap-8 md:gap-16 items-start">
                <span className="text-[48px] md:text-[64px] font-display font-black text-slate-200 leading-none shrink-0">{item.year}</span>
                <div>
                  <h3 className="text-xl font-display font-bold tracking-tight mb-3">{item.title}</h3>
                  <p className="font-sans text-[14px] leading-relaxed text-slate-500">{item.description}</p>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* ── Values ── */}
      <section className="max-w-[1200px] mx-auto px-8 pb-40">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16">
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-blue-600">Prinzipien</span>
          <h2 className="text-[clamp(32px,5vw,60px)] leading-[1] font-display font-light tracking-tight mt-4">
            Woran ich <span className="font-black">glaube.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((val, i) => (
            <GlowCard key={i} delay={i * 0.1}>
              <div className="p-10">
                <h3 className="text-xl font-display font-bold tracking-tight mb-3">{val.title}</h3>
                <p className="font-sans text-[13px] leading-relaxed text-slate-500">{val.description}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>
    </>
  );
}
