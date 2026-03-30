import { motion } from 'framer-motion'
import type { ClubStat } from '../types'

interface StatsSectionProps {
  stats: ClubStat[]
}

function StatsSection({ stats }: StatsSectionProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.article
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08, duration: 0.45 }}
          className="rounded-3xl border border-slate-200/70 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <p className="text-4xl font-extrabold text-sky-600">
            {stat.value}
            {stat.suffix}
          </p>
          <p className="mt-2 text-sm font-medium text-slate-600">{stat.label}</p>
        </motion.article>
      ))}
    </section>
  )
}

export default StatsSection
