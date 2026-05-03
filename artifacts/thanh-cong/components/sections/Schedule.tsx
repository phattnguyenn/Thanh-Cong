'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'
import { fadeUpStagger, fadeUpVariants, defaultViewport } from '@/lib/motion'

const schedules = [
  { date: '10/03', course: 'B Tự Động', status: 'available', statusLabel: 'Còn chỗ' },
  { date: '15/03', course: 'B Cơ Khí', status: 'available', statusLabel: 'Còn chỗ' },
  { date: '20/03', course: 'C1', status: 'filling', statusLabel: 'Sắp đầy' },
  { date: '25/03', course: 'B Tự Động', status: 'available', statusLabel: 'Còn chỗ' },
  { date: '01/04', course: 'B Cơ Khí', status: 'available', statusLabel: 'Còn chỗ' },
]

export default function Schedule() {
  return (
    <section id="lich-khai-giang" className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[13px] uppercase tracking-[0.08em] text-accent">
            Lịch Khai Giảng
          </span>
        </div>

        <RevealText className="mb-16 max-w-2xl">
          <h2
            className="font-heading font-semibold text-white"
            style={{ fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1.0, letterSpacing: '-0.01em' }}
          >
            Luôn Có Lớp Học Phù Hợp Với Thời Gian Của Bạn
          </h2>
        </RevealText>

        {/* Table */}
        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="rounded-2xl border border-bg-tertiary overflow-hidden"
        >
          {/* Header */}
          <div className="grid grid-cols-4 gap-4 px-8 py-4 border-b border-bg-tertiary">
            {['Ngày', 'Khóa Học', 'Trạng Thái', ''].map((h) => (
              <span key={h} className="font-mono text-[11px] uppercase tracking-widest text-text-dim">
                {h}
              </span>
            ))}
          </div>

          {schedules.map((row, i) => (
            <motion.div
              key={i}
              variants={fadeUpVariants}
              className="group grid grid-cols-4 gap-4 items-center px-8 py-6 border-b border-bg-tertiary last:border-b-0 hover:bg-bg-primary/50 transition-colors duration-200 relative"
            >
              {/* Active dot */}
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-accent rounded-r opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

              <span className="font-mono text-white text-[15px] tracking-wider">{row.date}</span>
              <span className="font-heading font-semibold text-white text-[16px]">{row.course}</span>
              <span
                className={`font-mono text-[12px] uppercase tracking-widest ${
                  row.status === 'filling' ? 'text-gold-accent' : 'text-green-400'
                }`}
              >
                {row.statusLabel} {row.status === 'available' ? '✓' : '⚠'}
              </span>
              <div>
                <PillButton variant="outline" icon={ArrowRight} href="#lien-he" mini>
                  Đăng Ký
                </PillButton>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
