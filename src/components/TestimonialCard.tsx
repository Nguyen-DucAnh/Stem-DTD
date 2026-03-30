import { motion } from 'framer-motion'
import type { Testimonial } from '../types'

interface TestimonialCardProps {
  item: Testimonial
}

function TestimonialCard({ item }: TestimonialCardProps) {
  return (
    <motion.article whileHover={{ y: -4 }} className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm transition hover:shadow-xl">
      <p className="text-sm leading-relaxed text-slate-600">"{item.message}"</p>
      <div className="mt-5 flex items-center gap-3">
        <img src={item.avatar} alt={item.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-sky-100" />
        <div>
          <p className="font-bold text-slate-900">{item.name}</p>
          <p className="text-xs text-slate-500">{item.role}</p>
        </div>
      </div>
    </motion.article>
  )
}

export default TestimonialCard
