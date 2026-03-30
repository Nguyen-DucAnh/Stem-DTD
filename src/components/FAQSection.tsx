import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import type { FaqItem } from '../types'

interface FAQSectionProps {
  items: FaqItem[]
}

function FAQSection({ items }: FAQSectionProps) {
  const [openId, setOpenId] = useState<number | null>(items[0]?.id ?? null)

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <article key={item.id} className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-semibold text-slate-900">{item.question}</span>
              <ChevronDown size={18} className={`text-sky-700 transition ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>}
          </article>
        )
      })}
    </div>
  )
}

export default FAQSection
