'use client'
import { useState } from 'react'
import { ArrowUpRight, Phone, MapPin } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'
import { motion } from 'framer-motion'
import { fadeUpVariants, defaultViewport } from '@/lib/motion'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactSection() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    note: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')
    try {
      const res = await fetch('https://formspree.io/f/myknkpjk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setFormState('success')
        setFormData({ name: '', phone: '', email: '', course: '', note: '' })
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
    setTimeout(() => setFormState('idle'), 5000)
  }

  const inputCls =
    'w-full bg-transparent border-0 border-b border-bg-tertiary text-white text-[16px] placeholder-text-dim py-3 focus:outline-none focus:border-accent transition-colors duration-300 font-body'
  const inputProps = { suppressHydrationWarning: true, autoComplete: 'off' as const }
  const labelCls = 'font-mono text-[11px] uppercase tracking-widest text-text-dim block mb-2'

  return (
    <section id="lien-he" className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[13px] uppercase tracking-[0.08em] text-accent">
                Đăng Ký Tư Vấn
              </span>
            </div>

            <RevealText className="mb-8">
              <h2
                className="font-heading font-semibold text-white"
                style={{ fontSize: 'clamp(36px, 4.5vw, 64px)', lineHeight: 1.0, letterSpacing: '-0.015em' }}
              >
                Một Quyết Định Thay Đổi Sự Tự Do Di Chuyển
              </h2>
            </RevealText>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="flex flex-col gap-4 mb-10"
            >
              {[
                'Tư vấn hoàn toàn miễn phí, không ràng buộc',
                'Hỗ trợ học phí trả góp linh hoạt',
                'Bảo hành thi lại miễn phí nếu chưa đậu',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" />
                  <span className="text-text-muted text-[16px] leading-relaxed">{item}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="flex flex-col gap-4 pt-8 border-t border-bg-tertiary"
            >
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-1">
                    Hotline
                  </p>
                  <a href="tel:0867741919" className="font-heading font-semibold text-white text-xl hover:text-accent transition-colors">
                    0867 741 919
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-1">
                    Địa Chỉ
                  </p>
                  <p className="text-text-muted text-[15px] leading-relaxed">
                    1184 Nguyễn Văn Tạo, Long Thới, Nhà Bè, TP.HCM
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right - Form */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <div className="bg-bg-primary rounded-2xl p-10 md:p-12 border border-bg-tertiary">
              {formState === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                    <ArrowUpRight size={28} className="text-accent" />
                  </div>
                  <h3 className="font-heading font-semibold text-white text-2xl mb-3">
                    Đăng Ký Thành Công!
                  </h3>
                  <p className="text-text-muted text-[16px]">
                    Chúng tôi sẽ liên hệ với bạn trong vòng 24 giờ.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                  <div>
                    <label className={labelCls}>Họ và Tên *</label>
                    <input
                      {...inputProps}
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Nhập họ và tên"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Số Điện Thoại *</label>
                    <input
                      {...inputProps}
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      type="tel"
                      pattern="(0[3|5|7|8|9])+([0-9]{8})\b"
                      placeholder="0867 741 919"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Email</label>
                    <input
                      {...inputProps}
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="email@example.com"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Khóa Học Quan Tâm</label>
                    <select
                      suppressHydrationWarning
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      className={`${inputCls} cursor-pointer`}
                    >
                      <option value="" className="bg-bg-secondary">Chọn khóa học</option>
                      <option value="B Tự Động" className="bg-bg-secondary">B Tự Động</option>
                      <option value="B Cơ Khí" className="bg-bg-secondary">B Cơ Khí</option>
                      <option value="C1" className="bg-bg-secondary">C1</option>
                      <option value="Chưa quyết định" className="bg-bg-secondary">Chưa quyết định</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Ghi Chú</label>
                    <textarea
                      suppressHydrationWarning
                      autoComplete="off"
                      name="note"
                      value={formData.note}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Câu hỏi hoặc yêu cầu của bạn..."
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  {formState === 'error' && (
                    <p className="text-red-400 font-mono text-[12px]">
                      Có lỗi xảy ra. Vui lòng thử lại hoặc gọi hotline.
                    </p>
                  )}

                  <PillButton
                    type="submit"
                    variant="primary"
                    icon={ArrowUpRight}
                    fullWidth
                  >
                    {formState === 'submitting' ? 'Đang Gửi...' : 'Gửi Đăng Ký'}
                  </PillButton>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
