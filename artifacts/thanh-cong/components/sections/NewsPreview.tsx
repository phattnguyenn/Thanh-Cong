import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'

const news = [
  {
    slug: 'khai-giang-lien-tuc',
    date: 'Khai giảng liên tục',
    title: 'Khai giảng liên tục các lớp B Tự Động, B Cơ Khí, C1',
    excerpt:
      'Trung tâm Thành Công mở lớp định kỳ trong tuần — liên hệ hotline để được xếp lịch học sớm nhất phù hợp với bạn...',
    image: '/images/fleet-red-cars.png',
  },
  {
    slug: 'quy-dinh-moi-sat-hach-2026',
    date: '15/01/2026',
    title: 'Cập nhật quy định mới về sát hạch lái xe 2026',
    excerpt:
      'Bộ GTVT ban hành thông tư mới về quy trình thi sát hạch, áp dụng từ tháng 01/2026...',
    image: '/images/bg-decor-1.png',
  },
  {
    slug: '10-ky-nang-thi-bang-b',
    date: '20/12/2025',
    title: '10 kỹ năng quan trọng cần nắm vững khi thi bằng B',
    excerpt:
      'Chia sẻ từ giáo viên 15 năm kinh nghiệm về những điểm thường gặp trong kỳ thi sát hạch...',
    image: '/images/course-b1-auto.png',
  },
  {
    slug: 'le-trao-bang-thang-2-2026',
    date: '28/02/2026',
    title: 'Hình ảnh lễ trao bằng tốt nghiệp đợt tháng 2/2026',
    excerpt:
      'Hơn 120 học viên đã nhận bằng lái xe sau kỳ thi sát hạch thành công, tỷ lệ đậu đạt 94%...',
    image: '/images/bg-decor-3.png',
  },
]

export default function NewsPreview() {
  return (
    <section className="section-padding bg-bg-primary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Tin Tức
          </span>
        </div>

        <RevealText className="mb-10">
          <h2
            className="font-heading font-semibold text-ink"
            style={{ fontSize: 'clamp(28px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
          >
            Cập Nhật Mới Nhất
          </h2>
        </RevealText>

        {/* MOBILE: horizontal scroll */}
        <div className="h-scroll sm:hidden">
          {news.map((item) => (
            <div key={item.slug} style={{ flex: '0 0 75%', maxWidth: '280px' }}>
              <Link href={`/tin-tuc/${item.slug}`}>
                <div className="bg-bg-secondary rounded-2xl overflow-hidden border border-bg-tertiary cursor-pointer h-full">
                  <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 75vw, 25vw"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-2">
                      {item.date}
                    </p>
                    <h3 className="font-heading font-semibold text-ink text-[16px] leading-tight mb-2 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-text-dim text-[13px] leading-relaxed line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* DESKTOP grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {news.map((item) => (
            <div key={item.slug}>
              <Link href={`/tin-tuc/${item.slug}`}>
                <div className="group bg-bg-secondary rounded-2xl overflow-hidden border border-bg-tertiary hover:border-accent transition-all duration-500 hover:-translate-y-1 cursor-pointer">
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: '3/2' }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>

                  {/* Body */}
                  <div className="p-5 md:p-6">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-2 md:mb-3">
                      {item.date}
                    </p>
                    <h3
                      className="font-heading font-semibold text-ink text-[16px] md:text-[17px] leading-tight mb-2 md:mb-3 line-clamp-2"
                    >
                      {item.title}
                    </h3>
                    <p className="text-text-dim text-[13px] md:text-[14px] leading-relaxed line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <div className="flex justify-center mt-10 md:mt-12">
          <PillButton variant="outline" icon={ArrowRight} href="/tin-tuc">
            Xem Tất Cả Tin Tức
          </PillButton>
        </div>
      </div>
    </section>
  )
}
