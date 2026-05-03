'use client'
import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import RevealText from '@/components/RevealText'

const testimonials = [
  {
    quote:
      'Tôi đã thử học ở chỗ khác nhưng trượt sát hạch. Chuyển sang Thành Công — đậu ngay lần đầu. Giáo viên tận tình và chuyên nghiệp lắm.',
    name: 'Nguyễn Thị Lan',
    role: 'Hạng B Tự Động',
  },
  {
    quote:
      'Cabin điện tử mô phỏng thực sự giúp ích rất nhiều. Khi ra sân thật mình đã tự tin hơn hẳn so với các bạn chưa học cabin. Cảm ơn Thành Công.',
    name: 'Trần Văn Minh',
    role: 'Hạng B Cơ Khí',
  },
  {
    quote:
      'Hỗ trợ hồ sơ từ A đến Z, đăng ký nhanh, lịch học linh hoạt. Trung tâm đáng tin cậy nhất TP.HCM mà tôi từng gặp trong hơn 15 năm hoạt động.',
    name: 'Phạm Thị Hoa',
    role: 'Hạng C1',
  },
]

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const Card = ({ t }: { t: (typeof testimonials)[number] }) => (
    <div className="relative bg-bg-primary rounded-2xl p-6 md:p-8 border border-bg-tertiary border-t-2 border-t-accent h-full">
      <span
        className="absolute top-4 right-5 md:right-6 font-heading font-semibold text-ink leading-none pointer-events-none"
        style={{ fontSize: 'clamp(64px, 9vw, 96px)', opacity: 0.08 }}
        aria-hidden
      >
        "
      </span>
      <div className="flex items-center gap-1 mb-4 relative z-10" aria-label="5 sao">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star key={idx} size={16} fill="#F0A500" stroke="#F0A500" />
        ))}
      </div>
      <p className="font-heading text-ink text-base md:text-lg leading-relaxed mb-6 relative z-10">
        "{t.quote}"
      </p>
      <div className="border-t border-bg-tertiary pt-4">
        <p className="font-heading font-semibold text-ink text-[16px]">{t.name}</p>
        <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mt-1">
          {t.role}
        </p>
      </div>
    </div>
  )

  return (
    <section className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Học Viên Nói Gì
          </span>
        </div>

        <RevealText className="mb-10 max-w-2xl">
          <h2
            className="font-heading font-semibold text-ink"
            style={{ fontSize: 'clamp(28px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
          >
            Câu Chuyện Thật<br />Từ Học Viên Thành Công
          </h2>
        </RevealText>

        {/* Desktop: 3-col grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {testimonials.map((t, i) => (
                <div key={i} className="flex-shrink-0 w-full">
                  <Card t={t} />
                </div>
              ))}
            </div>
          </div>

          {/* Nav buttons mobile */}
          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={scrollPrev}
              className="group inline-flex items-center gap-1 cursor-pointer"
              aria-label="Previous"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-bg-tertiary text-ink group-hover:border-accent transition-all duration-300">
                <ArrowLeft size={17} />
              </span>
            </button>
            <button
              onClick={scrollNext}
              className="group inline-flex items-center gap-1 cursor-pointer"
              aria-label="Next"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-bg-tertiary text-ink group-hover:border-accent transition-all duration-300">
                <ArrowRight size={17} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
