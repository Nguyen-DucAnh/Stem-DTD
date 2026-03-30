import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-8 text-center shadow-sm">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-200/50 blur-2xl" />
      <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-indigo-200/50 blur-2xl" />
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">404</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-800">Không tìm thấy trang</h1>
      <p className="mt-3 max-w-lg text-slate-600">
        Có thể đường dẫn đã thay đổi hoặc trang chưa được cập nhật. Bạn quay về trang chủ để tiếp tục khám phá nhé.
      </p>
      <Link to="/" className="mt-6 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:shadow-lg">
        Về trang chủ
      </Link>
    </div>
  )
}

export default NotFoundPage
