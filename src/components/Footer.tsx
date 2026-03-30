function Footer() {
  return (
    <footer className="mt-24 bg-slate-950 text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        <div>
          <h3 className="text-lg font-semibold">DTP Tech Club</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Câu lạc bộ Sáng tạo Công nghệ - THCS Đoàn Thị Điểm
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Liên hệ</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>Email: dtptechclub@doanthidiem.edu.vn</li>
            <li>Điện thoại: 024 3 123 4567</li>
            <li>Địa chỉ: Khu đô thị Mỹ Đình, Nam Từ Liêm, Hà Nội</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Thời gian sinh hoạt</h3>
          <p className="mt-3 text-sm text-slate-300">
            Chiều thứ Bảy hằng tuần (14:00 - 16:30) tại phòng Tin học và phòng STEM.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Liên kết nhanh</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>Trang chủ</li>
            <li>Dự án sáng tạo</li>
            <li>Bài viết công nghệ</li>
            <li>Đăng ký thành viên mới</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-700 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} DTP Tech Club. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
