import { MessageCircleHeart } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeader from '../components/SectionHeader'
import TestimonialCard from '../components/TestimonialCard'
import { testimonials } from '../data/testimonials'

function TestimonialsPage() {
  return (
    <div className="space-y-9">
      <PageBanner
        title="Chia sẻ từ cộng đồng CLB"
        subtitle="Những cảm nhận chân thực từ học sinh, giáo viên và phụ huynh đồng hành cùng DTP Tech Club."
        icon={<MessageCircleHeart size={22} />}
      />
      <SectionHeader title="Tiếng nói từ người trong cuộc" subtitle="Sự thay đổi tích cực được ghi nhận từ nhiều góc nhìn khác nhau." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item) => (
          <TestimonialCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default TestimonialsPage
