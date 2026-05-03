import Image from 'next/image'
import RevealText from '@/components/RevealText'

const tiles = [
  {
    src: '/images/fleet-red-cars-wide.png',
    title: 'Đội Xe Sedan',
    caption: 'Toyota Vios đời mới, đầy đủ tem chuẩn Bộ GTVT.',
    span: 'md:col-span-2',
    aspect: 'aspect-[4/3] md:aspect-[16/10]',
  },
  {
    src: '/images/training-car-stop.png',
    title: 'Bài Thi Sa Hình',
    caption: 'Sân tập đạt chuẩn — đầy đủ biển báo, vạch dừng.',
    span: '',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/images/yard-overview.png',
    title: 'Sân Tập Quy Mô',
    caption: 'Sân tập rộng rãi tại Hiệp Phước, TP. Hồ Chí Minh.',
    span: '',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/images/fleet-yard-2.png',
    title: 'Đội Xe Tải Hạng C1',
    caption: 'Xe tải Isuzu 3.5 tấn — đào tạo C1 chuyên nghiệp.',
    span: 'md:col-span-2',
    aspect: 'aspect-[4/3] md:aspect-[16/10]',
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {tiles.map((tile) => (
            <div
              key={tile.src}
              className={`group relative ${tile.aspect} ${tile.span} rounded-2xl overflow-hidden border border-bg-tertiary`}
            >
              <Image
                src={tile.src}
                alt={tile.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="absolute inset-0 p-5 md:p-6 flex flex-col justify-end">
                <h3 className="font-heading font-semibold text-white text-lg md:text-xl mb-1 leading-tight">
                  {tile.title}
                </h3>
                <p className="text-white/80 text-[12px] md:text-[13px] leading-relaxed">{tile.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
