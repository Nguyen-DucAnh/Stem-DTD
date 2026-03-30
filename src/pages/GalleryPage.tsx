import { ImageIcon } from 'lucide-react'
import GalleryGrid from '../components/GalleryGrid'
import PageBanner from '../components/PageBanner'
import { galleryImages } from '../data/gallery'

function GalleryPage() {
  return (
    <div className="space-y-9">
      <PageBanner
        title="Thư viện ảnh hoạt động"
        subtitle="Khoảnh khắc học tập, sáng tạo và kết nối của thành viên DTP Tech Club."
        icon={<ImageIcon size={22} />}
      />
      <GalleryGrid images={galleryImages} />
    </div>
  )
}

export default GalleryPage
