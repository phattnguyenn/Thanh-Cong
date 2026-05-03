'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ChevronTicker from '@/components/ChevronTicker'
import CountUp from '@/components/CountUp'
import PillButton from '@/components/PillButton'
import { fadeUpVariants } from '@/lib/motion'

export default function Hero() {
  const stats = [
    { value: 15, suffix: '+', label: 'Năm' },
    { value: 92, suffix: '%', label: 'Đậu Sát Hạch' },
    { value: 10, suffix: 'k+', label: 'Học Viên' },
  ]

  const badges = [
    'Được cấp phép Sở GTVT',
    'Thành lập 2009',
    'Cam kết thi lại miễn phí',
  ]

  return (
    <section className="relative min-h-[100svh] flex flex-col overflow-hidden bg-dark-bg">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-fleet.png"
          alt="Đội xe Thành Công"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Overlay gradient — keep dark so white text reads */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/55 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
      </div>

      {/* Static chevron decoration above nav */}
      <ChevronTicker />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center pt-20 md:pt-24 pb-24 md:pb-28">
        <div className="container-wide w-full py-6 md:py-8">
          <div className="max-w-none">
            {/* Eyebrow */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2 mb-3"
            >
              <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
              <span className="font-mono text-[11px] md:text-[12px] uppercase tracking-[0.1em] text-white">
                Đào Tạo Lái Xe TP.HCM
              </span>
            </motion.div>

            {/* H1 — 2 dòng */}
            <h1
              className="font-heading font-bold text-white mb-4"
              style={{
                fontSize: 'clamp(32px, 6.4vw, 96px)',
                letterSpacing: '-0.025em',
                lineHeight: 1.05,
              }}
            >
              Hành Trình Đến Bằng Lái<br />
              <span className="text-white/70 inline-flex flex-col items-start">
                <span>Khởi Đầu Tại Đây.</span>
                <span className="block w-[60px] h-[3px] bg-accent mt-2 md:mt-3" aria-hidden />
              </span>
            </h1>

            {/* Sub eyebrow with dot */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="flex items-start gap-3 mb-5"
            >
              <span className="w-2.5 h-2.5 rounded-full border-2 border-accent flex-shrink-0 mt-1.5" />
              <span className="text-white/85 text-[14px] md:text-[16px] leading-relaxed">
                1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. Hồ Chí Minh.
              </span>
            </motion.div>

            {/* Trust badges */}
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
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] md:text-[12px] uppercase tracking-[0.08em] text-white/65"
                >
                  <span className="text-accent" aria-hidden>✓</span>
                  {b}
                </span>
              ))}
            </motion.div>

            {/* Primary CTA */}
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

      {/* Bottom full-width stats bar — pinned, backdrop-blur, all viewports */}
      <div className="relative z-10 mt-auto bg-black/55 backdrop-blur-md border-t border-white/15">
        <div className="container-wide">
          <div className="grid grid-cols-3">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`flex flex-col items-center text-center py-5 md:py-6 px-3 ${
                  i > 0 ? 'border-l border-white/15' : ''
                }`}
              >
                <span className="font-heading font-bold text-white leading-none whitespace-nowrap" style={{ fontSize: 'clamp(22px, 3vw, 40px)' }}>
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </span>
                <span className="font-mono text-[9px] md:text-[11px] uppercase tracking-[0.15em] text-white/60 mt-1.5 md:mt-2">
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
