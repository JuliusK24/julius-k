import { Link } from 'react-router-dom';
import { Server, Network, Cpu, ArrowRight } from 'lucide-react';
import type { ComponentType } from 'react';
import { motion } from 'motion/react';
import { PageHero, GlowCard, ScrollRevealText, ScrollZoomSection } from '../components/SharedUI';
import { useSEO } from '../hooks/useSEO';
import { projects } from '../data/projects';

const iconMap: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = { Server, Network, Cpu };

export default function WorkPage() {
  useSEO({ title: 'Projekte', description: 'Dokumentierte Lernprojekte: K8s Homelab, CCNA Network Labs und KI-Integration.' });
  return (
    <>
      <PageHero
        label="Projekte"
        title="Selected"
        titleBold="Work."
        subtitle="Dokumentierte Lernprojekte und praktische Laborumgebungen aus meiner Ausbildung."
      />

      <section className="max-w-[1200px] mx-auto px-8 pb-24">
        <div className="space-y-8">
          {projects.map((project, i) => (
            <Link key={project.slug} to={`/work/${project.slug}`} className="block">
              <GlowCard delay={i * 0.1}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                  <div className="md:col-span-5 aspect-[4/3] md:aspect-auto overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      src={project.image} alt={project.title}
                      className="w-full h-full object-cover min-h-[280px]"
                    />
                  </div>
                  <div className="md:col-span-7 p-10 md:p-14 flex flex-col justify-center">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">{project.label}</span>
                    <h2 className="text-[clamp(24px,3vw,40px)] font-display font-bold tracking-tight mb-4">{project.title}</h2>
                    <p className="font-sans text-[14px] leading-relaxed text-slate-500 mb-6">{project.description}</p>
                    <div className="flex gap-2 flex-wrap mb-8">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 border border-black/[0.06] rounded-full text-[9px] uppercase font-sans tracking-[0.15em] font-bold text-slate-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-blue-600 group">
                      <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em]">Case Study lesen</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </GlowCard>
            </Link>
          ))}
        </div>
      </section>

      <ScrollZoomSection>
        <section className="max-w-[1100px] mx-auto px-8 pb-40">
          <ScrollRevealText
            text="Jedes Projekt entsteht aus echtem Interesse und dem Wunsch, Technologien nicht nur theoretisch zu verstehen, sondern praktisch zu beherrschen."
            className="text-[clamp(24px,4vw,48px)] leading-[1.3] font-display font-light tracking-tight text-slate-900"
          />
        </section>
      </ScrollZoomSection>
    </>
  );
}