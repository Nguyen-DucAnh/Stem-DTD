import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 1,
    name: 'Mô hình robot dò đường mini',
    image: 'https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?auto=format&fit=crop&w=900&q=80',
    description: 'Robot dùng cảm biến hồng ngoại để nhận diện vạch màu và tự động di chuyển.',
    technologies: ['Arduino', 'Cảm biến IR', 'Lập trình C++'],
    team: 'Nhóm Sao Băng - 8A1',
  },
  {
    id: 2,
    name: 'Hệ thống tưới cây tự động',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80',
    description: 'Thiết bị đo độ ẩm đất và tưới nước tự động giúp chăm sóc cây hiệu quả.',
    technologies: ['Micro:bit', 'Cảm biến độ ẩm', 'Mạch relay'],
    team: 'Nhóm Green Tech - 7A3',
  },
  {
    id: 3,
    name: 'Mô hình nhà thông minh',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80',
    description: 'Mô phỏng hệ thống đèn, quạt tự động theo ánh sáng và nhiệt độ môi trường.',
    technologies: ['ESP32', 'IoT cơ bản', 'Tinkercad'],
    team: 'Nhóm Future Home - 7A2',
  },
  {
    id: 4,
    name: 'Thiết kế 3D trường học xanh',
    image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=900&q=80',
    description: 'Bản thiết kế không gian học tập xanh trên SketchUp với nhiều khu sáng tạo.',
    technologies: ['SketchUp', 'Canva', 'Kỹ năng thuyết trình'],
    team: 'Nhóm Dream Builder - 6A4',
  },
  {
    id: 5,
    name: 'Máy phân loại rác thông minh STEM',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80',
    description: 'Mô hình nhận biết vật liệu cơ bản và phân loại rác thành 2 ngăn riêng.',
    technologies: ['Scratch for Arduino', 'Servo', 'Thiết kế cơ khí đơn giản'],
    team: 'Nhóm Eco Innovators - 8A2',
  },
  {
    id: 6,
    name: 'Đèn học chống cận điều chỉnh thông minh',
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80',
    description: 'Đèn bàn có thể thay đổi độ sáng theo khoảng cách mắt để hỗ trợ học tập an toàn.',
    technologies: ['Cảm biến khoảng cách', 'Mạch LED', 'Lập trình nhúng'],
    team: 'Nhóm Bright Mind - 9A1',
  },
]
