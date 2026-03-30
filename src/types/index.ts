export type ArticleCategory =
  | 'Sản phẩm khoa học công nghệ'
  | 'Chia sẻ học tập'
  | 'Hướng dẫn công nghệ'
  | 'Hoạt động câu lạc bộ'

export interface Article {
  id: number
  slug: string
  title: string
  thumbnail: string
  cover: string
  description: string
  category: ArticleCategory
  date: string
  author: string
  content: string[]
}

export interface Project {
  id: number
  name: string
  image: string
  description: string
  technologies: string[]
  team: string
}

export interface SoftwareTool {
  id: number
  name: string
  logo: string
  description: string
  suitableFor: string
  benefits: string[]
  level: 'Cơ bản' | 'Trung bình' | 'Nâng cao'
}

export interface GalleryImage {
  id: number
  src: string
  alt: string
}

export interface Testimonial {
  id: number
  name: string
  role: string
  message: string
  avatar: string
}

export interface FaqItem {
  id: number
  question: string
  answer: string
}

export interface ClubStat {
  label: string
  value: number
  suffix?: string
}
