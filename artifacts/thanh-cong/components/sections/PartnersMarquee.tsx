const partners = [
  { src: '/images/partner-day-nghe-nha-be.png', alt: 'Trung Tâm Dạy Nghề Nhà Bè' },
  { src: '/images/partner-thanh-danh.png', alt: 'Thành Danh' },
  { src: '/images/partner-thai-son.png', alt: 'Thai Son Group' },
  { src: '/images/partner-thien-tai.png', alt: 'Thiên Tài' },
  { src: '/images/partner-day-nghe.png', alt: 'Trung Tâm Dạy Nghề' },
  { src: '/images/partner-thong-nhat.png', alt: 'Thống Nhất' },
  { src: '/images/partner-dn-dt-laixe.png', alt: 'DN & ĐT Lái Xe' },
]

function LogoTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={ariaHidden || undefined}
    >
      {partners.map((p, i) => (
        <div key={i} className="shrink-0 px-6 md:px-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.src}
            alt={p.alt}
            className="object-contain h-10 md:h-16 w-auto select-none"
            draggable={false}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  )
}

export default function PartnersMarquee() {
  return (
    <section className="py-10 md:py-12 bg-bg-tertiary/40 border-y border-bg-tertiary overflow-hidden">
      <div className="container-wide mb-6 md:mb-8">
        <div className="flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Đối Tác Tin Cậy
          </span>
        </div>
      </div>

      {/* Marquee — two identical tracks side-by-side, animated as one. -50% lands exactly on duplicate's start → seamless loop. */}
      <div className="overflow-hidden">
        <div
          className="flex w-max animate-marquee"
          style={{ willChange: 'transform' }}
        >
          <LogoTrack />
          <LogoTrack ariaHidden />
        </div>
      </div>
    </section>
  )
}
