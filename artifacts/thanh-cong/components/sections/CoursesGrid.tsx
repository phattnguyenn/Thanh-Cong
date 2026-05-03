import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Clock } from 'lucide-react'
import RevealText from '@/components/RevealText'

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
    <section id="khoa-hoc" className="section-padding bg-bg-secondary">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
              03 Khóa Đào Tạo
            </span>
          </div>
          <RevealText className="mb-4">
            <h2
              className="font-heading font-semibold text-ink"
              style={{ fontSize: 'clamp(30px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Chọn Hạng Bằng Lái<br />Phù Hợp Với Bạn
            </h2>
          </RevealText>
          <p className="text-text-muted text-[15px] md:text-[17px] leading-relaxed max-w-xl">
            Từ xe số tự động đến xe tải hạng nặng — chúng tôi có đầy đủ chương trình đào tạo
          </p>
        </div>

        {/* Grid (desktop) / horizontal scroll (mobile) */}
        <div className="h-scroll md:hidden" style={{ scrollPaddingInline: '20px' }}>
          {courses.map((course, idx) => (
            <div
              key={course.slug}
              style={{
                flex: '0 0 calc(100vw - 80px)',
                maxWidth: '340px',
                scrollMarginInlineStart: idx === 0 ? '20px' : undefined,
              }}
            >
              <Link href={`/khoa-hoc/${course.slug}`}>
                <div className="group relative bg-bg-primary rounded-2xl overflow-hidden border border-bg-tertiary cursor-pointer">
                  {course.badge && (
                    <div className="absolute top-4 right-4 z-10">
                      <span className="font-mono text-[11px] uppercase tracking-widest bg-accent text-white px-3 py-1.5 rounded-full">
                        {course.badge}
                      </span>
                    </div>
                  )}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 85vw, 320px"
                    />
                    <div className="absolute inset-0 bg-black/15" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-[11px] text-ink tracking-[0.08em]">
                        {course.number}
                      </span>
                      <span className="font-mono text-[11px] text-text-dim tracking-[0.08em] uppercase">
                        / {course.title}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-ink text-[20px] mb-1.5 leading-tight">
                      {course.title}
                    </h3>
                    <p className="text-text-dim text-[13px] mb-4">{course.subtitle}</p>
                    <div className="border-t border-bg-tertiary pt-4 mb-4">
                      <ul className="flex flex-col gap-1.5">
                        {course.features.slice(0, 3).map((f, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-text-muted text-[13px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock size={13} className="text-text-dim" />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-text-dim">
                          <span className="text-ink">{course.duration}</span>
                        </span>
                      </div>
                      <ArrowUpRight size={16} className="text-ink" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-5 md:gap-6">
          {courses.map((course) => (
            <div key={course.slug}>
              <Link href={`/khoa-hoc/${course.slug}`}>
                <div className="group relative bg-bg-primary rounded-2xl overflow-hidden border border-bg-tertiary hover:border-accent transition-all duration-500 hover:-translate-y-1.5 cursor-pointer">
                  {/* Badge */}
                  {course.badge && (
                    <div className="absolute top-4 right-4 z-10">
                      <span className="font-mono text-[11px] uppercase tracking-widest bg-accent text-white px-3 py-1.5 rounded-full">
                        {course.badge}
                      </span>
                    </div>
                  )}

                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors duration-500" />
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-mono text-[12px] text-ink tracking-[0.08em]">
                        {course.number}
                      </span>
                      <span className="font-mono text-[12px] text-text-dim tracking-[0.08em] uppercase">
                        / {course.title}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-ink text-xl md:text-2xl mb-2 leading-tight">
                      {course.title}
                    </h3>
                    <p className="text-text-dim text-[14px] mb-5 md:mb-6">{course.subtitle}</p>

                    <div className="border-t border-bg-tertiary pt-5 md:pt-6 mb-5 md:mb-6">
                      <ul className="flex flex-col gap-2">
                        {course.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-text-muted text-[13px] md:text-[14px]">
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
                          <span className="text-ink">{course.duration}</span>
                        </span>
                      </div>
                      <div className="md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                        <ArrowUpRight size={18} className="text-ink" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
