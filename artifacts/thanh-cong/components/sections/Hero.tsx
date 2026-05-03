'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ChevronTicker from '@/components/ChevronTicker'
import CountUp from '@/components/CountUp'
import PillButton from '@/components/PillButton'
import { fadeUpVariants } from '@/lib/motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-dark-bg">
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
      <div className="relative z-10 flex-1 flex items-center pt-24">
        <div className="container-wide w-full py-8">
          <div className="max-w-none">
            {/* Eyebrow */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2 mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
              <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-white">
                Đào Tạo Lái Xe TP.HCM
              </span>
            </motion.div>

            {/* H1 — 2 dòng */}
            <h1
              className="font-heading font-bold text-white mb-5"
              style={{
                fontSize: 'clamp(40px, 6.4vw, 96px)',
                letterSpacing: '-0.025em',
                lineHeight: 1.05,
              }}
            >
              <span className="whitespace-nowrap">Hành Trình Đến Bằng Lái</span><br />
              <span className="text-white/70">Khởi Đầu Tại Đây.</span>
            </h1>

            {/* Sub eyebrow with dot */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="flex items-center gap-3 mb-7"
            >
              <span className="w-2.5 h-2.5 rounded-full border-2 border-accent flex-shrink-0" />
              <span className="text-white/85 text-[16px] leading-relaxed">
                1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. Hồ Chí Minh.
              </span>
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

      {/* Bottom bar — single flex row, no overlap */}
      <div className="relative z-10 hidden lg:block pb-8">
        <div className="container-wide flex items-end justify-between gap-6">
          {/* Bottom left — short description */}
          <div className="max-w-[280px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/60 leading-relaxed">
              Tin cậy. Minh bạch. Tận tâm.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/60 leading-relaxed mt-1">
              1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. HCM.
            </p>
          </div>

          {/* Right — stats */}
          <div className="flex items-stretch">
            {[
              { value: 15, suffix: '+', label: 'Năm' },
              { value: 92, suffix: '%', label: 'Đậu Sát Hạch' },
              { value: 10, suffix: 'k+', label: 'Học Viên' },
            ].map((stat, i) => (
              <div
                key={i}
                className={`flex flex-col items-center px-7 ${i > 0 ? 'border-l border-white/15' : ''}`}
              >
                <span className="font-heading font-bold text-white text-[40px] leading-none">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/60 mt-2">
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
