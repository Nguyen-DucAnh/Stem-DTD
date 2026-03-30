import { Link } from 'react-router-dom'
import { ArrowRight, Calendar } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Article } from '../types'
import { formatDate } from '../utils/formatDate'

interface ArticleCardProps {
  article: Article
}

function ArticleCard({ article }: ArticleCardProps) {
  return (
    <motion.article 
      whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.08)" }} 
      className="bento-card group flex flex-col !p-0 overflow-hidden border-slate-100 bg-white"
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <img 
          src={article.thumbnail} 
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-4 left-4">
          <span className="glass !bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-indigo-600 rounded-full shadow-sm">
            {article.category}
          </span>
        </div>
      </div>
      
      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center gap-2 mb-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <Calendar size={12} />
          <span>{formatDate(article.date)}</span>
        </div>
        
        <h3 className="line-clamp-2 text-xl font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">
          {article.title}
        </h3>
        
        <p className="mt-3 line-clamp-2 text-sm font-medium leading-relaxed text-slate-500">
          {article.description}
        </p>
        
        <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between mt-auto">
          <Link 
            to={`/bai-viet/${article.slug}`} 
            className="flex items-center gap-2 text-sm font-bold text-indigo-600 group/link"
          >
            <span>Đọc tiếp</span>
            <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}


export default ArticleCard
