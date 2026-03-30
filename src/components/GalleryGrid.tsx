import { motion } from 'framer-motion'
import { useState } from 'react'
import type { GalleryImage } from '../types'
import LightboxModal from './LightboxModal'

interface GalleryGridProps {
  images: GalleryImage[]
}

function GalleryGrid({ images }: GalleryGridProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {images.map((image, index) => (
          <motion.button
            key={image.id}
            type="button"
            onClick={() => setSelectedImage(image)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.03, duration: 0.4 }}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/70"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
          </motion.button>
        ))}
      </div>

      <LightboxModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </>
  )
}

export default GalleryGrid
