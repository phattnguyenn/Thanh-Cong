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
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-bg-primary">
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
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/50 via-bg-primary/55 to-bg-primary/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/70 via-transparent to-transparent" />
      </div>

      {/* Static chevron decoration above nav */}
      <ChevronTicker />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center pt-32">
        <div className="container-wide w-full py-20">
          <div className="max-w-5xl">
            {/* Eyebrow */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
              <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-accent">
                Đào Tạo Lái Xe TP.HCM
              </span>
            </motion.div>

            {/* H1 */}
            <h1
              className="font-heading font-bold text-white mb-8"
              style={{
                fontSize: 'clamp(56px, 10.5vw, 152px)',
                letterSpacing: '-0.025em',
                lineHeight: 0.92,
              }}
            >
              Hành Trình Đến<br />
              Bằng Lái, Khởi<br />
              <span className="text-text-muted">Đầu Tại Đây.</span>
            </h1>

            {/* Sub eyebrow with dot */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="flex items-center gap-3 mb-10"
            >
              <span className="w-2.5 h-2.5 rounded-full border-2 border-accent flex-shrink-0" />
              <span className="text-text-muted text-[16px] leading-relaxed">
                Tại 4 cơ sở khắp TP.HCM.
              </span>
            </motion.div>

            {/* Primary CTA */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.6 }}
            >
              <PillButton variant="primary" icon={ArrowRight} href="#lien-he">
                Đăng Ký Tư Vấn Miễn Phí
              </PillButton>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom bar — single flex row, no overlap */}
      <div className="relative z-10 hidden lg:block pb-12">
        <div className="container-wide flex items-end justify-between gap-6">
          {/* Bottom left — short description */}
          <div className="max-w-[280px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-dim leading-relaxed">
              Tin cậy. Minh bạch. Tận tâm.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-dim leading-relaxed mt-1">
              Khai giảng định kỳ tại 4 cơ sở.
            </p>
          </div>

          {/* Center — outline CTA */}
          <div className="hidden xl:block">
            <PillButton variant="outline" icon={ArrowRight} href="#khoa-hoc">
              Khám Phá Khóa Học
            </PillButton>
          </div>

          {/* Right — stats */}
          <div className="flex items-stretch">
            {[
              { value: 15, suffix: '+', label: 'Năm' },
              { value: 92, suffix: '%', label: 'Đậu Sát Hạch' },
              { value: 4, suffix: '', label: 'Cơ Sở' },
            ].map((stat, i) => (
              <div
                key={i}
                className={`flex flex-col items-center px-7 ${i > 0 ? 'border-l border-bg-tertiary' : ''}`}
              >
                <span className="font-heading font-bold text-white text-[40px] leading-none">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-text-dim mt-2">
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
