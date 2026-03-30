import { MonitorCog } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeader from '../components/SectionHeader'
import SoftwareCard from '../components/SoftwareCard'
import { softwareTools } from '../data/software'

function SoftwarePage() {
  return (
    <div className="space-y-9">
      <PageBanner
        title="Phần mềm kỹ thuật nên học"
        subtitle="Bộ công cụ giúp học sinh phát triển kỹ năng thiết kế, mô phỏng và trình bày dự án công nghệ."
        icon={<MonitorCog size={22} />}
      />
      <SectionHeader title="Bộ công cụ được CLB khuyến nghị" subtitle="Phân loại rõ theo độ khó để học sinh chọn đúng lộ trình." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {softwareTools.map((tool) => (
          <SoftwareCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  )
}

export default SoftwarePage
