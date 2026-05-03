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
          {/* Left: highlights */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4">
            {highlights.map((h) => {
              const Icon = h.icon
              return (
                <div
                  key={h.title}
                  className="bg-bg-primary rounded-2xl border border-bg-tertiary p-7 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <h3 className="font-heading font-semibold text-ink text-[17px] mb-2 leading-tight">
                    {h.title}
                  </h3>
                  <p className="text-text-dim text-[14px] leading-relaxed">{h.desc}</p>
                </div>
              )
            })}
          </div>

          {/* Right: CTA card */}
          <div className="lg:col-span-2">
            <div className="h-full rounded-2xl bg-dark-bg p-10 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-white/60 mb-4">
                  Tư Vấn Miễn Phí 24/7
                </p>
                <h3
                  className="font-heading font-semibold text-white leading-tight mb-4"
                  style={{ fontSize: 'clamp(28px, 3vw, 40px)' }}
                >
                  Gọi ngay để giữ chỗ lớp gần nhất
                </h3>
                <p className="text-white/70 text-[15px] leading-relaxed mb-8">
                  Đội ngũ tư vấn sẽ giúp bạn chọn khóa học phù hợp và xếp lịch khai giảng sớm nhất theo nhu cầu của bạn.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <a
                  href="tel:0867741919"
                  className="font-heading font-semibold text-white text-[36px] leading-none hover:text-accent transition-colors"
                >
                  0867 741 919
                </a>
                <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" fullWidth>
                  Đăng Ký Tư Vấn
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
