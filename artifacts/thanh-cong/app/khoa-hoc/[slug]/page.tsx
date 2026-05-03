import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  CheckCircle,
  CarFront,
  Truck,
  BookOpen,
  Car,
  Clock,
} from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'
import { COURSES, getCourse, getOtherCourses } from '@/data/courses'

export const dynamicParams = false

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) return {}
  return {
    title: `${course.title} — Học Phí, Lịch Khai Giảng, Đăng Ký`,
    description: course.description,
    alternates: { canonical: `/khoa-hoc/${course.slug}` },
    openGraph: {
      title: `${course.title} — Trung Tâm Lái Xe Thành Công`,
      description: course.description,
      images: [course.image],
    },
  }
}

const documents = [
  'Đơn xin học (theo mẫu trung tâm)',
  'Phiếu khám sức khỏe (do trung tâm hỗ trợ)',
  '12 ảnh 3x4 (nền xanh)',
  'Photo CMND/CCCD (2 mặt)',
  'Photo bằng PET A1 (nếu có — chỉ áp dụng nâng hạng)',
]

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) notFound()

  const others = getOtherCourses(slug)

  const courseJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    courseCode: course.slug,
    educationalCredentialAwarded: `Giấy phép lái xe ${course.shortName}`,
    timeRequired: course.duration,
    provider: {
      '@type': 'DrivingSchool',
      name: 'Trung Tâm Đào Tạo và Sát Hạch Lái Xe Thành Công',
      sameAs: 'https://laixethanhcong.vn',
    },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang Chủ', item: '/' },
      { '@type': 'ListItem', position: 2, name: 'Khóa Học', item: '/khoa-hoc' },
      { '@type': 'ListItem', position: 3, name: course.title, item: `/khoa-hoc/${course.slug}` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb */}
      <section className="bg-bg-primary pt-[120px] pb-6">
        <div className="container-wide">
          <nav className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-dim">
            <Link href="/" className="hover:text-accent transition-colors">Trang Chủ</Link>
            <span className="mx-2">/</span>
            <Link href="/khoa-hoc" className="hover:text-accent transition-colors">Khóa Học</Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{course.title}</span>
          </nav>
        </div>
      </section>

      {/* HERO */}
      <section className="bg-bg-primary pt-8 pb-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
                  {course.shortName}
                </span>
                {course.badge && (
                  <span className="ml-2 font-mono text-[10px] uppercase tracking-widest bg-accent text-white px-2.5 py-1 rounded-full">
                    {course.badge}
                  </span>
                )}
              </div>
              <RevealText className="mb-6">
                <h1
                  className="font-heading font-semibold text-ink"
                  style={{ fontSize: 'clamp(44px, 6vw, 96px)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
                >
                  {course.title}
                </h1>
              </RevealText>
              <p className="text-text-muted text-[20px] leading-snug mb-4">{course.subtitle}</p>
              <p className="text-text-dim text-[16px] leading-relaxed max-w-md mb-8">
                {course.description}
              </p>

              <div className="border-t border-bg-tertiary my-8" />

              <div className="grid grid-cols-2 gap-6 mb-10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-2">
                    Thời Gian
                  </p>
                  <p className="font-heading font-semibold text-ink text-[40px] leading-none">
                    {course.duration}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-2">
                    Thời Lượng
                  </p>
                  <p className="font-heading font-semibold text-ink text-[40px] leading-none">
                    {course.hours}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919">
                  Đăng Ký Khóa Này
                </PillButton>
                <PillButton variant="outline" icon={Phone} href="tel:0867741919">
                  Gọi 0867 741 919
                </PillButton>
              </div>
            </div>

            {/* Right — image */}
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-bg-tertiary">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 bg-bg-primary/90 backdrop-blur px-4 py-2 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink">
                  Đã đào tạo 10.000+ học viên
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VEHICLES */}
      <section className="bg-bg-secondary py-24">
        <div className="container-wide">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
              01 / Loại Xe Được Lái
            </span>
          </div>
          <RevealText className="mb-4">
            <h2
              className="font-heading font-semibold text-ink"
              style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Bằng {course.shortName} Lái Được Xe Gì?
            </h2>
          </RevealText>
          <p className="text-text-dim text-[16px] mb-12">
            Phạm vi điều khiển hợp pháp theo Bộ GTVT
          </p>

          <div className="border-t border-bg-tertiary">
            {course.vehicles.map((v, i) => {
              const Icon = i === course.vehicles.length - 1 && course.slug === 'hang-c' ? Truck : CarFront
              return (
                <div
                  key={v}
                  className="group flex items-center gap-6 py-8 border-b border-bg-tertiary hover:bg-bg-primary px-4 -mx-4 rounded-xl transition-colors"
                >
                  <span className="font-mono text-[20px] text-accent w-12">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="flex-1 font-heading font-medium text-ink text-[24px] md:text-[32px] leading-snug">
                    {v}
                  </p>
                  <Icon size={28} className="text-accent flex-shrink-0" />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-bg-primary py-24">
        <div className="container-wide">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
              02 / Điểm Nổi Bật
            </span>
          </div>
          <RevealText className="mb-12">
            <h2
              className="font-heading font-semibold text-ink"
              style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Điểm Nổi Bật Khóa {course.shortName}
            </h2>
          </RevealText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {course.features.map((f, i) => (
              <div
                key={f}
                className="group bg-bg-secondary rounded-2xl p-10 border border-bg-tertiary hover:border-accent hover:-translate-y-1 transition-all duration-500"
              >
                <p className="font-heading font-bold text-accent/30 text-[64px] leading-none mb-6">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="font-heading font-semibold text-ink text-[22px] leading-snug">{f}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="bg-bg-secondary py-24">
        <div className="container-wide">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
              03 / Hồ Sơ Đăng Ký
            </span>
          </div>
          <RevealText className="mb-16 max-w-3xl">
            <h2
              className="font-heading font-semibold text-ink"
              style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Hồ Sơ Đăng Ký Cần Chuẩn Bị
            </h2>
          </RevealText>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 lg:sticky lg:top-32 self-start">
              <p className="text-text-muted text-[17px] leading-relaxed">
                Trung tâm hỗ trợ học viên hoàn thiện hồ sơ trong vòng 2-3 ngày làm việc. Bạn chỉ cần chuẩn bị các giấy tờ cá nhân — phần còn lại trung tâm lo trọn gói.
              </p>
            </div>
            <div className="lg:col-span-3">
              <ul className="border-t border-bg-tertiary">
                {documents.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center gap-4 py-5 border-b border-bg-tertiary"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    <span className="flex-1 text-ink text-[16px]">{doc}</span>
                    <CheckCircle size={18} className="text-text-dim flex-shrink-0" />
                  </li>
                ))}
              </ul>
              <div className="mt-8 bg-dark-bg rounded-xl p-6">
                <p className="font-mono text-[12px] uppercase tracking-widest text-white">
                  ⚡ Thẻ PET bền, chịu nhiệt 200°C — không bong tróc, không phai mực
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCHEDULE */}
      <section className="bg-bg-primary py-24">
        <div className="container-wide">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
              04 / Lịch Học Linh Hoạt
            </span>
          </div>
          <RevealText className="mb-16 max-w-3xl">
            <h2
              className="font-heading font-semibold text-ink"
              style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Lịch Học Phù Hợp Mọi Lịch Cá Nhân
            </h2>
          </RevealText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-bg-secondary p-12 rounded-2xl border-l-4 border-l-accent">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <BookOpen size={22} className="text-accent" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-3">
                Lý Thuyết
              </p>
              <p className="font-heading font-semibold text-ink text-[32px] leading-tight mb-3">
                Thứ 7 hàng tuần
              </p>
              <p className="text-text-muted text-[15px] leading-relaxed">
                Học tại trung tâm + ứng dụng ôn 450 câu pháp luật.
              </p>
            </div>
            <div className="bg-bg-secondary p-12 rounded-2xl border-l-4 border-l-accent">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Car size={22} className="text-accent" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-3">
                Thực Hành
              </p>
              <p className="font-heading font-semibold text-ink text-[32px] leading-tight mb-3">
                Linh động theo học viên
              </p>
              <p className="text-text-muted text-[15px] leading-relaxed">
                Sáng / Chiều / Tối — đặt lịch qua hotline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="dang-ky" className="bg-dark-bg py-32">
        <div className="container-wide text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-white">
              05 / Đăng Ký Ngay
            </span>
          </div>
          <RevealText className="mb-6">
            <h2
              className="font-heading font-semibold text-white max-w-3xl mx-auto"
              style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Đăng Ký Khóa {course.shortName} Hôm Nay
            </h2>
          </RevealText>
          <p className="text-white/70 text-[17px] leading-relaxed max-w-xl mx-auto mb-12">
            Để lại thông tin, tư vấn viên sẽ liên hệ trong vòng 15 phút.
          </p>

          <div className="max-w-md mx-auto bg-white/5 backdrop-blur rounded-2xl p-8 border border-white/10">
            <div className="text-left mb-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-white/60 mb-2">
                Hotline 24/7
              </p>
              <a
                href="tel:0867741919"
                className="font-heading font-semibold text-white text-[44px] leading-none hover:text-accent transition-colors"
              >
                0867 741 919
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" fullWidth>
                Để Lại Thông Tin
              </PillButton>
              <a
                href="https://zalo.me/0867741919"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[12px] uppercase tracking-widest text-white/70 hover:text-white transition-colors py-2"
              >
                Hoặc Chat Qua Zalo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="bg-bg-primary py-24">
        <div className="container-wide">
          <div className="flex items-center justify-between mb-12 flex-wrap gap-6">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
                  Có Thể Bạn Quan Tâm
                </span>
              </div>
              <h2
                className="font-heading font-semibold text-ink"
                style={{ fontSize: 'clamp(32px, 4vw, 56px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
              >
                Khám Phá Các Khóa Khác
              </h2>
            </div>
            <PillButton variant="outline" icon={ArrowUpRight} href="/khoa-hoc">
              Xem Tất Cả Khóa Học
            </PillButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {others.map((c) => (
              <Link key={c.slug} href={`/khoa-hoc/${c.slug}`}>
                <div className="group relative bg-bg-secondary rounded-2xl overflow-hidden border border-bg-tertiary hover:border-accent transition-all duration-500 hover:-translate-y-1.5 cursor-pointer h-full flex flex-col">
                  {c.badge && (
                    <div className="absolute top-4 right-4 z-10">
                      <span className="font-mono text-[11px] uppercase tracking-widest bg-accent text-white px-3 py-1.5 rounded-full">
                        {c.badge}
                      </span>
                    </div>
                  )}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="font-heading font-semibold text-ink text-2xl mb-2 leading-tight">
                      {c.title}
                    </h3>
                    <p className="text-text-dim text-[14px] mb-6">{c.subtitle}</p>
                    <div className="flex items-center justify-between pt-6 border-t border-bg-tertiary mt-auto">
                      <div className="flex items-center gap-2 text-text-dim text-[13px]">
                        <Clock size={14} />
                        <span>{c.duration}</span>
                      </div>
                      <ArrowUpRight size={20} className="text-ink group-hover:text-accent transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
