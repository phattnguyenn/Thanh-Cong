'use client'
import { motion } from 'framer-motion'
import { Building2, GraduationCap, Trophy, MapPin } from 'lucide-react'
import RevealText from '@/components/RevealText'
import CountUp from '@/components/CountUp'
import { fadeUpStagger, fadeUpVariants, defaultViewport } from '@/lib/motion'

const stats = [
  { value: 10000, suffix: '+', label: 'Học Viên Tốt Nghiệp' },
  { value: 92, suffix: '%', label: 'Tỷ Lệ Đậu' },
  { value: 15, suffix: '+', label: 'Năm Kinh Nghiệm' },
  { value: 4, suffix: '', label: 'Cơ Sở TP.HCM' },
]

const pillars = [
  {
    icon: Building2,
    title: 'Cơ Sở Vật Chất Hiện Đại',
    desc: 'Sân tập đạt chuẩn Bộ GTVT, trang bị cabin điện tử mô phỏng, xe học đời mới nhất.',
  },
  {
    icon: GraduationCap,
    title: 'Đội Ngũ Giáo Viên Giàu Kinh Nghiệm',
    desc: '100% giáo viên có chứng chỉ hành nghề quốc gia, kinh nghiệm giảng dạy trên 5 năm.',
  },
  {
    icon: Trophy,
    title: 'Tỷ Lệ Đậu Sát Hạch Cao',
    desc: 'Hơn 92% học viên đậu sát hạch ngay lần thi đầu tiên — chúng tôi cam kết chất lượng đầu ra.',
  },
  {
    icon: MapPin,
    title: '4 Cơ Sở Thuận Tiện Đi Lại',
    desc: 'Nhà Bè, Tân Bình, Quận 4 — dễ dàng tiếp cận từ mọi quận trong TP.HCM.',
  },
]

export default function WhyUsStats() {
  return (
    <section className="section-padding bg-bg-primary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-accent">
            Vì Sao Chọn Thành Công
          </span>
        </div>

        {/* H2 */}
        <RevealText className="mb-16 max-w-3xl">
          <h2
            className="font-heading font-semibold text-white leading-none"
            style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', lineHeight: 1.0, letterSpacing: '-0.015em' }}
          >
            Tại Sao Hơn 10.000<br />Học Viên Tin Chọn Thành Công?
          </h2>
        </RevealText>

        {/* Stats row */}
        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-2 lg:grid-cols-4 gap-0 mb-20 border border-bg-tertiary rounded-2xl overflow-hidden"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariants}
              className={`flex flex-col items-center py-10 px-6 ${
                i > 0 ? 'border-l border-bg-tertiary' : ''
              } ${i >= 2 ? 'border-t lg:border-t-0 border-bg-tertiary' : ''}`}
            >
              <span
                className="font-heading font-semibold text-white leading-none mb-3"
                style={{ fontSize: 'clamp(48px, 6vw, 96px)' }}
              >
                <CountUp end={stat.value} suffix={stat.suffix} />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-text-dim text-center">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Pillars grid */}
        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {pillars.map((p) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.title}
                variants={fadeUpVariants}
                className="group bg-bg-secondary rounded-2xl p-8 border border-bg-tertiary hover:border-accent transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon size={24} className="text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-white text-lg mb-3 leading-tight">
                  {p.title}
                </h3>
                <p className="text-text-dim text-[14px] leading-relaxed">{p.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
