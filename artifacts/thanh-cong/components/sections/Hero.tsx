'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin, ChevronDown } from 'lucide-react'
import ChevronTicker from '@/components/ChevronTicker'
import CountUp from '@/components/CountUp'
import PillButton from '@/components/PillButton'
import { fadeUpVariants } from '@/lib/motion'

export default function Hero() {
  // Mobile stats now use string values (TOP 3 isn't a counted number)
  const mobileStats: { display: string; label: string }[] = [
    { display: '16', label: 'Năm' },
    { display: 'TOP 3', label: 'TP.HCM' },
    { display: '1000+', label: 'HV / Năm' },
  ]

  // Desktop stats (used in bottom bar)
  const stats = [
    { value: 16, suffix: '+', label: 'Năm' },
    { value: 92, suffix: '%', label: 'Đậu SH' },
    { value: 1000, suffix: '+', label: 'HV / Năm' },
  ]

  const badges = [
    'Được cấp phép Sở GTVT',
    'Thành lập 2009',
    'Cam kết thi lại miễn phí',
  ]

  return (
    <section className="relative flex flex-col overflow-hidden bg-dark-bg min-h-[calc(100svh-52px)] md:min-h-[100svh]">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-fleet.png"
          alt="Đội xe Thành Công"
          fill
          priority
          fetchPriority="high"
          className="object-cover"
          sizes="100vw"
        />
        {/* Mobile: stronger bottom gradient for legibility */}
        <div className="absolute inset-0 md:hidden" style={{ background: 'linear-gradient(180deg, rgba(28,24,23,0.30) 0%, rgba(28,24,23,0.62) 50%, rgba(28,24,23,0.96) 100%)' }} />
        {/* Desktop: original overlay */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-b from-black/55 via-black/55 to-black/90" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
      </div>

      {/* Static chevron decoration — desktop only (too noisy on small screens) */}
      <div className="hidden md:block">
        <ChevronTicker />
      </div>

      {/* ━━━ MOBILE LAYOUT ━━━ */}
      <div className="md:hidden relative z-10 flex-1 flex flex-col justify-between pt-16 pb-6 px-5">

        {/* Top block: badge + H1 + subtitle */}
        <div>
          {/* Pill badge eyebrow */}
          <div className="mb-5">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-accent text-white font-mono text-[11px] uppercase tracking-[0.12em]">
              Đào Tạo Lái Xe
            </span>
          </div>

          {/* H1 — white line + accent line */}
          <h1
            className="font-heading font-bold text-white mb-4"
            style={{ fontSize: '38px', lineHeight: 1.1, letterSpacing: '-0.025em' }}
          >
            Hành Trình Đến<br />Bằng Lái Xe<br />
            <span className="text-accent">Bắt Đầu Tại Đây</span>
          </h1>

          {/* Subtitle paragraph */}
          <p className="text-white/80 text-[14px] leading-relaxed">
            Hơn 16 năm kinh nghiệm đào tạo, tỷ lệ đậu sát hạch trên 92%. Chúng tôi không chỉ dạy lái xe — chúng tôi xây dựng những người lái xe an toàn cho TP.HCM.
          </p>
        </div>

        {/* Middle block: stats left-aligned, large accent numbers */}
        <div className="py-6">
          {/* Row 1: two stats side by side */}
          <div className="flex items-start mb-5">
            <div className="flex-1">
              <div className="font-heading font-bold text-white leading-none" style={{ fontSize: '42px' }}>16+</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60 mt-1.5">Năm Kinh Nghiệm</div>
            </div>
            <div className="w-px bg-white/20 self-stretch mx-5" />
            <div className="flex-1">
              <div className="font-heading font-bold text-white leading-none" style={{ fontSize: '42px' }}>92%</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60 mt-1.5">Tỷ Lệ Đậu Sát Hạch</div>
            </div>
          </div>
          {/* Row 2: full-width stat */}
          <div>
            <div className="font-heading font-bold text-white leading-none" style={{ fontSize: '42px' }}>1.000+</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60 mt-1.5">Học Viên Tốt Nghiệp / Năm</div>
          </div>
        </div>

        {/* Bottom block: CTAs + address */}
        <div>
          {/* CTA 1 — filled primary */}
          <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" fullWidth>
            Đăng Ký Học Ngay
          </PillButton>

          {/* CTA 2 — outline */}
          <a
            href="#lich-khai-giang"
            className="press mt-3 w-full inline-flex items-center justify-center gap-2 min-h-[52px] rounded-full border border-white/35 text-white font-heading font-semibold text-[15px]"
          >
            Xem Lịch Khai Giảng
            <ChevronDown size={16} className="text-white/70" />
          </a>

          {/* Address */}
          <div className="flex flex-col gap-2 mt-5">
            <div className="flex items-start gap-2">
              <MapPin size={13} className="text-white/50 flex-shrink-0 mt-0.5" />
              <span className="text-white/55 text-[12px] leading-snug">
                1184 Nguyễn Văn Tạo, Ấp 31 Hiệp Phước, Nhà Bè, TP.HCM
              </span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin size={13} className="text-accent/80 flex-shrink-0 mt-0.5" />
              <span className="text-white/55 text-[12px] leading-snug">
                160 Nguyễn Văn Cừ, Phường Cầu Ông Lãnh, TP.HCM
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* ━━━ DESKTOP LAYOUT (md+) ━━━ */}
      <div className="hidden md:flex relative z-10 flex-1 items-center pt-24 pb-28">
        <div className="container-wide w-full py-8">
          <div className="max-w-none">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2 mb-3"
            >
              <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
              <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-white">
                Đào Tạo Lái Xe TP.HCM
              </span>
            </motion.div>

            <h1
              className="font-heading font-bold text-white mb-4"
              style={{
                fontSize: 'clamp(48px, 6.4vw, 96px)',
                letterSpacing: '-0.025em',
                lineHeight: 1.05,
              }}
            >
              Hành Trình Đến Bằng Lái<br />
              <span className="text-white/70 inline-flex flex-col items-start">
                <span>Khởi Đầu Tại Đây.</span>
                <span className="block w-[60px] h-[3px] bg-accent mt-3" aria-hidden />
              </span>
            </h1>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-2.5 mb-5"
            >
              <div className="flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full border-2 border-accent flex-shrink-0 mt-1.5" />
                <span className="text-white/85 text-[16px] leading-relaxed">
                  <strong className="text-white font-medium">Trụ sở chính:</strong> 1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. Hồ Chí Minh.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full border-2 border-accent flex-shrink-0 mt-1.5" />
                <span className="text-white/85 text-[16px] leading-relaxed">
                  <strong className="text-white font-medium">Chi nhánh:</strong> 160 Nguyễn Văn Cừ, Phường Cầu Ông Lãnh, TP. Hồ Chí Minh.
                </span>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-7"
            >
              {badges.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.08em] text-white/65"
                >
                  <span className="text-accent" aria-hidden>✓</span>
                  {b}
                </span>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.6 }}
            >
              <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919">
                Đăng Ký Tư Vấn Miễn Phí
              </PillButton>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom full-width stats bar — DESKTOP only */}
      <div className="hidden md:block relative z-10 mt-auto bg-black/55 backdrop-blur-md border-t border-white/15">
        <div className="container-wide">
          <div className="grid grid-cols-3">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`flex flex-col items-center text-center py-6 px-3 ${
                  i > 0 ? 'border-l border-white/15' : ''
                }`}
              >
                <span className="font-heading font-bold text-white leading-none whitespace-nowrap" style={{ fontSize: 'clamp(22px, 3vw, 40px)' }}>
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/60 mt-2">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
