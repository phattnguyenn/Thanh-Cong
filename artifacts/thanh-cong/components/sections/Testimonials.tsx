'use client'
import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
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

  return (
    <section className="section-padding bg-bg-primary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Học Viên Nói Gì
          </span>
        </div>

        <RevealText className="mb-10 md:mb-16 max-w-2xl">
          <h2
            className="font-heading font-semibold text-ink"
            style={{ fontSize: 'clamp(28px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
          >
            Câu Chuyện Thật<br />Từ Học Viên Thành Công
          </h2>
        </RevealText>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4 md:gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="relative bg-bg-secondary rounded-2xl p-6 md:p-12 border border-bg-tertiary h-full">
                  {/* Giant quote mark */}
                  <span
                    className="absolute top-4 right-5 md:right-6 font-heading font-semibold text-ink leading-none pointer-events-none"
                    style={{ fontSize: 'clamp(72px, 12vw, 120px)', opacity: 0.08 }}
                    aria-hidden
                  >
                    "
                  </span>
                  <p className="font-heading text-ink text-base md:text-xl leading-relaxed mb-6 md:mb-10 relative z-10">
                    "{t.quote}"
                  </p>
                  <div className="border-t border-bg-tertiary pt-5 md:pt-6">
                    <p className="font-heading font-semibold text-ink text-[16px] md:text-[17px]">{t.name}</p>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mt-1">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nav buttons */}
        <div className="flex items-center gap-3 mt-8 md:mt-10">
          <button
            onClick={scrollPrev}
            className="group inline-flex items-center gap-1 cursor-pointer"
            aria-label="Previous"
          >
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-bg-tertiary text-ink group-hover:border-accent transition-all duration-300 group-hover:scale-110">
              <ArrowLeft size={17} />
            </span>
          </button>
          <button
            onClick={scrollNext}
            className="group inline-flex items-center gap-1 cursor-pointer"
            aria-label="Next"
          >
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-bg-tertiary text-ink group-hover:border-accent transition-all duration-300 group-hover:scale-110">
              <ArrowRight size={17} />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
