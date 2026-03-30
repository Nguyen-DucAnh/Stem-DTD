import { Rocket, Target, Users } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeader from '../components/SectionHeader'

function AboutPage() {
  return (
    <div className="space-y-10">
      <PageBanner
        title="Giới thiệu DTP Tech Club"
        subtitle="Nơi nuôi dưỡng đam mê khoa học công nghệ cho học sinh THCS Đoàn Thị Điểm."
        icon={<Users size={22} />}
      />

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-800">Sứ mệnh</h3>
          <p className="mt-3 text-slate-600">
            Khơi dậy tinh thần sáng tạo, giúp học sinh làm chủ công nghệ và ứng dụng kiến thức STEM
            vào các vấn đề thực tiễn.
          </p>
        </article>
        <article className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-800">Tầm nhìn</h3>
          <p className="mt-3 text-slate-600">
            Trở thành câu lạc bộ công nghệ học đường năng động, truyền cảm hứng đổi mới và học tập suốt đời.
          </p>
        </article>
      </section>

      <section className="space-y-6">
        <SectionHeader title="Giá trị cốt lõi" subtitle="3 trụ cột giúp CLB phát triển bền vững và truyền cảm hứng học tập." />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: <Target size={18} />, title: 'Chủ động', text: 'Khuyến khích học sinh tự đặt mục tiêu và theo đuổi dự án riêng.' },
            { icon: <Rocket size={18} />, title: 'Sáng tạo', text: 'Mọi ý tưởng đều được tôn trọng và phát triển bằng thực hành.' },
            { icon: <Users size={18} />, title: 'Hợp tác', text: 'Cùng học tập, chia sẻ và hỗ trợ nhau trong từng thử thách.' },
          ].map((item) => (
            <article key={item.title} className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
              <div className="inline-flex rounded-xl bg-sky-50 p-2 text-sky-700">{item.icon}</div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <article className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-slate-800">Đối tượng tham gia</h3>
          <p className="mt-2 text-sm text-slate-600">Học sinh lớp 6-9 yêu thích công nghệ, khoa học và thiết kế sáng tạo.</p>
        </article>
        <article className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-slate-800">Hoạt động chính</h3>
          <p className="mt-2 text-sm text-slate-600">Workshop lập trình, mô phỏng kỹ thuật, thiết kế 3D, cuộc thi và triển lãm sản phẩm STEM.</p>
        </article>
        <article className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-slate-800">Lợi ích khi tham gia</h3>
          <p className="mt-2 text-sm text-slate-600">Phát triển tư duy logic, kỹ năng làm việc nhóm, thuyết trình và tự tin giải quyết vấn đề.</p>
        </article>
      </section>

      <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-slate-800">Đội ngũ cố vấn và ban chủ nhiệm</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-slate-100 p-4">
            <p className="font-semibold text-slate-800">Thầy Nguyễn Minh Khoa</p>
            <p className="text-sm text-slate-600">Giáo viên Tin học - Cố vấn chuyên môn lập trình và robot</p>
          </article>
          <article className="rounded-xl border border-slate-100 p-4">
            <p className="font-semibold text-slate-800">Cô Trần Hoài An</p>
            <p className="text-sm text-slate-600">Giáo viên Công nghệ - Phụ trách hoạt động STEM và thiết kế kỹ thuật</p>
          </article>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
