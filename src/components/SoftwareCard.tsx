import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { SoftwareTool } from '../types'

interface SoftwareCardProps {
  tool: SoftwareTool
}

function levelColor(level: SoftwareTool['level']) {
  if (level === 'Nâng cao') return 'border-rose-200 bg-rose-50 text-rose-700'
  if (level === 'Trung bình') return 'border-amber-200 bg-amber-50 text-amber-700'
  return 'border-emerald-200 bg-emerald-50 text-emerald-700'
}

function SoftwareCard({ tool }: SoftwareCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8, boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.05)" }}
      className="bento-card group flex flex-col border-slate-100 bg-white !p-6"
    >
      <div className="relative overflow-hidden rounded-[1.5rem] aspect-[16/10] mb-6">
        <img
          src={tool.logo}
          alt={tool.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <span className={`rounded-lg border px-2.5 py-1 text-[10px] font-black uppercase tracking-wider shadow-sm backdrop-blur-md ${levelColor(tool.level)}`}>
            {tool.level}
          </span>
        </div>
      </div>

      <h3 className="text-xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
        {tool.name}
      </h3>

      <p className="mt-3 text-sm font-medium leading-relaxed text-slate-500 line-clamp-2">
        {tool.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-[10px] font-bold text-indigo-600 border border-indigo-100">
          <Check size={12} />
          {tool.suitableFor}
        </span>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between mt-auto">
        <button type="button" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors">
          Chi tiết công cụ
        </button>
      </div>
    </motion.article>
  )
}


export default SoftwareCard
