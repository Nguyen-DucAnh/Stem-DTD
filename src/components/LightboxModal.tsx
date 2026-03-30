import { X } from 'lucide-react'
import type { GalleryImage } from '../types'

interface LightboxModalProps {
  image: GalleryImage | null
  onClose: () => void
}

function LightboxModal({ image, onClose }: LightboxModalProps) {
  if (!image) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/75 p-4" onClick={onClose}>
      <div className="relative max-w-4xl overflow-hidden rounded-2xl bg-white" onClick={(event) => event.stopPropagation()}>
        <button type="button" onClick={onClose} className="absolute right-3 top-3 rounded-full bg-slate-900/70 p-2 text-white">
          <X size={18} />
        </button>
        <img src={image.src} alt={image.alt} className="max-h-[80vh] w-full object-cover" />
        <p className="p-4 text-sm text-slate-700">{image.alt}</p>
      </div>
    </div>
  )
}

export default LightboxModal
