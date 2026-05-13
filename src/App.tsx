/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Code, Globe, Layers, Menu } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen selection:bg-slate-900 selection:text-white overflow-x-hidden">
      {/* TopNavBar */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-6 flex justify-between items-center transition-all"
      >
        <a href="#" className="font-bold tracking-tighter uppercase text-xl font-display">
          J. Kampmann
        </a>
        <div className="hidden md:flex gap-12 items-center">
          {['Work', 'Services', 'About', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] relative group opacity-70 hover:opacity-100 transition-opacity">
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-slate-900 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>
        <a href="#contact" className="hidden md:flex items-center gap-4 group cursor-pointer">
          <div className="w-8 h-[1px] bg-slate-900 group-hover:w-12 transition-all duration-300"></div>
          <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em]">Get in touch</span>
        </a>
        <button className="md:hidden text-slate-900">
          <Menu className="w-6 h-6" />
        </button>
      </motion.nav>

      {/* Main Content */}
      <main className="max-w-[1440px] mx-auto pt-32 pb-32 px-8 flex flex-col gap-32">
        
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col justify-center relative border-b border-slate-200 pb-16">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 0.8, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="absolute top-0 right-0 w-1/3 aspect-[3/4] opacity-80 md:block hidden pointer-events-none"
          >
             <img 
                src="/images/julius-portrait-hero.jpeg" 
                alt="Julius Kampmann Portrait" 
                className="w-full h-full object-cover rounded-2xl shadow-2xl" 
              />
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl z-10 relative"
          >
            <motion.div variants={fadeUp} className="mb-12">
               <span className="text-[80px] leading-none text-blue-600 opacity-20 font-display font-black">01</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-[60px] md:text-[110px] leading-[0.9] font-normal tracking-tight mb-8 font-display">
              Digitale <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Präzision.</span><br />
              <span className="ml-[10%]">Menschliche</span><br />
              <span className="font-black">Verbindung.</span>
            </motion.h1>
            
            <motion.p variants={fadeUp} className="max-w-md font-sans text-[13px] leading-relaxed opacity-70 mb-12 uppercase tracking-wide">
              Ich gestalte hochperformante digitale Erlebnisse für B2B-Marken, die Klarheit, Autorität und technische Exzellenz fordern.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex items-center gap-4 group w-fit cursor-pointer">
              <div className="w-12 h-[1px] bg-slate-900 group-hover:w-16 transition-all duration-300"></div>
              <a href="#work" className="text-[11px] font-sans font-bold uppercase tracking-[0.2em]">Projekte ansehen</a>
            </motion.div>
          </motion.div>
        </section>

        {/* Selected Work */}
        <motion.section 
          id="work" 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col gap-12"
        >
          <motion.div variants={fadeUp} className="flex justify-between items-end border-b border-slate-200 pb-6">
            <h2 className="text-[40px] md:text-[60px] leading-none font-normal tracking-tight font-display">Selected Work</h2>
            <a href="#" className="hidden md:flex text-[10px] font-sans font-bold uppercase tracking-[0.2em] items-center gap-4 group hover:text-blue-600 transition-colors">
              Alle Projekte <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </a>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Project 1 */}
            <motion.div variants={fadeUp} className="group cursor-pointer flex flex-col gap-6">
              <div className="aspect-[4/3] bg-slate-100 rounded-3xl overflow-hidden relative border border-slate-200">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFPP53QEuEBGHtki9KhIwhdxWiXbgOQLV8TdsfnL3CF_ddfasgxo7aMEWONMCT-AM_HRN-bbcuR43UkEWdM-6QJBUnqTWEQg0Ik6pbBQ_QO71fKhZoQRl-IXErw9_3jw1aCG6w98M0NyRucKOYF9ZwG2B5zPVuXHFVnqeSef-54riOH5oxjmWFhyNEGGn37wEbsabtuF3zqBbNUpQggT1WMW-AC_HtZEQ0X8W_NTRGBHojPg5WRw8y7lrxeNbrR3gqj3Hk5K7OU-M" 
                  alt="Nexus Analytics Interface" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] opacity-50 text-blue-600">Fintech Platform</span>
                <h3 className="text-3xl font-normal tracking-tight font-display group-hover:text-blue-600 transition-colors">Nexus Analytics</h3>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div variants={fadeUp} className="group cursor-pointer md:mt-24 flex flex-col gap-6">
              <div className="aspect-[4/3] bg-slate-100 rounded-3xl overflow-hidden relative border border-slate-200">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmk3VrSEXyzwJBAq8yZN2LXF2fuy9DVqVumuM1teIrflz8gHEFquz-Xy4CmTmFqytcxK4BLMijTFxCOeYQKFHfT0xan2ktTPGEyOzUEeVy41i7XAk0OfgzzTM3C-XFIcyEuPrMxMA1VS3cqpNPQsJ3HI0zCoVxYD8NvB8ieb09kvIjLm2aFzyEg6y8OF1ytRzR96dSpZTuzWPYqoMIQs-IN0Z3o6_QYPdqrO7752uhByFWGcL7B-rBUL92ltm7TqRqKEheIwdCXFg" 
                  alt="Architektur Büro R&K" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] opacity-50 text-blue-600">Corporate Identity</span>
                <h3 className="text-3xl font-normal tracking-tight font-display group-hover:text-blue-600 transition-colors">Architektur Büro R&K</h3>
              </div>
            </motion.div>

          </div>
        </motion.section>

        {/* Services */}
        <motion.section 
          id="services" 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col gap-12 pt-16 border-t border-slate-200"
        >
          <motion.h2 variants={fadeUp} className="text-[40px] md:text-[60px] leading-none font-normal tracking-tight border-b border-slate-200 pb-6 font-display">Expertise</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
            
            {/* Service 1 */}
            <motion.div variants={fadeUp} className="p-12 border-b md:border-b-0 md:border-r border-slate-200 bg-white hover:bg-slate-50 transition-colors duration-500 flex flex-col h-full group">
              <Globe className="w-8 h-8 mb-12 text-slate-300 group-hover:text-blue-500 transition-colors" strokeWidth={1.5} />
              <h3 className="text-2xl font-normal tracking-tight mb-4 font-display">UX/UI Design</h3>
              <p className="font-sans text-[13px] leading-relaxed opacity-70">
                Strategische Gestaltung von Interfaces, die komplexe B2B-Prozesse in intuitive, nutzerzentrierte Erlebnisse übersetzen. Fokus auf Klarheit und Konversion.
              </p>
            </motion.div>

            {/* Service 2 */}
            <motion.div variants={fadeUp} className="p-12 border-b md:border-b-0 md:border-r border-slate-200 bg-white hover:bg-slate-50 transition-colors duration-500 flex flex-col h-full group">
              <Code className="w-8 h-8 mb-12 text-slate-300 group-hover:text-blue-500 transition-colors" strokeWidth={1.5} />
              <h3 className="text-2xl font-normal tracking-tight mb-4 font-display">Web Development</h3>
              <p className="font-sans text-[13px] leading-relaxed opacity-70">
                Robuste Frontend-Entwicklung mit modernen Frameworks. Maßgeschneiderte, performante Lösungen, die exakt dem Design entsprechen.
              </p>
            </motion.div>

            {/* Service 3 */}
            <motion.div variants={fadeUp} className="p-12 bg-white hover:bg-slate-50 transition-colors duration-500 flex flex-col h-full group">
              <Layers className="w-8 h-8 mb-12 text-slate-300 group-hover:text-blue-500 transition-colors" strokeWidth={1.5} />
              <h3 className="text-2xl font-normal tracking-tight mb-4 font-display">Design Systems</h3>
              <p className="font-sans text-[13px] leading-relaxed opacity-70">
                Aufbau skalierbarer Design-Systeme zur Sicherstellung einer konsistenten Markenidentität über alle digitalen Touchpoints hinweg.
              </p>
            </motion.div>

          </div>
        </motion.section>

        {/* About */}
        <motion.section 
          id="about" 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-12 gap-16 pt-16 border-t border-slate-200"
        >
          <motion.div variants={fadeUp} className="md:col-span-5">
            <h2 className="text-[40px] md:text-[60px] leading-none font-normal tracking-tight mb-12 font-display">Über <br/> <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Mich</span></h2>
            <div className="aspect-[3/4] bg-slate-100 overflow-hidden border border-slate-200 relative rounded-3xl shadow-xl">
              <img 
                src="/images/julius-portrait.jpeg" 
                alt="Workspace" 
                className="w-full h-full object-cover" 
              />
            </div>
          </motion.div>
          <motion.div variants={fadeUp} className="md:col-span-7 flex flex-col justify-center">
            <p className="text-2xl leading-relaxed mb-8 font-display font-light">
              Mit über 8 Jahren Erfahrung in der digitalen Industrie spezialisiere ich mich auf die Schnittstelle zwischen strategischem Design und technischer Umsetzung. Mein Ansatz ist geprägt von Minimalismus und Funktionalität.
            </p>
            <p className="font-sans text-[13px] leading-relaxed opacity-70 mb-12 uppercase tracking-widest">
              Ich glaube, dass herausragendes B2B-Design nicht nur ästhetisch überzeugen muss, sondern messbaren geschäftlichen Wert schaffen soll. Deshalb arbeite ich eng mit Entscheidungsträgern zusammen, um Marken digital zu positionieren.
            </p>
            <div className="flex gap-4 flex-wrap">
              {['Figma', 'React', 'Tailwind CSS', 'Framer Motion'].map(skill => (
                <span key={skill} className="px-4 py-2 border border-slate-200 rounded-full text-[10px] uppercase font-sans tracking-[0.2em] font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.section>

      </main>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-white pt-16 pb-12 flex flex-col gap-12 overflow-hidden relative">
        <div className="w-full border-y border-white/10 py-6 overflow-hidden">
          <div className="flex whitespace-nowrap text-[12px] font-sans font-bold uppercase tracking-[0.5em] gap-12 opacity-80 animate-marquee text-white w-max">
            {/* Double content for infinite scrolling effect */}
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-12">
                <span>Available for new projects Q4 2024</span>
                <span className="text-blue-500">•</span>
                <span>Design driven development</span>
                <span className="text-blue-500">•</span>
                <span>Digital Experiences</span>
                <span className="text-blue-500">•</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center max-w-[1440px] mx-auto w-full gap-8 px-8 z-10">
          <div className="text-[24px] font-black tracking-tighter uppercase font-display text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
            M.
          </div>
          <div className="flex gap-12 items-center flex-wrap justify-center">
            {['Privacy Policy', 'Imprint', 'LinkedIn', 'Instagram'].map(link => (
              <a key={link} href="#" className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] opacity-50 hover:opacity-100 hover:text-blue-400 transition-all">
                {link}
              </a>
            ))}
          </div>
          <div className="text-[10px] font-sans opacity-50 tracking-wider">
            © 2024 Julius Kampmann. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
