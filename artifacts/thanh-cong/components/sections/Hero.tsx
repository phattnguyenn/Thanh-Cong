'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Phone, MessageCircle } from 'lucide-react'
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
      <div className="md:hidden relative z-10 flex-1 flex flex-col pt-20 pb-6 px-5">
        {/* Eyebrow — slogan */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white">
            Thành Công — Vững Tin Tay Lái
          </span>
        </div>

        {/* H1 */}
        <h1
          className="font-heading font-bold text-white"
          style={{
            fontSize: '40px',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
          }}
        >
          Hành Trình Đến Bằng Lái{' '}
          <span className="text-white/70">
            Khởi Đầu Tại Đây.
          </span>
        </h1>
        <span className="block w-[44px] h-[3px] bg-accent mt-3" aria-hidden />

        {/* Credibility lines (replaces address) */}
        <p className="mt-4 text-[15px] text-white leading-snug font-medium">
          Top 3 trung tâm đào tạo &amp; sát hạch lái xe TP.HCM
        </p>
        <p className="mt-1 text-[13px] text-white/65 leading-snug">
          Thành lập 2009 · 1.000+ học viên/năm · Cấp phép Sở GTVT
        </p>

        {/* spacer pushes CTA stack down */}
        <div className="flex-1 min-h-[24px]" />

        {/* Glass stats card (iOS) — 16 NĂM / TOP 3 / 1000+ */}
        <div className="bg-white/[0.08] backdrop-blur-md rounded-2xl border border-white/15 p-3 mb-4">
          <div className="grid grid-cols-3">
            {mobileStats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center text-center px-1 ${i > 0 ? 'border-l border-white/15' : ''}`}
              >
                <span className="font-heading font-bold text-white leading-none whitespace-nowrap text-[20px]">
                  {stat.display}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/60 mt-1.5 text-center">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Primary CTA full-width */}
        <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" fullWidth>
          Đăng Ký Tư Vấn Miễn Phí
        </PillButton>

        {/* Two secondary CTAs */}
        <div className="flex gap-3 mt-3">
          <a
            href="https://zalo.me/0867741919"
            target="_blank"
            rel="noopener noreferrer"
            className="press flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full border border-white/25 text-white font-mono text-[12px] uppercase tracking-[0.08em]"
          >
            <MessageCircle size={15} />
            Nhắn Zalo
          </a>
          <a
            href="tel:1900636836"
            className="press flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full border border-white/25 text-white font-mono text-[12px] uppercase tracking-[0.08em]"
          >
            <Phone size={15} />
            Gọi Ngay
          </a>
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
              className="flex items-start gap-3 mb-5"
            >
              <span className="w-2.5 h-2.5 rounded-full border-2 border-accent flex-shrink-0 mt-1.5" />
              <span className="text-white/85 text-[16px] leading-relaxed">
                1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. Hồ Chí Minh.
              </span>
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
