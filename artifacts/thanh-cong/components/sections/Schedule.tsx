import { ArrowRight, Phone, Calendar, Clock, MessageCircle } from 'lucide-react'
import RevealText from '@/components/RevealText'

const highlights = [
  {
    icon: Calendar,
    title: 'Khai Giảng Liên Tục',
    desc: 'Mở lớp mới định kỳ — không phải chờ đợi.',
  },
  {
    icon: Clock,
    title: 'Lịch Học Linh Hoạt',
    desc: 'Sáng / chiều / tối / cuối tuần — chọn giờ phù hợp.',
  },
  {
    icon: Phone,
    title: 'Tư Vấn Miễn Phí',
    desc: 'Hotline 24/7 — phản hồi trong 15 phút.',
  },
]

export default function Schedule() {
  return (
    <section id="lich-khai-giang" className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Lịch Khai Giảng
          </span>
        </div>

        <RevealText className="mb-12 max-w-4xl">
          <h2
            className="font-heading font-semibold text-ink"
            style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
          >
            Liên Hệ Ngay Để Được Xếp Lịch Học Sớm Nhất
          </h2>
        </RevealText>

        {/* Unified dark panel */}
        <div className="bg-dark-bg rounded-3xl overflow-hidden">
          {/* Top: CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 p-10 md:p-14 lg:p-16">
            {/* Left — eyebrow + headline + sub */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-white/70">
                  Tư Vấn Miễn Phí 24/7
                </span>
              </div>
              <h3
                className="font-heading font-semibold text-white leading-[1.1] mb-5"
                style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
              >
                Gọi Hoặc Nhắn Zalo — Tư Vấn Viên Trả Lời Trong 15 Phút
              </h3>
              <p className="text-white/70 text-[16px] leading-relaxed max-w-md">
                Đội ngũ tư vấn giúp bạn chọn khóa học phù hợp và xếp lịch khai giảng sớm nhất theo nhu cầu cá nhân.
              </p>
            </div>

            {/* Right — hotline + buttons */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-12 flex flex-col justify-center">
              <p className="font-mono text-[11px] uppercase tracking-widest text-white/50 mb-3">
                Hotline
              </p>
              <a
                href="tel:0867741919"
                className="font-heading font-bold text-white leading-none hover:text-accent transition-colors mb-8 block"
                style={{ fontSize: 'clamp(36px, 5vw, 64px)', letterSpacing: '-0.02em' }}
              >
                0867 741 919
              </a>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://zalo.me/0867741919"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white rounded-full px-6 py-4 font-mono text-[12px] uppercase tracking-widest transition-colors"
                >
                  <MessageCircle size={16} />
                  Chat Zalo
                  <ArrowRight size={14} />
                </a>
                <a
                  href="tel:0867741919"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white rounded-full px-6 py-4 font-mono text-[12px] uppercase tracking-widest transition-colors"
                >
                  <Phone size={16} />
                  Gọi Ngay
                </a>
              </div>
            </div>
          </div>

          {/* Bottom strip: 3 highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/10">
            {highlights.map((h, i) => {
              const Icon = h.icon
              return (
                <div
                  key={h.title}
                  className={`flex items-start gap-4 p-8 lg:p-10 ${
                    i < highlights.length - 1 ? 'md:border-r border-white/10' : ''
                  } ${i > 0 ? 'border-t md:border-t-0 border-white/10' : ''}`}
                >
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-semibold text-white text-[16px] mb-1.5 leading-tight">
                      {h.title}
                    </h4>
                    <p className="text-white/60 text-[13px] leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
