import { useState } from 'react'
import { motion } from 'framer-motion'

interface FormValues {
  fullName: string
  email: string
  phone: string
  className: string
  message: string
}

const initialValues: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  className: '',
  message: '',
}

function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<Partial<FormValues>>({})
  const [success, setSuccess] = useState(false)

  function validate() {
    const nextErrors: Partial<FormValues> = {}
    if (!values.fullName.trim()) nextErrors.fullName = 'Vui lòng nhập họ tên.'
    if (!values.email.includes('@')) nextErrors.email = 'Email chưa hợp lệ.'
    if (values.phone.trim().length < 10) nextErrors.phone = 'Số điện thoại chưa hợp lệ.'
    if (!values.className.trim()) nextErrors.className = 'Vui lòng nhập lớp.'
    if (!values.message.trim()) nextErrors.message = 'Vui lòng nhập nội dung muốn tìm hiểu.'
    return nextErrors
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSuccess(true)
    setValues(initialValues)
  }

  return (
    <motion.form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <div>
        <input
          value={values.fullName}
          onChange={(event) => setValues({ ...values, fullName: event.target.value })}
          placeholder="Họ và tên"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
        />
        {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <input
            value={values.email}
            onChange={(event) => setValues({ ...values, email: event.target.value })}
            placeholder="Email"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
        </div>
        <div>
          <input
            value={values.phone}
            onChange={(event) => setValues({ ...values, phone: event.target.value })}
            placeholder="Số điện thoại"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
        </div>
      </div>
      <div>
        <input
          value={values.className}
          onChange={(event) => setValues({ ...values, className: event.target.value })}
          placeholder="Lớp"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
        />
        {errors.className && <p className="mt-1 text-xs text-rose-600">{errors.className}</p>}
      </div>
      <div>
        <textarea
          value={values.message}
          onChange={(event) => setValues({ ...values, message: event.target.value })}
          placeholder="Nội dung muốn tìm hiểu"
          rows={4}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
        />
        {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
      </div>
      <button type="submit" className="rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:shadow-lg">
        Gửi đăng ký
      </button>
      {success && <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">Đăng ký thành công! CLB sẽ liên hệ với bạn sớm nhất.</p>}
    </motion.form>
  )
}

export default ContactForm
