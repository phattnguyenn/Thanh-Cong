'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Clock, Check } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'
import { fadeUpStagger, fadeUpVariants, defaultViewport } from '@/lib/motion'

const courses = [
  {
    slug: 'hang-b1',
    number: '01',
    title: 'Hạng B Tự Động',
    subtitle: 'Xe ô tô số tự động dưới 9 chỗ',
    image: '/images/course-b1-auto.png',
    badge: 'Phổ Biến Nhất',
    features: [
      '292 giờ học theo chuẩn Bộ GTVT',
      'Thực hành tại sân tập đạt chuẩn',
      'Cabin điện tử mô phỏng hiện đại',
      'Giáo viên chứng chỉ hành nghề quốc gia',
    ],
    duration: '3–4 Tháng',
  },
  {
    slug: 'hang-b2',
    number: '02',
    title: 'Hạng B Cơ Khí',
    subtitle: 'Xe ô tô số sàn dưới 9 chỗ',
    image: '/images/course-b2-manual.png',
    badge: null,
    features: [
      '352 giờ học theo chuẩn Bộ GTVT',
      'Luyện kỹ năng sang số thành thạo',
      'Thực hành trên xe đời mới nhất',
      'Ôn luyện 450 câu lý thuyết pháp luật',
    ],
    duration: '4–5 Tháng',
  },
  {
    slug: 'hang-c',
    number: '03',
    title: 'Hạng C1',
    subtitle: 'Xe tải trọng tải dưới 3,5 tấn',
    image: '/images/course-c1-truck.png',
    badge: null,
    features: [
      'Đào tạo lái xe tải hạng nhẹ',
      'Kỹ năng xử lý xe tải chuyên biệt',
      'Sân luyện tập xe tải chuẩn Bộ GTVT',
      'Hỗ trợ hồ sơ thi sát hạch trọn gói',
    ],
    duration: '4–5 Tháng',
  },
]

export default function CoursesGrid() {
  return (
    <section id="khoa-hoc" className="section-padding bg-bg-primary">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[13px] uppercase tracking-[0.08em] text-accent">
              03 Khóa Đào Tạo
            </span>
          </div>
          <RevealText className="mb-6">
            <h2
              className="font-heading font-semibold text-white"
              style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', lineHeight: 1.0, letterSpacing: '-0.015em' }}
            >
              Chọn Hạng Bằng Lái<br />Phù Hợp Với Bạn
            </h2>
          </RevealText>
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="text-text-muted text-[17px] leading-relaxed max-w-xl"
          >
            Từ xe số tự động đến xe tải hạng nặng — chúng tôi có đầy đủ chương trình đào tạo
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {courses.map((course) => (
            <motion.div key={course.slug} variants={fadeUpVariants}>
              <Link href={`/khoa-hoc/${course.slug}`}>
                <div className="group relative bg-bg-secondary rounded-2xl overflow-hidden border border-bg-tertiary hover:border-accent transition-all duration-500 hover:-translate-y-1.5 cursor-pointer">
                  {/* Badge */}
                  {course.badge && (
                    <div className="absolute top-4 right-4 z-10">
                      <span className="font-mono text-[11px] uppercase tracking-widest bg-accent text-white px-3 py-1.5 rounded-full">
                        {course.badge}
                      </span>
                    </div>
                  )}

                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-bg-primary/30 group-hover:bg-transparent transition-colors duration-500" />
                  </div>

                  {/* Body */}
                  <div className="p-8">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-mono text-[12px] text-accent tracking-[0.08em]">
                        {course.number}
                      </span>
                      <span className="font-mono text-[12px] text-text-dim tracking-[0.08em] uppercase">
                        / {course.title}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-white text-2xl mb-2 leading-tight">
                      {course.title}
                    </h3>
                    <p className="text-text-dim text-[14px] mb-6">{course.subtitle}</p>

                    <div className="border-t border-bg-tertiary pt-6 mb-6">
                      <ul className="flex flex-col gap-2">
                        {course.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-text-muted text-[14px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-text-dim" />
                        <span className="font-mono text-[11px] uppercase tracking-widest text-text-dim">
                          Thời gian:{' '}
                          <span className="text-white">{course.duration}</span>
                        </span>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ArrowUpRight size={18} className="text-accent" />
                      </div>
                    </div>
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
