import Image from 'next/image'
import RevealText from '@/components/RevealText'

const tiles = [
  {
    src: '/images/fleet-red-cars-wide.png',
    eyebrow: '01 / Đội Xe',
    title: 'Đội Xe Sedan Đời Mới',
    caption: 'Toyota Vios chuẩn Bộ GTVT — đồng bộ tem, an toàn tuyệt đối.',
  },
  {
    src: '/images/training-car-stop.png',
    eyebrow: '02 / Sân Tập',
    title: 'Sa Hình Đạt Chuẩn',
    caption: 'Đầy đủ biển báo, vạch dừng — luyện đúng môi trường thi.',
  },
  {
    src: '/images/yard-overview.png',
    eyebrow: '03 / Cơ Sở',
    title: 'Sân Tập Quy Mô',
    caption: 'Sân rộng tại Hiệp Phước, TP.HCM — đủ tiêu chuẩn sát hạch.',
  },
  {
    src: '/images/fleet-yard-2.png',
    eyebrow: '04 / Đội Xe',
    title: 'Đội Xe Tải Hạng C1',
    caption: 'Isuzu 3.5 tấn — đào tạo bằng C1 chuyên nghiệp.',
  },
]

export default function FleetShowcase() {
  return (
    <section className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Sân Tập &amp; Đội Xe
          </span>
        </div>

        <RevealText className="mb-10 md:mb-16 max-w-3xl">
          <h2
            className="font-heading font-semibold text-ink"
            style={{ fontSize: 'clamp(28px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
          >
            Sân Tập Hiện Đại,<br />Xe Đời Mới Nhất
          </h2>
        </RevealText>

        {/* Mobile: horizontal scroll (Apple App Store style) */}
        <div className="md:hidden h-scroll" style={{ scrollPaddingInline: '20px' }}>
          {tiles.map((tile, idx) => (
            <div
              key={tile.src}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-bg-tertiary flex-shrink-0"
              style={{
                flex: '0 0 calc(100vw - 80px)',
                maxWidth: '320px',
                scrollMarginInlineStart: idx === 0 ? '20px' : undefined,
              }}
            >
              <Image
                src={tile.src}
                alt={tile.title}
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(28,24,23,0.95) 100%)' }}
              />
              <div className="absolute inset-0 p-5 flex flex-col justify-end">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/60 mb-2">
                  {tile.eyebrow}
                </span>
                <h3 className="font-heading font-semibold text-white text-lg mb-1 leading-tight">
                  {tile.title}
                </h3>
                <p className="text-white/80 text-[12px] leading-relaxed">{tile.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: uniform 2×2 bento grid for cohesion */}
        <div className="hidden md:grid md:grid-cols-2 gap-4 lg:gap-5">
          {tiles.map((tile) => (
            <div
              key={tile.src}
              className="group relative aspect-[16/10] rounded-2xl overflow-hidden border border-bg-tertiary bg-bg-tertiary"
            >
              <Image
                src={tile.src}
                alt={tile.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Unified gradient — strong bottom, subtle top */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(28,24,23,0.15) 0%, transparent 35%, transparent 50%, rgba(28,24,23,0.85) 100%)',
                }}
              />
              {/* Top-right index chip for visual rhythm */}
              <div className="absolute top-5 right-5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white">
                  {tile.eyebrow}
                </span>
              </div>
              <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end">
                <h3 className="font-heading font-semibold text-white text-xl lg:text-2xl mb-1.5 leading-tight">
                  {tile.title}
                </h3>
                <p className="text-white/85 text-[13px] lg:text-sm leading-relaxed max-w-md">
                  {tile.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
