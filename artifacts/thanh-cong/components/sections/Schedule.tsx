import { ArrowRight, Phone, Calendar, Clock } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'

const highlights = [
  {
    icon: Calendar,
    title: 'Khai giảng liên tục',
    desc: 'Mở lớp định kỳ trong tuần — bạn không phải chờ đợi.',
  },
  {
    icon: Clock,
    title: 'Lịch học linh hoạt',
    desc: 'Sáng, chiều, tối, cuối tuần — phù hợp với lịch của bạn.',
  },
  {
    icon: Phone,
    title: 'Tư vấn miễn phí',
    desc: 'Gọi hotline để được xếp lịch học gần nhất với bạn.',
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

        <RevealText className="mb-16 max-w-3xl">
          <h2
            className="font-heading font-semibold text-ink"
            style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
          >
            Liên Hệ Ngay Để Được Xếp Lịch Học Sớm Nhất
          </h2>
        </RevealText>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: CTA card (centerpiece) */}
          <div className="lg:col-span-3">
            <div className="h-full rounded-2xl bg-dark-bg p-10 lg:p-12 flex flex-col justify-between gap-10 relative overflow-hidden">
              {/* subtle accent corner */}
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

              <div className="relative">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <p className="font-mono text-[11px] uppercase tracking-widest text-white/70">
                    Tư Vấn Miễn Phí 24/7
                  </p>
                </div>
                <h3
                  className="font-heading font-semibold text-white mb-5"
                  style={{ fontSize: 'clamp(28px, 3vw, 44px)', lineHeight: 1.1, letterSpacing: '-0.01em' }}
                >
                  Gọi ngay để giữ chỗ lớp gần nhất
                </h3>
                <p className="text-white/70 text-[15px] leading-relaxed max-w-md">
                  Đội ngũ tư vấn sẽ giúp bạn chọn khóa học phù hợp và xếp lịch khai giảng sớm nhất theo nhu cầu.
                </p>
              </div>

              <div className="relative flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-2">
                    Hotline
                  </p>
                  <a
                    href="tel:0867741919"
                    className="font-heading font-semibold text-white text-[40px] sm:text-[44px] leading-none hover:text-accent transition-colors tabular-nums"
                  >
                    0867 741 919
                  </a>
                </div>
                <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919">
                  Đăng Ký Tư Vấn
                </PillButton>
              </div>
            </div>
          </div>

          {/* Right: highlights stacked */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {highlights.map((h) => {
              const Icon = h.icon
              return (
                <div
                  key={h.title}
                  className="group bg-bg-primary rounded-2xl border border-bg-tertiary p-6 flex items-start gap-5 hover:border-accent/40 transition-colors flex-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:scale-105 transition-all duration-300">
                    <Icon size={20} className="text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading font-semibold text-ink text-[17px] mb-1.5 leading-tight">
                      {h.title}
                    </h3>
                    <p className="text-text-dim text-[14px] leading-relaxed">{h.desc}</p>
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
