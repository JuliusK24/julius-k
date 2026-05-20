import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionTemplate } from 'motion/react';

export function Interactive3DHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const whiteOverlayOpacity = useTransform(scrollYProgress, [0.9, 1], [0, 1]);

  const ringScale = useTransform(scrollYProgress, [0, 0.5, 0.8, 1], [1, 1.5, 8, 30]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 0.95, 1], [0.05, 0.6, 1, 0.5, 0]);
  const ringRotateX = useTransform(scrollYProgress, [0, 0.5, 0.8, 1], [85, 75, 45, 0]);
  const ringRotateZ = useTransform(scrollYProgress, [0, 0.5, 0.8, 1], [0, 30, 90, 180]);

  const gridRotateX = useTransform(scrollYProgress, [0, 0.4, 0.7, 0.9], [0, 15, 45, 90]);
  const gridZ = useTransform(scrollYProgress, [0, 0.4, 0.7, 0.9], [0, -100, -300, -800]);

  const textZ = useTransform(scrollYProgress, [0, 0.4, 0.7, 0.9], [0, 50, 250, 900]);
  const textY = useTransform(scrollYProgress, [0, 0.4, 0.7, 0.9], [0, 10, 80, 800]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6, 0.8, 0.9], [1, 0.9, 0.4, 0]);
  const textRotateX = useTransform(scrollYProgress, [0, 0.4, 0.7, 0.9], [0, 2, 25, 110]);

  const textBlurValue = useTransform(scrollYProgress, [0, 0.6, 0.8, 0.9], [0, 0, 5, 20]);
  const textFilter = useMotionTemplate`blur(${textBlurValue}px)`;

  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div ref={containerRef} className="h-[180vh] relative">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center bg-slate-900 perspective-[1000px]">
        <motion.div
          style={{ rotateX: gridRotateX, z: gridZ }}
          className="absolute inset-[-100%] pointer-events-none [transform-style:preserve-3d]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
        </motion.div>

        <motion.div
          style={{ scale: ringScale, opacity: ringOpacity, rotateX: ringRotateX, rotateZ: ringRotateZ }}
          className="absolute w-[400px] h-[400px] border-[1px] border-blue-500/30 rounded-full flex items-center justify-center pointer-events-none"
        >
          <div className="w-[300px] h-[300px] border-[1px] border-blue-400/40 rounded-full flex items-center justify-center">
            <div className="w-[200px] h-[200px] border-[2px] border-blue-300/50 rounded-full shadow-[0_0_60px_rgba(59,130,246,0.3)] bg-blue-500/5" />
          </div>
        </motion.div>

        <motion.div
          style={{ z: textZ, y: textY, opacity: textOpacity, rotateX: textRotateX, filter: textFilter }}
          className="relative z-10 text-center max-w-5xl px-8 pointer-events-none [transform-style:preserve-3d]"
        >
          <motion.p className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-blue-500 mb-8">
            Fachinformatiker für Systemintegration
          </motion.p>
          <h1 className="text-[clamp(48px,9vw,130px)] leading-[0.92] font-display font-light tracking-tight mb-10 text-white">
            IT-Systems.{' '}
            <span className="font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-400 via-blue-200 to-white">
              Networks.
            </span>
            <br />
            Future <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Ready.</span>
          </h1>
          <p className="max-w-lg mx-auto font-sans text-[14px] leading-relaxed mb-12 text-slate-300">
            Ich baue Infrastruktur, die funktioniert — nicht nur auf dem Papier. Von der Ausbildung in die Praxis.
          </p>
          <div className="flex items-center justify-center gap-6">
            <Link
              to="/work"
              className="bg-blue-600/20 text-blue-400 border border-blue-500/30 px-8 py-4 rounded-full text-[11px] font-sans font-bold uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:bg-blue-600/40 hover:text-white transition-all inline-block pointer-events-auto"
            >
              Projekte entdecken
            </Link>
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: scrollIndicatorOpacity }}
          className="absolute bottom-12 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="text-[9px] font-sans font-bold uppercase tracking-[0.3em] text-blue-400/60">Initialize Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
            <ChevronDown className="w-4 h-4 text-blue-400/60" />
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute inset-0 bg-white pointer-events-none"
          style={{ opacity: whiteOverlayOpacity }}
        />
      </div>
    </div>
  );
}

export function SimpleMobileHero() {
  return (
    <div className="h-[100vh] flex flex-col items-center justify-center bg-slate-900 px-8 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:2rem_2rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-blue-500 mb-6">
        Fachinformatiker für Systemintegration
      </motion.p>
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-[clamp(40px,12vw,60px)] leading-[0.95] font-display font-light tracking-tight mb-8 text-white z-10">
        IT-Systems.<br/>
        <span className="font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-400 via-blue-200 to-white">
          Networks.
        </span><br/>
        Future <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Ready.</span>
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-sans text-[14px] leading-relaxed mb-10 text-slate-300 z-10 max-w-sm">
        Ich baue Infrastruktur, die funktioniert — nicht nur auf dem Papier. Von der Ausbildung in die Praxis.
      </motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="z-10">
        <Link
          to="/work"
          className="bg-blue-600/20 text-blue-400 border border-blue-500/30 px-8 py-4 rounded-full text-[11px] font-sans font-bold uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:bg-blue-600/40 hover:text-white transition-all inline-block"
        >
          Projekte entdecken
        </Link>
      </motion.div>
    </div>
  );
}