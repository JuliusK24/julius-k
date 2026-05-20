/**
 * Case Study Page – Rich Project Detail
 * Architecture diagrams, phase breakdown, metrics, gallery.
 */

import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PageHero, GlowCard, ScrollRevealText, ScrollZoomSection } from '../components/SharedUI';
import { useSEO } from '../hooks/useSEO';
import { caseStudies } from '../data/caseStudies';

const themeClasses = {
  blue: {
    primary: 'text-blue-600',
    lightBg: 'bg-blue-50',
    number: 'text-blue-100',
    dot: 'bg-blue-400',
    hoverBorder: 'hover:border-blue-400',
    hoverText: 'hover:text-blue-600'
  },
  emerald: {
    primary: 'text-emerald-600',
    lightBg: 'bg-emerald-50',
    number: 'text-emerald-100',
    dot: 'bg-emerald-400',
    hoverBorder: 'hover:border-emerald-400',
    hoverText: 'hover:text-emerald-600'
  },
  purple: {
    primary: 'text-purple-600',
    lightBg: 'bg-purple-50',
    number: 'text-purple-100',
    dot: 'bg-purple-400',
    hoverBorder: 'hover:border-purple-400',
    hoverText: 'hover:text-purple-600'
  }
};

/* ── Section Header Component ── */
function SectionHeader({ label, title, bold, themePrimary }: { label: string; title: string; bold: string; themePrimary: string }) {
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12">
      <span className={`text-[11px] font-sans font-bold uppercase tracking-[0.3em] ${themePrimary}`}>{label}</span>
      <h2 className="text-[clamp(28px,4vw,48px)] leading-[1.1] font-display font-light tracking-tight mt-4">
        {title} <span className="font-black">{bold}</span>
      </h2>
    </motion.div>
  );
}

/* ── Main Component ── */
export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? caseStudies[slug] : null;

  useSEO({
    title: study ? `${study.title}${study.titleBold}` : 'Projekt nicht gefunden',
    description: study?.subtitle,
  });

  if (!study) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold mb-4">Projekt nicht gefunden</h1>
          <Link to="/work" className="text-blue-600 hover:underline">Zurück zur Übersicht</Link>
        </div>
      </div>
    );
  }

  const t = themeClasses[study.theme] || themeClasses.blue;

  return (
    <>
      <PageHero label={study.label} title={study.title} titleBold={study.titleBold} subtitle={study.subtitle} />

      {/* Back Link */}
      <div className="max-w-[1200px] mx-auto px-8 mb-12">
        <Link to="/work" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em]">Alle Projekte</span>
        </Link>
      </div>

      {/* Hero Image */}
      <section className="max-w-[1200px] mx-auto px-8 pb-24">
        <GlowCard>
          <div className="aspect-[21/9] overflow-hidden">
            <motion.img initial={{ scale: 1.1 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              src={study.heroImage} alt={study.title} className="w-full h-full object-cover" />
          </div>
        </GlowCard>
      </section>

      {/* Challenge – Scroll Reveal */}
      <ScrollZoomSection>
        <section className="max-w-[900px] mx-auto px-8 pb-32">
          <ScrollRevealText text={study.challenge}
            className="text-[clamp(20px,3vw,36px)] leading-[1.4] font-display font-light tracking-tight text-slate-900" />
        </section>
      </ScrollZoomSection>

      {/* Metrics Bar */}
      <section className="max-w-[1200px] mx-auto px-8 pb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {study.metrics.map((m, i) => (
            <GlowCard key={i} delay={i * 0.08}>
              <div className="p-8 text-center">
                <span className="text-[clamp(32px,5vw,56px)] font-display font-black text-slate-900 leading-none">{m.value}</span>
                <p className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mt-3">{m.label}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="max-w-[1200px] mx-auto px-8 pb-32">
        <SectionHeader label="Ansatz" title="Mein" bold="Vorgehen." themePrimary={t.primary} />
        <div className="space-y-4">
          {study.approach.map((p, i) => (
            <GlowCard key={i} delay={i * 0.08}>
              <div className="p-8 md:p-10 flex gap-6 items-start">
                <span className={`text-[28px] font-display font-black leading-none shrink-0 ${t.number}`}>{String(i + 1).padStart(2, '0')}</span>
                <p className="font-sans text-[15px] leading-[1.8] text-slate-600">{p}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* Phases */}
      <section className="max-w-[1200px] mx-auto px-8 pb-32">
        <SectionHeader label="Projektphasen" title="Der" bold="Fahrplan." themePrimary={t.primary} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {study.phases.map((phase, i) => (
            <GlowCard key={i} delay={i * 0.08}>
              <div className="p-8 md:p-10">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[40px] font-display font-black text-slate-100 leading-none">{phase.num}</span>
                  <span className={`text-[10px] font-sans font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full ${t.primary} ${t.lightBg}`}>{phase.duration}</span>
                </div>
                <h3 className="text-lg font-display font-bold tracking-tight mb-2">{phase.title}</h3>
                <p className="font-sans text-[13px] leading-relaxed text-slate-500">{phase.description}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <ScrollZoomSection>
        <section className="max-w-[1200px] mx-auto px-8 pb-32">
          <SectionHeader label="Architektur" title="System" bold="Aufbau." themePrimary={t.primary} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {study.architecture.map((block, i) => (
              <GlowCard key={i} delay={i * 0.1}>
                <div className="p-8 md:p-10">
                  <h3 className={`text-sm font-display font-bold tracking-tight mb-6 ${t.primary}`}>{block.title}</h3>
                  <ul className="space-y-3">
                    {block.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${t.dot}`} />
                        <span className="font-sans text-[13px] text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlowCard>
            ))}
          </div>
        </section>
      </ScrollZoomSection>

      {/* Learnings */}
      <section className="max-w-[1200px] mx-auto px-8 pb-32">
        <SectionHeader label="Erkenntnisse" title="Was ich" bold="gelernt habe." themePrimary={t.primary} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {study.learnings.map((learning, i) => (
            <GlowCard key={i} delay={i * 0.06}>
              <div className="p-8 flex gap-5">
                <span className="text-[32px] font-display font-black text-slate-200 leading-none shrink-0">0{i + 1}</span>
                <p className="font-sans text-[14px] leading-relaxed text-slate-600">{learning}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="max-w-[1200px] mx-auto px-8 pb-32">
        <SectionHeader label="Werkzeuge" title="Tech" bold="Stack." themePrimary={t.primary} />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }} className="flex gap-3 flex-wrap">
          {study.tools.map(tool => (
            <span key={tool} className={`px-5 py-3 border border-black/[0.06] rounded-full text-[11px] uppercase font-sans tracking-[0.15em] font-bold text-slate-500 transition-colors cursor-default shadow-sm bg-white ${t.hoverBorder} ${t.hoverText}`}>
              {tool}
            </span>
          ))}
        </motion.div>
      </section>

      {/* Next Project CTA */}
      {study.nextProject && (
        <section className="max-w-[1200px] mx-auto px-8 pb-40">
          <Link to={`/work/${study.nextProject.slug}`} className="block">
            <GlowCard>
              <div className="p-12 md:p-16 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-400">Nächstes Projekt</span>
                  <h3 className="text-[clamp(24px,3vw,40px)] font-display font-bold tracking-tight mt-2">{study.nextProject.title}</h3>
                </div>
                <ArrowRight className="w-8 h-8 text-slate-300" />
              </div>
            </GlowCard>
          </Link>
        </section>
      )}
    </>
  );
}