'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { fadeUpVariants, defaultViewport } from '@/lib/motion'

const partners = [
  { src: '/images/partner-day-nghe-nha-be.png', alt: 'Trung Tâm Dạy Nghề Nhà Bè' },
  { src: '/images/partner-thanh-danh.png', alt: 'Thành Danh' },
  { src: '/images/partner-thai-son.png', alt: 'Thai Son Group' },
  { src: '/images/partner-thien-tai.png', alt: 'Thiên Tài' },
  { src: '/images/partner-day-nghe.png', alt: 'Trung Tâm Dạy Nghề' },
  { src: '/images/partner-thong-nhat.png', alt: 'Thống Nhất' },
  { src: '/images/partner-dn-dt-laixe.png', alt: 'DN & ĐT Lái Xe' },
]

const all = [...partners, ...partners]

export default function PartnersMarquee() {
  return (
    <section className="py-20 bg-bg-primary border-y border-bg-tertiary overflow-hidden">
      <div className="container-wide mb-12">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex items-center justify-center gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[13px] uppercase tracking-[0.08em] text-accent">
            Đối Tác Tin Cậy
          </span>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden">
        <div className="flex items-center gap-20 whitespace-nowrap animate-ticker-fast">
          {all.map((p, i) => (
            <div
              key={i}
              className="group flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.alt}
                className="object-contain h-16 w-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
