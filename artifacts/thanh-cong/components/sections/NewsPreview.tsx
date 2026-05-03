'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import RevealText from '@/components/RevealText'
import { fadeUpStagger, fadeUpVariants, defaultViewport } from '@/lib/motion'

const news = [
  {
    slug: 'khai-giang-thang-3-2026',
    date: '01/03/2026',
    title: 'Khai giảng lớp học lái xe tháng 3/2026',
    excerpt:
      'Trung tâm Thành Công thông báo lịch khai giảng các lớp B tự động, B cơ khí và C1 trong tháng 3...',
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
    <section className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[13px] uppercase tracking-[0.08em] text-accent">
            Tin Tức
          </span>
        </div>

        <RevealText className="mb-16">
          <h2
            className="font-heading font-semibold text-white"
            style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', lineHeight: 1.0, letterSpacing: '-0.015em' }}
          >
            Cập Nhật Mới Nhất
          </h2>
        </RevealText>

        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {news.map((item) => (
            <motion.div key={item.slug} variants={fadeUpVariants}>
              <Link href={`/tin-tuc/${item.slug}`}>
                <div className="group bg-bg-primary rounded-2xl overflow-hidden border border-bg-tertiary hover:border-accent transition-all duration-500 hover:-translate-y-1 cursor-pointer">
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-bg-primary/30 group-hover:bg-transparent transition-colors duration-500" />
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-3">
                      {item.date}
                    </p>
                    <h3
                      className="font-heading font-semibold text-white text-[17px] leading-tight mb-3 line-clamp-2"
                    >
                      {item.title}
                    </h3>
                    <p className="text-text-dim text-[14px] leading-relaxed line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
