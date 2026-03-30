import type { ArticleCategory } from '../types'

interface CategoryFilterProps {
  categories: ArticleCategory[]
  selected: ArticleCategory | 'Tất cả'
  onChange: (value: ArticleCategory | 'Tất cả') => void
}

function CategoryFilter({ categories, selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {(['Tất cả', ...categories] as const).map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            selected === category
              ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
