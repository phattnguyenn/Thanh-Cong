'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ChevronTicker from '@/components/ChevronTicker'
import CountUp from '@/components/CountUp'
import PillButton from '@/components/PillButton'
import { fadeUpVariants, defaultViewport } from '@/lib/motion'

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
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/40 via-bg-primary/60 to-bg-primary/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/70 via-transparent to-transparent" />
      </div>

      {/* Chevron ticker - below nav */}
      <div className="relative z-10 mt-20 pt-4">
        <ChevronTicker />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="container-wide w-full py-20">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
              <span className="font-mono text-[13px] uppercase tracking-[0.08em] text-accent">
                Đào Tạo Lái Xe TP.HCM
              </span>
            </motion.div>

            {/* H1 */}
            <div className="overflow-hidden mb-8">
              <motion.h1
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 1.0, ease: 'easeOut', delay: 0.1 }}
                className="font-heading font-semibold text-white leading-none tracking-tight"
                style={{ fontSize: 'clamp(52px, 9vw, 120px)', letterSpacing: '-0.02em', lineHeight: 0.95 }}
              >
                Hành Trình Đến<br />
                <span className="text-white">Bằng Lái Xe</span><br />
                <span className="text-text-muted">Bắt Đầu Tại Đây</span>
              </motion.h1>
            </div>

            {/* Sub */}
            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="text-text-muted text-[17px] leading-relaxed max-w-[560px] mb-10 font-body"
            >
              Hơn 15 năm kinh nghiệm đào tạo, tỷ lệ đậu sát hạch trên 92%. Chúng tôi không chỉ dạy lái xe — chúng tôi xây dựng những người lái xe an toàn cho TP.HCM.
            </motion.p>

            {/* CTA */}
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

      {/* Stats - bottom right */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-20 right-0 z-10 hidden lg:flex items-stretch"
        style={{ right: 'clamp(24px, 5vw, 80px)' }}
      >
        {[
          { value: 15, suffix: '+', label: 'Năm' },
          { value: 92, suffix: '%', label: 'Đậu Sát Hạch' },
          { value: 4, suffix: '', label: 'Cơ Sở' },
        ].map((stat, i) => (
          <div
            key={i}
            className={`flex flex-col items-center px-8 py-4 ${i > 0 ? 'border-l border-bg-tertiary' : ''}`}
          >
            <span className="font-heading font-semibold text-white text-4xl leading-none">
              <CountUp end={stat.value} suffix={stat.suffix} />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-text-dim mt-2">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Bottom left text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        className="absolute bottom-20 left-0 z-10 hidden lg:block"
        style={{ left: 'clamp(24px, 5vw, 80px)' }}
      >
        <p className="font-mono text-[12px] uppercase tracking-widest text-text-dim leading-relaxed">
          Tin cậy. Minh bạch. Tận tâm.
        </p>
        <p className="font-mono text-[12px] uppercase tracking-widest text-text-dim leading-relaxed">
          Khai giảng định kỳ tại 4 cơ sở TP.HCM.
        </p>
      </motion.div>

      {/* Bottom right button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        className="absolute bottom-20 z-10 hidden xl:block"
        style={{ right: 'calc(clamp(24px, 5vw, 80px) + 340px)' }}
      >
        <PillButton variant="outline" icon={ArrowRight} href="#khoa-hoc">
          Khám Phá Khóa Học
        </PillButton>
      </motion.div>
    </section>
  )
}
