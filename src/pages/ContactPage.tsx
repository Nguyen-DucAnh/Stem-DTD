import { Contact2 } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import PageBanner from '../components/PageBanner'

function ContactPage() {
  return (
    <div className="space-y-9">
      <PageBanner
        title="Liên hệ và đăng ký tham gia"
        subtitle="Hãy để lại thông tin, CLB sẽ phản hồi và hỗ trợ bạn sớm nhất."
        icon={<Contact2 size={22} />}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-800">Thông tin liên hệ</h3>
          <ul className="mt-4 space-y-3 text-slate-600">
            <li>Email: dtptechclub@doanthidiem.edu.vn</li>
            <li>Điện thoại: 024 3 123 4567</li>
            <li>Địa chỉ: Trường THCS Đoàn Thị Điểm, Nam Từ Liêm, Hà Nội</li>
            <li>Lịch sinh hoạt: Thứ Bảy hằng tuần, 14:00 - 16:30</li>
          </ul>
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            Bản đồ trường (placeholder): Khu vực phòng Tin học và phòng STEM tại cơ sở chính.
          </div>
        </article>
        <ContactForm />
      </div>
    </div>
  )
}

export default ContactPage
