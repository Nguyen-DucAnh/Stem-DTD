import { Link } from 'react-router-dom'
import Reveal from './ui/Reveal'

function CTASection() {
  return (
    <Reveal>
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-500 p-8 text-white shadow-xl sm:p-10">
        <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute -bottom-8 left-10 h-32 w-32 rounded-full bg-cyan-200/35 blur-2xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-extrabold sm:text-3xl">Sẵn sàng tham gia hành trình sáng tạo cùng DTP Tech Club?</h3>
            <p className="mt-3 text-sky-50">
              Đăng ký ngay để học tập qua dự án STEM, khám phá công nghệ mới và phát triển kỹ năng thế kỷ 21.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/lien-he" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-sky-700 transition hover:-translate-y-0.5">
              Tham gia câu lạc bộ
            </Link>
            <Link to="/gioi-thieu" className="rounded-full border border-white/70 px-6 py-3 text-sm font-semibold hover:bg-white/10">
              Tìm hiểu thêm
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  )
}

export default CTASection
