import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useSEO } from '../hooks/useSEO';

export default function NotFoundPage() {
  useSEO({ title: '404 – Seite nicht gefunden' });

  return (
    <div className="min-h-screen flex items-center justify-center px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-lg"
      >
        <span className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-blue-600 mb-6 block">404</span>
        <h1 className="text-[clamp(48px,8vw,96px)] font-display font-black tracking-tight leading-none mb-6">
          Seite nicht<br />gefunden.
        </h1>
        <p className="font-sans text-[15px] text-slate-500 leading-relaxed mb-10">
          Die angefragte Seite existiert nicht oder wurde verschoben.
        </p>
        <Link
          to="/"
          className="inline-block bg-slate-900 text-white px-8 py-4 rounded-full text-[11px] font-sans font-bold uppercase tracking-[0.2em] hover:bg-slate-800 transition-colors shadow-lg"
        >
          Zurück zur Startseite
        </Link>
      </motion.div>
    </div>
  );
}