import { Target, MapPinned, Monitor, HeartHandshake } from 'lucide-react'
import RevealText from '@/components/RevealText'
import CountUp from '@/components/CountUp'

const stats = [
  { value: 1000, suffix: '+', label: 'Học Viên / Năm' },
  { value: 92, suffix: '%', label: 'Tỷ Lệ Đậu' },
  { value: 16, suffix: '+', label: 'Năm Kinh Nghiệm' },
  { value: 24, suffix: '/7', label: 'Hỗ Trợ Học Viên' },
]

const pillars = [
  {
    icon: Target,
    title: 'Sân Tập Chuẩn Mẫu Sân Sát Hạch',
    desc: 'Sân tập được thiết kế chuẩn mẫu theo sân sát hạch — học viên làm quen môi trường thi thực tế ngay từ buổi đầu.',
  },
  {
    icon: MapPinned,
    title: 'Sân Sát Hạch Tại Chỗ',
    desc: 'Có sân sát hạch ngay tại trung tâm — học viên được dợt xe cảm ứng trước khi thi chính thức.',
  },
  {
    icon: Monitor,
    title: '10+ Cabin Mô Phỏng Đời Mới',
    desc: 'Hệ thống cabin mô phỏng hiện đại theo chuẩn Bộ GTVT — luyện thao tác cơ bản trong môi trường an toàn.',
  },
  {
    icon: HeartHandshake,
    title: 'Hỗ Trợ Trọn Vẹn',
    desc: 'Hỗ trợ xuyên suốt từ đăng ký đến nhận bằng — lịch học linh hoạt theo nhu cầu cá nhân.',
  },
]

export default function WhyUsStats() {
  return (
    <section className="section-padding bg-bg-primary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Vì Sao Chọn Thành Công
          </span>
        </div>

        {/* H2 */}
        <RevealText className="mb-10 max-w-3xl">
          <h2
            className="font-heading font-semibold text-ink leading-none"
            style={{ fontSize: 'clamp(28px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
          >
            Tại Sao Hơn 1.000 Học Viên<br />Mỗi Năm Tin Chọn Thành Công?
          </h2>
        </RevealText>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-bg-tertiary rounded-2xl overflow-hidden bg-bg-secondary">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center py-6 md:py-10 px-4 md:px-6 ${
                i > 0 ? 'border-l border-bg-tertiary' : ''
              } ${i >= 2 ? 'border-t lg:border-t-0 border-bg-tertiary' : ''}`}
            >
              <span
                className="font-heading font-semibold text-ink leading-none mb-2 md:mb-3 whitespace-nowrap"
                style={{ fontSize: 'clamp(28px, 4.2vw, 64px)' }}
              >
                <CountUp end={stat.value} suffix={stat.suffix} />
              </span>
              <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-text-dim text-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Divider between stats and pillars */}
        <div className="my-10 md:my-12 h-px bg-bg-tertiary" />

        {/* Pillars — h-scroll mobile, grid desktop */}
        <div className="h-scroll sm:hidden">
          {pillars.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-bg-tertiary border-t-2 border-t-accent bg-bg-secondary p-6 flex flex-col"
                style={{ flex: '0 0 75%', maxWidth: '260px' }}
              >
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-ink text-[16px] mb-2 leading-tight">
                  {p.title}
                </h3>
                <p className="text-text-dim text-[13px] leading-relaxed">{p.desc}</p>
              </div>
            )
          })}
        </div>

        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {pillars.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.title}
                className="reveal-card group relative overflow-hidden rounded-2xl border border-bg-tertiary border-t-2 border-t-accent hover:border-accent transition-colors duration-300"
              >
                {/* Base layer (light) */}
                <div className="bg-bg-secondary p-6 flex flex-col h-full min-h-[220px] md:min-h-[260px]">
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 md:mb-6">
                    <Icon size={22} className="text-accent" />
                  </div>
                  <h3 className="font-heading font-semibold text-ink text-base md:text-lg mb-2 md:mb-3 leading-tight">
                    {p.title}
                  </h3>
                  <p className="text-text-dim text-[13px] md:text-[14px] leading-relaxed">{p.desc}</p>
                </div>

                {/* Reveal overlay (accent) — expands from icon position on hover */}
                <div
                  aria-hidden
                  className="reveal-overlay absolute inset-0 bg-accent p-6 flex flex-col"
                >
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-white/15 ring-1 ring-white/30 flex items-center justify-center mb-5 md:mb-6">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-heading font-semibold text-white text-base md:text-lg mb-2 md:mb-3 leading-tight">
                    {p.title}
                  </h3>
                  <p className="text-white/90 text-[13px] md:text-[14px] leading-relaxed">{p.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
