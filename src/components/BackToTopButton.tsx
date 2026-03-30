import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 350)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-50 rounded-full bg-sky-600 p-3 text-white shadow-lg transition hover:bg-sky-700"
      aria-label="Lên đầu trang"
    >
      <ArrowUp size={20} />
    </button>
  )
}

export default BackToTopButton
