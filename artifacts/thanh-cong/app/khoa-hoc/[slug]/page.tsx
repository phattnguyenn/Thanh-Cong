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
  XCircle,
  ShieldCheck,
  CreditCard,
  CalendarDays,
  MapPin,
  FileText,
  Users,
  Award,
} from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'
import {
  COURSES,
  DOCUMENTS,
  THEORY_SCHEDULE,
  PRACTICE_SCHEDULE,
  COMMITMENTS,
  getCourse,
  getOtherCourses,
} from '@/data/courses'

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
    title: `${course.title} — Học Phí, Lịch Học, Hồ Sơ Đăng Ký`,
    description: `${course.subtitle}. ${course.hours}, thời gian ${course.duration}. Đăng ký tại 1184 Nguyễn Văn Tạo hoặc 160 Nguyễn Văn Cừ, TP.HCM.`,
    alternates: { canonical: `/khoa-hoc/${course.slug}` },
    openGraph: {
      title: `${course.title} — Trung Tâm Lái Xe Thành Công`,
      description: course.description,
      images: [course.image],
    },
  }
}

const ZALO = 'https://zalo.me/0867741919'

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
    educationalCredentialAwarded: `Giấy phép lái xe hạng ${course.licenseType}`,
    timeRequired: course.duration,
    provider: {
      '@type': 'DrivingSchool',
      name: 'Trung Tâm Đào Tạo và Sát Hạch Lái Xe Thành Công',
      telephone: '+840867741919',
      address: [
        '1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. Hồ Chí Minh',
        '160 Nguyễn Văn Cừ, Phường Cầu Ông Lãnh, TP. Hồ Chí Minh'
      ],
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
      <section className="bg-bg-primary pt-[80px] md:pt-[120px] pb-4 md:pb-6">
        <div className="container-wide">
          <nav className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-text-dim flex flex-wrap items-center">
            <Link href="/" className="hover:text-accent transition-colors">Trang Chủ</Link>
            <span className="mx-2">/</span>
            <Link href="/khoa-hoc" className="hover:text-accent transition-colors">Khóa Học</Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{course.title}</span>
          </nav>
        </div>
      </section>

      {/* HERO */}
      <section className="bg-bg-primary pt-6 md:pt-8 pb-16 md:pb-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 items-center">
            {/* Left */}
            <div>
              <div className="flex items-center gap-2 mb-5 md:mb-6 flex-wrap">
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
              <RevealText className="mb-5 md:mb-6">
                <h1
                  className="font-heading font-semibold text-ink"
                  style={{ fontSize: 'clamp(32px, 6vw, 96px)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
                >
                  {course.title}
                </h1>
              </RevealText>
              <p className="text-text-muted text-[16px] md:text-[20px] leading-snug mb-3 md:mb-4">{course.subtitle}</p>
              <p className="text-text-dim text-[14px] md:text-[16px] leading-relaxed max-w-md mb-6 md:mb-8">
                {course.description}
              </p>

              <div className="border-t border-bg-tertiary my-6 md:my-8" />

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 md:mb-10">
                <div>
                  <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-text-dim mb-1.5 md:mb-2">
                    Thời Gian
                  </p>
                  <p className="font-heading font-semibold text-ink text-[24px] sm:text-[28px] md:text-[36px] leading-none">
                    {course.duration}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-text-dim mb-1.5 md:mb-2">
                    Thời Lượng
                  </p>
                  <p className="font-heading font-semibold text-ink text-[24px] sm:text-[28px] md:text-[36px] leading-none">
                    {course.hours}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-text-dim mb-1.5 md:mb-2">
                    Độ Tuổi
                  </p>
                  <p className="font-heading font-semibold text-ink text-[20px] sm:text-[28px] md:text-[36px] leading-none">
                    Từ {course.minAge}+
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 md:gap-4">
                <PillButton variant="primary" icon={ArrowRight} href={ZALO}>
                  Đăng Ký Khóa Này
                </PillButton>
                <PillButton variant="outline" icon={Phone} href="tel:0867741919">
                  Gọi 0867 741 919
                </PillButton>
              </div>
            </div>

            {/* Right — image */}
            <div className="relative">
              <div className="relative aspect-[4/3] md:aspect-[4/5] rounded-3xl overflow-hidden border border-bg-tertiary">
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

      {/* SECTION 1 — WHAT IS THIS LICENSE */}
      <section className="bg-bg-secondary py-14 md:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
                  01 / Khái Niệm
                </span>
              </div>
              <RevealText>
                <h2
                  className="font-heading font-semibold text-ink"
                  style={{ fontSize: 'clamp(24px, 4.2vw, 56px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
                >
                  Bằng Lái Hạng {course.licenseType} Là Gì?
                </h2>
              </RevealText>
            </div>
            <div className="lg:col-span-8 space-y-8">
              <p className="text-text-muted text-[17px] leading-relaxed">
                {course.what}
              </p>

              {/* Best for & Not allowed */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-bg-primary rounded-2xl p-8 border border-bg-tertiary">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                      <CheckCircle size={18} className="text-accent" />
                    </div>
                    <h3 className="font-heading font-semibold text-ink text-[18px]">
                      Phù Hợp Với
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {course.bestFor.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-text-muted text-[15px] leading-relaxed">
                        <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0 mt-2.5" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                {course.notAllowed && course.notAllowed.length > 0 && (
                  <div className="bg-bg-primary rounded-2xl p-8 border border-bg-tertiary">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-lg bg-ink/5 flex items-center justify-center">
                        <XCircle size={18} className="text-text-dim" />
                      </div>
                      <h3 className="font-heading font-semibold text-ink text-[18px]">
                        Lưu Ý Hạn Chế
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {course.notAllowed.map((n) => (
                        <li key={n} className="flex items-start gap-3 text-text-muted text-[15px] leading-relaxed">
                          <span className="w-1 h-1 rounded-full bg-text-dim flex-shrink-0 mt-2.5" />
                          {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — VEHICLES ALLOWED */}
      <section className="bg-bg-primary py-14 md:py-24">
        <div className="container-wide">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
              02 / Loại Xe Được Lái
            </span>
          </div>
          <RevealText className="mb-4">
            <h2
              className="font-heading font-semibold text-ink"
              style={{ fontSize: 'clamp(26px, 5vw, 72px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Bằng {course.shortName} Lái Được Xe Gì?
            </h2>
          </RevealText>
          <p className="text-text-dim text-[16px] mb-12">
            Phạm vi điều khiển hợp pháp theo quy định Bộ GTVT
          </p>

          <div className="border-t border-bg-tertiary">
            {course.vehicles.map((v, i) => {
              const Icon = course.slug === 'hang-c' && i === 1 ? Truck : CarFront
              return (
                <div
                  key={v}
                  className="group flex items-center gap-6 py-8 border-b border-bg-tertiary hover:bg-bg-secondary px-4 -mx-4 rounded-xl transition-colors"
                >
                  <span className="font-mono text-[20px] text-accent w-12">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="flex-1 font-heading font-medium text-ink text-[22px] md:text-[28px] leading-snug">
                    {v}
                  </p>
                  <Icon size={28} className="text-accent flex-shrink-0" />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 — MATERIAL & VALIDITY */}
      <section className="bg-bg-secondary py-14 md:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
                  03 / Chất Liệu & Thời Hạn
                </span>
              </div>
              <RevealText className="mb-6">
                <h2
                  className="font-heading font-semibold text-ink"
                  style={{ fontSize: 'clamp(24px, 4.2vw, 56px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
                >
                  Thẻ PET Bền Bỉ, Thời Hạn Rõ Ràng
                </h2>
              </RevealText>
              <p className="text-text-muted text-[16px] leading-relaxed">
                {course.material}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="bg-bg-primary rounded-2xl p-8 border border-bg-tertiary">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <CreditCard size={20} className="text-accent" />
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim">
                    Đặc Điểm Thẻ
                  </p>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Nhựa PET cao cấp',
                    'Chịu nhiệt 200°C',
                    'Chống bong tróc, phai mực',
                    'Kích thước như thẻ ATM',
                  ].map((x) => (
                    <li key={x} className="flex items-start gap-2 text-ink text-[15px]">
                      <CheckCircle size={16} className="text-accent flex-shrink-0 mt-0.5" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-dark-bg rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                    <Clock size={20} className="text-white" />
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-white/60">
                    Thời Hạn Sử Dụng
                  </p>
                </div>
                <p className="text-white text-[16px] leading-relaxed">
                  {course.validity}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — DOCUMENTS */}
      <section className="bg-bg-primary py-14 md:py-24">
        <div className="container-wide">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
              04 / Hồ Sơ Đăng Ký
            </span>
          </div>
          <RevealText className="mb-12 max-w-3xl">
            <h2
              className="font-heading font-semibold text-ink"
              style={{ fontSize: 'clamp(26px, 5vw, 72px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Thủ Tục Hồ Sơ Cần Chuẩn Bị
            </h2>
          </RevealText>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 md:gap-12">
            <div className="lg:col-span-2">
              <div className="lg:sticky lg:top-32 space-y-6">
                <p className="text-text-muted text-[17px] leading-relaxed">
                  Trung tâm hỗ trợ học viên hoàn thiện hồ sơ trong vòng 2-3 ngày làm việc. Bạn chỉ cần chuẩn bị giấy tờ cá nhân — phần còn lại trung tâm lo trọn gói.
                </p>
                <div className="bg-bg-secondary border-l-4 border-accent rounded-r-xl p-5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-accent mb-2">
                    Lưu Ý Quan Trọng
                  </p>
                  <p className="text-ink text-[14px] leading-relaxed">
                    CMND/CCCD phải còn rõ hình, rõ chữ, rõ số, không bong tróc, không quá 15 năm. Học viên từ <strong>{course.minAge} tuổi</strong> trở lên.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <ul className="border-t border-bg-tertiary">
                {DOCUMENTS.map((doc, i) => (
                  <li
                    key={doc}
                    className="flex items-center gap-5 py-5 border-b border-bg-tertiary"
                  >
                    <span className="w-8 h-8 rounded-full bg-accent text-white font-mono text-[13px] flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="flex-1 text-ink text-[16px] leading-snug">{doc}</span>
                    <FileText size={18} className="text-text-dim flex-shrink-0" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — SCHEDULE */}
      <section className="bg-bg-secondary py-14 md:py-24">
        <div className="container-wide">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
              05 / Lịch Học Linh Hoạt
            </span>
          </div>
          <RevealText className="mb-12 max-w-3xl">
            <h2
              className="font-heading font-semibold text-ink"
              style={{ fontSize: 'clamp(26px, 5vw, 72px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Lịch Học Phù Hợp Mọi Lịch Cá Nhân
            </h2>
          </RevealText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Theory */}
            <div className="bg-bg-primary rounded-2xl p-6 md:p-10 border border-bg-tertiary">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <BookOpen size={22} className="text-accent" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim">
                    Lý Thuyết
                  </p>
                  <p className="font-heading font-semibold text-ink text-[20px] leading-tight">
                    Thứ 7 hàng tuần
                  </p>
                </div>
              </div>
              <div className="border-t border-bg-tertiary">
                {THEORY_SCHEDULE.map((t) => (
                  <div
                    key={t.label}
                    className="flex items-center justify-between py-3 border-b border-bg-tertiary last:border-b-0"
                  >
                    <span className="font-mono text-[12px] uppercase tracking-widest text-text-dim">
                      {t.label}
                    </span>
                    <span className="font-heading text-ink text-[16px]">{t.value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-text-muted text-[14px] leading-relaxed">
                Học tại trung tâm + ứng dụng ôn 600 câu pháp luật giao thông trên điện thoại.
              </p>
            </div>

            {/* Practice */}
            <div className="bg-bg-primary rounded-2xl p-6 md:p-10 border border-bg-tertiary">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Car size={22} className="text-accent" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim">
                    Thực Hành
                  </p>
                  <p className="font-heading font-semibold text-ink text-[20px] leading-tight">
                    4 ca / ngày — Linh động
                  </p>
                </div>
              </div>
              <div className="border-t border-bg-tertiary">
                {PRACTICE_SCHEDULE.map((p) => (
                  <div
                    key={p.label}
                    className="flex items-center justify-between py-3 border-b border-bg-tertiary last:border-b-0"
                  >
                    <span className="font-mono text-[12px] uppercase tracking-widest text-text-dim">
                      {p.label}
                    </span>
                    <span className="font-heading text-ink text-[16px]">{p.value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-text-muted text-[14px] leading-relaxed">
                Đặt lịch theo yêu cầu của học viên — gọi hotline để đăng ký ca học phù hợp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — FEATURES */}
      <section className="bg-bg-primary py-14 md:py-24">
        <div className="container-wide">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
              06 / Điểm Nổi Bật
            </span>
          </div>
          <RevealText className="mb-12">
            <h2
              className="font-heading font-semibold text-ink"
              style={{ fontSize: 'clamp(26px, 5vw, 72px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Vì Sao Chọn Khóa {course.shortName} Tại Thành Công?
            </h2>
          </RevealText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {course.features.map((f, i) => (
              <div
                key={f}
                className="group bg-bg-secondary rounded-2xl p-6 md:p-10 border border-bg-tertiary hover:border-accent hover:-translate-y-1 transition-all duration-500"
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

      {/* SECTION 7 — COMMITMENTS */}
      <section className="bg-bg-secondary py-14 md:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
                  07 / Cam Kết
                </span>
              </div>
              <RevealText className="mb-6">
                <h2
                  className="font-heading font-semibold text-ink"
                  style={{ fontSize: 'clamp(24px, 4.2vw, 56px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
                >
                  Cam Kết Của Chúng Tôi
                </h2>
              </RevealText>
              <p className="text-text-muted text-[16px] leading-relaxed mb-6">
                15+ năm kinh nghiệm đào tạo, hơn 10.000 học viên đã thi đậu. Trung tâm đặt cam kết minh bạch lên hàng đầu.
              </p>
              <div className="flex items-start gap-3 text-text-dim text-[14px]">
                <ShieldCheck size={18} className="text-accent flex-shrink-0 mt-0.5" />
                <span>Được cấp phép bởi Sở GTVT TP. Hồ Chí Minh</span>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ul className="bg-bg-primary rounded-2xl border border-bg-tertiary divide-y divide-bg-tertiary">
                {COMMITMENTS.map((c, i) => (
                  <li key={c} className="flex items-center gap-5 p-6">
                    <span className="font-mono text-[13px] text-text-dim w-8">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <CheckCircle size={20} className="text-accent flex-shrink-0" />
                    <span className="flex-1 text-ink text-[16px]">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — ADDRESS */}
      <section className="bg-bg-primary py-20">
        <div className="container-wide">
          <div className="bg-bg-secondary rounded-3xl p-6 md:p-14 border border-bg-tertiary">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-accent" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-2">
                    Địa Chỉ Nộp Hồ Sơ
                  </p>
                  <div className="space-y-2">
                    <div>
                      <span className="text-text-dim text-[11px] font-mono block uppercase">Trụ sở chính:</span>
                      <a
                        href="https://maps.app.goo.gl/sok6NzUsynGHz93J6"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-heading font-semibold text-ink text-[16px] leading-snug hover:text-accent transition-colors block"
                      >
                        1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. Hồ Chí Minh
                      </a>
                    </div>
                    <div>
                      <span className="text-text-dim text-[11px] font-mono block uppercase">Chi nhánh:</span>
                      <a
                        href="https://maps.google.com/maps?q=160+Nguyen+Van+Cu,+Cau+Ong+Lanh,+HCMC"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-heading font-semibold text-ink text-[16px] leading-snug hover:text-accent transition-colors block"
                      >
                        160 Nguyễn Văn Cừ, Phường Cầu Ông Lãnh, TP. Hồ Chí Minh
                      </a>
                    </div>
                  </div>
                  <p className="text-text-dim text-[13px] mt-2">Nhấn để xem trên Google Maps</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <CalendarDays size={18} className="text-accent" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-2">
                    Giờ Làm Việc
                  </p>
                  <p className="font-heading font-semibold text-ink text-[16px] leading-snug">
                    7h00 — 21h00
                  </p>
                  <p className="text-text-dim text-[13px] mt-1">Cả Thứ 7 và Chủ Nhật</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Users size={18} className="text-accent" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-2">
                    Tư Vấn Viên
                  </p>
                  <p className="font-heading font-semibold text-ink text-[16px] leading-snug">
                    Hỗ trợ 24/7
                  </p>
                  <p className="text-text-dim text-[13px] mt-1">Phản hồi trong 15 phút</p>
                </div>
              </div>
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
              Sẵn Sàng Bắt Đầu
            </span>
          </div>
          <RevealText className="mb-6">
            <h2
              className="font-heading font-semibold text-white max-w-3xl mx-auto"
              style={{ fontSize: 'clamp(26px, 5vw, 72px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
            >
              Đăng Ký Khóa {course.shortName} Hôm Nay
            </h2>
          </RevealText>
          <p className="text-white/70 text-[17px] leading-relaxed max-w-xl mx-auto mb-12">
            Bấm Zalo hoặc gọi hotline — tư vấn viên phản hồi trong 15 phút.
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
              <PillButton variant="primary" icon={ArrowRight} href={ZALO} fullWidth>
                Nhắn Zalo Đăng Ký
              </PillButton>
              <a
                href="tel:0867741919"
                className="font-mono text-[12px] uppercase tracking-widest text-white/70 hover:text-white transition-colors py-2"
              >
                Hoặc gọi trực tiếp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="bg-bg-primary py-14 md:py-24">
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
                style={{ fontSize: 'clamp(24px, 4vw, 56px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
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
                      <div className="flex items-center gap-4 text-text-dim text-[13px]">
                        <span className="flex items-center gap-1.5">
                          <Clock size={14} />
                          {c.duration}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Award size={14} />
                          {c.hours}
                        </span>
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
