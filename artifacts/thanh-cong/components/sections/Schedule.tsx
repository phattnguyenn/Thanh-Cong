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

        <RevealText className="mb-8 md:mb-12 max-w-4xl">
          <h2
            className="font-heading font-semibold text-ink"
            style={{ fontSize: 'clamp(28px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
          >
            Liên Hệ Ngay Để Được Xếp Lịch Học Sớm Nhất
          </h2>
        </RevealText>

        {/* Unified dark panel — aesthetic gradient + grid backdrop */}
        <div className="relative bg-dark-bg rounded-3xl overflow-hidden ring-1 ring-white/5">
          {/* Decorative backdrop */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-30 blur-3xl"
            style={{ background: 'radial-gradient(circle, #DA251D 0%, transparent 70%)' }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #F0A500 0%, transparent 70%)' }}
          />

          {/* Top: CTA */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-10 md:p-14 lg:p-16">
            {/* Left — eyebrow + headline + sub */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-5 md:mb-7 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-white/80">
                  Tư Vấn Miễn Phí 24/7
                </span>
              </div>
              <h3
                className="font-heading font-semibold text-white leading-[1.08] mb-5 md:mb-6"
                style={{ fontSize: 'clamp(24px, 4vw, 56px)', letterSpacing: '-0.015em' }}
              >
                Gọi Hoặc Nhắn Zalo —{' '}
                <span className="italic font-light text-white/60">Trả Lời Trong 15 Phút</span>
              </h3>
              <p className="text-white/65 text-[14px] md:text-[16px] leading-relaxed max-w-md">
                Đội ngũ tư vấn giúp bạn chọn khóa học phù hợp và xếp lịch khai giảng sớm nhất theo nhu cầu cá nhân.
              </p>
            </div>

            {/* Right — hotline card + buttons */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-12 flex flex-col justify-center">
              {/* Hotline card */}
              <div className="rounded-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 p-5 md:p-6 mb-4 md:mb-5 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center">
                    <Phone size={13} className="text-accent" />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/50">
                    Hotline · Bấm để gọi
                  </p>
                </div>
                <a
                  href="tel:0867741919"
                  className="font-heading font-bold text-white hover:text-accent transition-colors block whitespace-nowrap tabular-nums leading-none"
                  style={{
                    fontSize: 'clamp(24px, 3.6vw, 44px)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  0867 741 919
                </a>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://zalo.me/0867741919"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex-1 inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white rounded-full px-6 py-4 font-mono text-[12px] uppercase tracking-widest transition-all hover:shadow-lg hover:shadow-accent/30"
                >
                  <MessageCircle size={16} />
                  Chat Zalo
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="tel:0867741919"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white rounded-full px-6 py-4 font-mono text-[12px] uppercase tracking-widest transition-colors"
                >
                  <Phone size={16} />
                  Gọi Ngay
                </a>
              </div>
            </div>
          </div>

          {/* Bottom strip: 3 highlights */}
          <div className="relative grid grid-cols-1 md:grid-cols-3 border-t border-white/10 bg-black/20">
            {highlights.map((h, i) => {
              const Icon = h.icon
              return (
                <div
                  key={h.title}
                  className={`group flex items-start gap-4 p-6 md:p-8 lg:p-10 transition-colors hover:bg-white/[0.03] ${
                    i < highlights.length - 1 ? 'md:border-r border-white/10' : ''
                  } ${i > 0 ? 'border-t md:border-t-0 border-white/10' : ''}`}
                >
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 group-hover:border-accent/40 transition-colors">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-semibold text-white text-[15px] md:text-[16px] mb-1 md:mb-1.5 leading-tight">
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
