import { Link } from 'react-router-dom';
import { Server, Network, Cpu } from 'lucide-react';
import type { ComponentType } from 'react';
import { motion } from 'motion/react';
import { ScrollRevealText, GlowCard, ScrollZoomSection } from '../components/SharedUI';
import { Interactive3DHero, SimpleMobileHero } from '../components/Hero';
import { useSEO, useMediaQuery } from '../hooks/useSEO';
import { projects } from '../data/projects';

const iconMap: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = { Server, Network, Cpu };

const themeClasses: Record<string, { primary: string }> = {
  blue: { primary: 'text-blue-600' },
  emerald: { primary: 'text-emerald-600' },
  purple: { primary: 'text-purple-600' }
};

export default function HomePage() {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  useSEO({ description: 'Fachinformatiker für Systemintegration – Kubernetes, CCNA und Künstliche Intelligenz.' });

  return (
    <>
      {isDesktop ? <Interactive3DHero /> : <SimpleMobileHero />}

      {/* ── Currently ── */}
      <section className="max-w-[1200px] mx-auto px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-3 justify-center"
        >
          <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-400">Aktuell</span>
          <span className="w-1 h-1 rounded-full bg-blue-400" />
          <span className="text-[13px] font-sans text-slate-600">CCNA-Zertifizierungsvorbereitung</span>
          <span className="w-1 h-1 rounded-full bg-blue-400" />
          <span className="text-[13px] font-sans text-slate-600">K3s Cluster-Update</span>
          <span className="w-1 h-1 rounded-full bg-blue-400" />
          <span className="text-[13px] font-sans text-slate-600">Offen für 2026</span>
        </motion.div>
      </section>

      {/* ── Scroll-Reveal Statement ── */}
      <ScrollZoomSection>
        <section className="max-w-[1100px] mx-auto px-8 py-40">
          <ScrollRevealText
            text="Ich absolviere derzeit meine Ausbildung zum Fachinformatiker für Systemintegration in einem Consulting-Haus. Mein Ziel ist es, eine starke Basis in der IT-Infrastruktur aufzubauen und zukunftssichere Technologien zu meistern."
            className="text-[clamp(24px,4vw,48px)] leading-[1.3] font-display font-light tracking-tight text-slate-900"
          />
        </section>
      </ScrollZoomSection>

      {/* ── Selected Work (Teaser) ── */}
      <section id="work" className="max-w-[1200px] mx-auto px-8 pb-40">
        <motion.div
          initial={{ opacity: 0, y: 150, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:will-change-transform"
        >
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-blue-600">Projekte</span>
          <h2 className="text-[clamp(32px,5vw,60px)] leading-[1] font-display font-light tracking-tight mt-4">
            Selected <span className="font-black">Work.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const Icon = iconMap[project.icon];
            const focusMap: Record<string, string> = {
              'k8s-homelab': 'Container-Technologien',
              'ccna-labs': 'Netzwerktechnik',
              'ai-integration': 'Künstliche Intelligenz'
            };
            const focusLabel = focusMap[project.slug] || 'IT-Infrastruktur';
            
            const t = themeClasses[project.theme] || themeClasses.blue;
            
            return (
              <Link key={project.slug} to={`/work/${project.slug}`}>
                <GlowCard delay={i * 0.1}>
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <motion.img whileHover={{ scale: 1.05 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} loading="lazy"
                      src={project.image} alt={project.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8 flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-400">{project.label}</span>
                    </div>
                    <h3 className="text-xl font-display font-bold tracking-tight">{project.title}</h3>
                    
                    <div className="mt-3 flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${t.primary}`} strokeWidth={2} />
                      <span className={`text-[11px] font-sans font-bold ${t.primary}`}>{focusLabel}</span>
                    </div>
                    
                    <p className="font-sans text-[13px] leading-relaxed text-slate-500 mt-4">
                      {project.description}
                    </p>
                  </div>
                </GlowCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── About (Teaser) ── */}
      <ScrollZoomSection>
        <section id="about" className="max-w-[1200px] mx-auto px-8 pb-40">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 150, x: -20, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-5 md:will-change-transform"
            >
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border border-black/5">
                <img src="/images/julius-portrait.jpeg" alt="Julius Kampmann" className="w-full h-full object-cover" />
              </div>
            </motion.div>
            <div className="md:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-blue-600 block mb-6 md:will-change-transform"
              >
                Über Mich
              </motion.span>
              <ScrollRevealText
                text="Neben dem täglichen operativen Geschäft lege ich meinen Lernfokus auf zukunftssichere Technologien: Netzwerktechnik, Container-Orchestrierung und künstliche Intelligenz."
                className="text-[clamp(20px,3vw,32px)] leading-[1.4] font-display font-light tracking-tight mb-10"
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex gap-3 flex-wrap"
              >
                {['Kubernetes', 'CCNA', 'Docker', 'AI Integration', 'Networking'].map(skill => (
                  <span key={skill} className="px-4 py-2 border border-black/[0.06] rounded-full text-[10px] uppercase font-sans tracking-[0.2em] font-bold text-slate-500 hover:border-blue-400 hover:text-blue-600 transition-colors cursor-default shadow-sm">
                    {skill}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      </ScrollZoomSection>

      {/* ── CTA Block ── */}
      <section className="max-w-[1200px] mx-auto px-8 pb-40">
        <GlowCard>
          <div className="p-12 text-center md:p-20">
            <h2 className="text-[clamp(28px,4vw,48px)] font-display font-light tracking-tight mb-8">
              Bereit für den <span className="font-bold">nächsten Schritt?</span>
            </h2>
            <Link to="/contact" className="inline-block bg-slate-900 text-white px-8 py-4 rounded-full text-[11px] font-sans font-bold uppercase tracking-[0.2em] hover:bg-slate-800 transition-colors shadow-lg">
              Let's talk
            </Link>
          </div>
        </GlowCard>
      </section>
    </>
  );
}