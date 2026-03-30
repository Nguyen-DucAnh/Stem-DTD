import { useMemo, useState } from 'react'
import ArticleCard from '../components/ArticleCard'
import CategoryFilter from '../components/CategoryFilter'
import EmptyState from '../components/EmptyState'
import PageBanner from '../components/PageBanner'
import SearchBar from '../components/SearchBar'
import { Newspaper } from 'lucide-react'
import { articles } from '../data/articles'
import type { ArticleCategory } from '../types'

function ArticlesPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<ArticleCategory | 'Tất cả'>('Tất cả')
  const categories = useMemo(
    () => Array.from(new Set(articles.map((item) => item.category))),
    [],
  )

  const filtered = articles.filter((item) => {
    const bySearch = item.title.toLowerCase().includes(search.toLowerCase())
    const byCategory = category === 'Tất cả' || item.category === category
    return bySearch && byCategory
  })

  return (
    <div className="space-y-9">
      <PageBanner title="Bài viết CLB" subtitle="Cập nhật kiến thức công nghệ, hoạt động và chia sẻ học tập." icon={<Newspaper size={22} />} />

      <article className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm">
        <img src={articles[0].cover} alt={articles[0].title} className="h-64 w-full object-cover sm:h-80" />
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">Bài viết nổi bật</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">{articles[0].title}</h2>
          <p className="mt-2 text-slate-600">{articles[0].description}</p>
        </div>
      </article>

      <div className="space-y-4 rounded-3xl border border-slate-200/70 bg-white p-5 shadow-sm">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter categories={categories} selected={category} onChange={setCategory} />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
      {filtered.length === 0 && (
        <EmptyState
          title="Không tìm thấy bài viết phù hợp"
          description="Bạn có thể đổi từ khóa tìm kiếm hoặc chọn lại danh mục để xem nhiều nội dung hơn."
        />
      )}
    </div>
  )
}

export default ArticlesPage
