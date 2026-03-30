import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ArticleCard from '../components/ArticleCard'
import CTASection from '../components/CTASection'
import GalleryGrid from '../components/GalleryGrid'
import HeroSection from '../components/HeroSection'
import ProjectCard from '../components/ProjectCard'
import SectionHeader from '../components/SectionHeader'
import SoftwareCard from '../components/SoftwareCard'
import StatsSection from '../components/StatsSection'
import Reveal from '../components/ui/Reveal'
import { articles } from '../data/articles'
import { galleryImages } from '../data/gallery'
import { projects } from '../data/projects'
import { softwareTools } from '../data/software'
import { clubStats } from '../data/stats'

function HomePage() {
  return (
    <div className="space-y-32 mb-32">
      <HeroSection />

      <Reveal>
        <section className="bento-card grid gap-12 md:grid-cols-2 items-center !p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div>
            <SectionHeader
              title="Động lực sáng tạo"
              badge="Về chúng tôi"
              subtitle="DTP Tech Club không chỉ là nơi học lập trình, mà là không gian để bạn hiện thực hóa những ý tưởng điên rồ nhất."
            />
            <div className="mt-10 flex flex-wrap gap-4">
               <Link to="/gioi-thieu" className="btn-primary !px-6 !py-3 !text-sm">Tìm hiểu thêm</Link>
            </div>
          </div>
          <div className="grid gap-4">
            {[
              { text: 'Workshop STEM hàng tuần bám sát thực tế.', color: 'bg-indigo-50 border-indigo-100 text-indigo-700' },
              { text: 'Lộ trình cá nhân hóa cho từng học viên.', color: 'bg-purple-50 border-purple-100 text-purple-700' },
              { text: 'Môi trường kết nối công nghệ năng động.', color: 'bg-emerald-50 border-emerald-100 text-emerald-700' },
            ].map((item) => (
              <motion.div 
                key={item.text} 
                whileHover={{ x: 10 }}
                className={`rounded-2xl border ${item.color} p-6 text-sm font-bold shadow-sm transition-all`}
              >
                {item.text}
              </motion.div>
            ))}
          </div>
        </section>
      </Reveal>

      <section className="space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <SectionHeader 
            title="Dự án tiêu biểu" 
            subtitle="Sản phẩm công nghệ độc đáo do chính bàn tay các 'kỹ sư nhí' tạo nên." 
            badge="Dấu ấn sáng tạo"
          />
          <Link to="/du-an" className="btn-secondary !px-6 !py-3 !text-sm flex items-center gap-2 group">
            <span>Tất cả dự án</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>

      <section className="space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <SectionHeader 
            title="Bài viết & Hướng dẫn" 
            subtitle="Cập nhật tin tức công nghệ và các tutorial thực hành thú vị mỗi tuần." 
            badge="Kho kiến thức"
          />
          <Link to="/bai-viet" className="btn-secondary !px-6 !py-3 !text-sm flex items-center gap-2 group">
            <span>Đọc thêm</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 3).map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      </section>

      <section className="space-y-16">
        <SectionHeader 
          title="Thống kê ấn tượng" 
          center 
          badge="Những con số"
        />
        <StatsSection stats={clubStats} />
      </section>

      <section className="space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <SectionHeader 
            title="Công cụ học tập" 
            subtitle="Bộ sưu tập phần mềm và framework được sử dụng tại STEM Club." 
            badge="Toolbox"
          />
          <Link to="/phan-mem" className="btn-secondary !px-6 !py-3 !text-sm">Xem tất cả</Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {softwareTools.slice(0, 3).map((tool) => <SoftwareCard key={tool.id} tool={tool} />)}
        </div>
      </section>

      <section className="space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <SectionHeader 
            title="Thư viện khoảnh khắc" 
            subtitle="Ghi lại những giây phút say sưa sáng tạo và niềm vui của các bạn nhỏ." 
          />
          <Link to="/thu-vien-anh" className="btn-secondary !px-6 !py-3 !text-sm">Mở thư viện</Link>
        </div>
        <GalleryGrid images={galleryImages.slice(0, 6)} />
      </section>

      <CTASection />
    </div>
  )
}


export default HomePage
