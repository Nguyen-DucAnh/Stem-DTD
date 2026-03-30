import { Layers3 } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import ProjectCard from '../components/ProjectCard'
import SectionHeader from '../components/SectionHeader'
import { projects } from '../data/projects'

function ProjectsPage() {
  return (
    <div className="space-y-9">
      <PageBanner
        title="Dự án sáng tạo của học sinh"
        subtitle="Những sản phẩm công nghệ thể hiện tư duy đổi mới và tinh thần học qua thực hành."
        icon={<Layers3 size={22} />}
      />
      <SectionHeader title="Không gian trưng bày dự án" subtitle="Mỗi sản phẩm là một câu chuyện khám phá, học hỏi và hợp tác." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage
