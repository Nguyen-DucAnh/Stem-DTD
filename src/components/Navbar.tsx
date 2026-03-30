import { Menu, X, Rocket } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Trang chủ' },
  { to: '/gioi-thieu', label: 'Giới thiệu' },
  { to: '/bai-viet', label: 'Bài viết' },
  { to: '/du-an', label: 'Dự án' },
  { to: '/phan-mem', label: 'Phần mềm' },
  { to: '/thu-vien-anh', label: 'Thư viện' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className={`glass relative flex items-center justify-between rounded-[2rem] px-6 py-3 transition-all duration-300 ${
          scrolled ? 'shadow-lg' : 'shadow-sm border-white/20'
        }`}>
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
              <Rocket size={24} />
            </div>
            <div className="hidden sm:block">
              <p className="text-xl font-black tracking-tight text-slate-900 leading-none">STEM CLUB</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-indigo-500">Đoàn Thị Điểm</p>
            </div>
          </NavLink>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink 
                key={item.to} 
                to={item.to} 
                className={({ isActive }) => `
                  relative rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300
                  ${isActive 
                    ? 'text-indigo-600 bg-indigo-50/50 shadow-[0_0_20px_rgba(99,102,241,0.1)]' 
                    : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }
                `}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:block">
            <NavLink
              to="/lien-he"
              className="btn-primary flex items-center gap-2 !px-6 !py-2.5 !text-sm"
            >
              Tham gia ngay
            </NavLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600 lg:hidden"
            aria-label="Mở menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="absolute left-0 right-0 top-full mt-4 px-4 lg:hidden"
          >
            <div className="glass overflow-hidden rounded-[2.5rem] p-4 shadow-2xl">
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) => `
                      rounded-2xl px-6 py-4 text-sm font-bold transition-all
                      ${isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-600 hover:bg-slate-50'}
                    `}
                  >
                    {item.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/lien-he"
                  className="mt-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 py-4 text-center text-sm font-bold text-white shadow-lg shadow-indigo-200"
                >
                  Tham gia câu lạc bộ
                </NavLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar

