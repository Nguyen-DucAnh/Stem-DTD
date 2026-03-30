import type { SoftwareTool } from '../types'

export const softwareTools: SoftwareTool[] = [
  {
    id: 1,
    name: 'Tinkercad',
    logo: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?auto=format&fit=crop&w=800&q=80',
    description: 'Nền tảng mô phỏng mạch điện và thiết kế 3D trực quan cho học sinh mới bắt đầu.',
    suitableFor: 'Học sinh lớp 6-9 yêu thích chế tạo và STEM cơ bản.',
    benefits: ['Dễ sử dụng', 'Mô phỏng online', 'Hỗ trợ Arduino cơ bản'],
    level: 'Cơ bản',
  },
  {
    id: 2,
    name: 'Scratch',
    logo: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80',
    description: 'Ngôn ngữ lập trình kéo thả giúp học sinh xây dựng trò chơi và câu chuyện tương tác.',
    suitableFor: 'Thành viên mới làm quen lập trình tư duy logic.',
    benefits: ['Kéo thả trực quan', 'Nhiều tài nguyên học tập', 'Tạo game nhanh'],
    level: 'Cơ bản',
  },
  {
    id: 3,
    name: 'AutoCAD cơ bản',
    logo: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    description: 'Phần mềm thiết kế kỹ thuật 2D phù hợp cho học sinh yêu thích bản vẽ cơ khí.',
    suitableFor: 'Học sinh lớp 8-9 muốn khám phá thiết kế kỹ thuật.',
    benefits: ['Nâng cao tư duy không gian', 'Làm quen tiêu chuẩn bản vẽ', 'Ứng dụng thực tế'],
    level: 'Trung bình',
  },
  {
    id: 4,
    name: 'SketchUp',
    logo: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=800&q=80',
    description: 'Công cụ dựng hình 3D thân thiện để thiết kế công trình, mô hình lớp học thông minh.',
    suitableFor: 'Học sinh đam mê thiết kế kiến trúc và mô hình sáng tạo.',
    benefits: ['Dựng hình nhanh', 'Thư viện mẫu phong phú', 'Trình bày trực quan'],
    level: 'Trung bình',
  },
  {
    id: 5,
    name: 'Canva cho thuyết trình kỹ thuật',
    logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    description: 'Nền tảng thiết kế slide, infographic và poster để trình bày dự án rõ ràng, sinh động.',
    suitableFor: 'Mọi thành viên CLB khi cần báo cáo sản phẩm.',
    benefits: ['Kho mẫu đẹp', 'Chỉnh sửa nhanh', 'Phù hợp làm nhóm'],
    level: 'Cơ bản',
  },
]
