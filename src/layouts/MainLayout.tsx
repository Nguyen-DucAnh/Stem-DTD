import { Outlet } from 'react-router-dom'
import BackToTopButton from '../components/BackToTopButton'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

function MainLayout() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-foreground transition-colors duration-500">
      {/* Dynamic background accents */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 opacity-60">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-100/50 blur-[120px] animate-pulse" />
        <div className="absolute top-[20%] right-[-5%] w-[40%] h-[40%] rounded-full bg-purple-100/40 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[45%] h-[45%] rounded-full bg-blue-50/60 blur-[110px]" />
      </div>

      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}


export default MainLayout
