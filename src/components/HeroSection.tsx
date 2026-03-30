import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bot, Zap, Code, Sparkles } from 'lucide-react'

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[3rem] bg-slate-900 py-20 px-8 text-white shadow-2xl lg:py-32 translate-y-12 mb-12">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] rounded-full bg-indigo-600/30 blur-[120px]" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[100px]" />
      
      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-bold text-indigo-400 border border-indigo-500/20 mb-8">
                <Sparkles size={16} />
                <span>CÂU LẠC BỘ CÔNG NGHỆ THẾ HỆ MỚI</span>
              </div>
              
              <h1 className="text-5xl font-black leading-[1.1] tracking-tight sm:text-7xl">
                Nơi Ý Tưởng <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                  Trở Thành Hiện Thực
                </span>
              </h1>
              
              <p className="mt-8 max-w-xl text-lg font-medium text-slate-400 leading-relaxed">
                Chào mừng bạn đến với STEM Club - Sân chơi sáng tạo dành cho những nhà phát minh trẻ tại Đoàn Thị Điểm. Cùng nhau khám phá Robotics, IoT và Lập trình.
              </p>

              <div className="mt-12 flex flex-wrap gap-4">
                <Link to="/lien-he" className="btn-primary flex items-center gap-2 group !text-base">
                  <span>Bắt đầu hành trình</span>
                  <Zap size={18} className="transition-transform group-hover:scale-125" />
                </Link>
                <Link to="/du-an" className="btn-secondary !bg-transparent !text-white !border-white/20 hover:!border-white/40 !text-base">
                  Xem dự án
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-4">
                  <FeatureBox icon={<Bot className="text-indigo-400" />} title="Robotics" delay={0.4} />
                  <FeatureBox icon={<Code className="text-purple-400" />} title="Programming" delay={0.5} />
                </div>
                <div className="space-y-4 pt-8">
                  <FeatureBox icon={<Zap className="text-yellow-400" />} title="IoT" delay={0.6} />
                  <FeatureBox icon={<Sparkles className="text-pink-400" />} title="Innovation" delay={0.7} />
                </div>
              </div>
              
              {/* Floating glow effect behind icons */}
              <div className="absolute inset-0 bg-indigo-500/10 blur-[80px] -z-10" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeatureBox({ icon, title, delay }: { icon: React.ReactNode, title: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-dark flex flex-col items-center justify-center rounded-[2rem] p-6 text-center transition-all hover:scale-105 border-white/5"
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 shadow-inner">
        {icon}
      </div>
      <h3 className="font-bold text-white tracking-wide">{title}</h3>
    </motion.div>
  )
}

export default HeroSection

