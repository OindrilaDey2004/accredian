'use client';
import { motion } from 'framer-motion';

export default function SectionHeading({ title, accent, subtitle }: { title: string; accent?: string; subtitle?: string }) {
  return (
    <motion.div className="mx-auto max-w-3xl text-center" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .45 }}>
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-brand-500 to-cyan-400" />
      <h2 className="section-title">{title} {accent && <span className="text-brand-600">{accent}</span>}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </motion.div>
  );
}
