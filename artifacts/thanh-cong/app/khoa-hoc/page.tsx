import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Clock, ArrowRight } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'
import { COURSES } from '@/data/courses'

export const metadata: Metadata = {
  title: 'Khóa Học Lái Xe — Hạng B1, B2, C1',
  description:
    'Tất cả khóa đào tạo lái xe tại Trung Tâm Thành Công TP.HCM. Hạng B tự động, B cơ khí, C1. Học phí minh bạch, lịch linh hoạt, hỗ trợ hồ sơ trọn gói.',
  alternates: { canonical: '/khoa-hoc' },
}

export default function KhoaHocPage() {
  return (
    <>
      {/* Hero / Intro */}
      <section className="bg-bg-primary pt-[100px] md:pt-[160px] pb-12 md:pb-20">
        <div className="container-wide">
          <div className="flex items-center gap-2 mb-5 md:mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
              03 Khóa Đào Tạo
            </span>
          </div>
          <RevealText className="mb-5 md:mb-6 max-w-4xl">
            <h1
              className="font-heading font-semibold text-ink"
              style={{ fontSize: 'clamp(34px, 7vw, 112px)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              Tất Cả Khóa Học Lái Xe
            </h1>
          </RevealText>
          <p className="text-text-muted text-[15px] md:text-[18px] leading-relaxed max-w-2xl">
            Chọn hạng bằng lái phù hợp với nhu cầu di chuyển và công việc của bạn. Tất cả khóa học đều theo chuẩn Bộ GTVT, có cabin điện tử mô phỏng và đội ngũ giáo viên chứng chỉ quốc gia.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-bg-primary pb-16 md:pb-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
            {COURSES.map((course) => (
              <Link key={course.slug} href={`/khoa-hoc/${course.slug}`}>
                <div className="group relative bg-bg-secondary rounded-2xl overflow-hidden border border-bg-tertiary hover:border-accent transition-all duration-500 hover:-translate-y-1.5 cursor-pointer h-full flex flex-col">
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
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-mono text-[12px] text-ink tracking-[0.08em]">{course.number}</span>
                      <span className="font-mono text-[12px] text-text-dim tracking-[0.08em] uppercase">
                        / {course.shortName}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-ink text-2xl mb-2 leading-tight">
                      {course.title}
                    </h3>
                    <p className="text-text-dim text-[14px] mb-6">{course.subtitle}</p>
                    <ul className="space-y-2 mb-6 flex-1">
                      {course.features.slice(0, 3).map((f) => (
                        <li key={f} className="flex items-start gap-2 text-text-muted text-[14px]">
                          <span className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between pt-6 border-t border-bg-tertiary">
                      <div className="flex items-center gap-2 text-text-dim text-[13px]">
                        <Clock size={14} />
                        <span>{course.duration}</span>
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

      {/* CTA Bottom */}
      <section className="bg-bg-secondary py-16 md:py-24">
        <div className="container-wide text-center">
          <div className="flex items-center justify-center gap-2 mb-5 md:mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">Cần Tư Vấn</span>
          </div>
          <h2
            className="font-heading font-semibold text-ink mb-6 md:mb-8"
            style={{ fontSize: 'clamp(26px, 4vw, 56px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
          >
            Chưa biết chọn khóa nào?
          </h2>
          <p className="text-text-muted text-[15px] md:text-[17px] leading-relaxed max-w-xl mx-auto mb-8 md:mb-10">
            Đội ngũ tư vấn của Thành Công sẽ giúp bạn chọn khóa học phù hợp nhất với mục đích sử dụng và lịch cá nhân.
          </p>
          <div className="inline-flex">
            <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919">
              Tư Vấn Miễn Phí
            </PillButton>
          </div>
        </div>
      </section>
    </>
  )
}
