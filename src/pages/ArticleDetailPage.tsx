import { Link, Navigate, useParams } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard'
import SectionHeader from '../components/SectionHeader'
import { articles } from '../data/articles'
import { formatDate } from '../utils/formatDate'

function ArticleDetailPage() {
  const { slug } = useParams()
  const article = articles.find((item) => item.slug === slug)

  if (!article) return <Navigate to="/404" replace />

  const related = articles.filter((item) => item.id !== article.id).slice(0, 3)

  return (
    <div className="space-y-10">
      <article className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm">
        <img src={article.cover} alt={article.title} className="h-72 w-full object-cover sm:h-96" />
        <div className="p-6 sm:p-8">
          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">{article.category}</span>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold text-slate-900 sm:text-4xl">{article.title}</h1>
          <p className="mt-2 text-sm text-slate-500">
            {formatDate(article.date)} - {article.author}
          </p>
          <div className="mt-6 space-y-4 leading-relaxed text-slate-700">
            {article.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <blockquote className="rounded-2xl border border-sky-100 bg-sky-50 p-4 text-slate-700">
              "Mỗi dự án không chỉ là sản phẩm công nghệ mà còn là hành trình trưởng thành của học sinh."
            </blockquote>
          </div>
          <Link to="/bai-viet" className="mt-8 inline-block rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Quay lại danh sách bài viết
          </Link>
        </div>
      </article>

      <section className="space-y-6">
        <SectionHeader title="Bài viết liên quan" subtitle="Khám phá thêm các nội dung hấp dẫn từ CLB." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ArticleCard key={item.id} article={item} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default ArticleDetailPage
