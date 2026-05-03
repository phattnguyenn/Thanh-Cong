'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'
import { fadeUpVariants, defaultViewport } from '@/lib/motion'

const steps = [
  {
    n: '01',
    title: 'Thủ Tục Đăng Ký',
    desc: 'Điền form đăng ký, nộp hồ sơ, chọn lịch khai giảng phù hợp với lịch cá nhân.',
  },
  {
    n: '02',
    title: 'Nộp & Xử Lý Hồ Sơ',
    desc: 'Trung tâm tiếp nhận và hoàn tất xử lý hồ sơ trong vòng 2–3 ngày làm việc.',
  },
  {
    n: '03',
    title: 'Nhận Thông Tin Lớp',
    desc: 'Xác nhận lịch học, nhận tài liệu và thông tin lớp học đầy đủ.',
  },
  {
    n: '04',
    title: 'Học Lý Thuyết',
    desc: 'Ôn 450 câu hỏi pháp luật giao thông, học trực tiếp kết hợp ứng dụng ôn tập.',
  },
  {
    n: '05',
    title: 'Học Cabin Điện Tử',
    desc: 'Luyện lái xe mô phỏng trong cabin điện tử hiện đại trước khi ra sân thật.',
  },
  {
    n: '06',
    title: 'Học Thực Hành',
    desc: 'Thực hành lái xe trên sân tập đạt chuẩn với giáo viên dày dạn kinh nghiệm.',
  },
  {
    n: '07',
    title: 'Thi Tốt Nghiệp',
    desc: 'Thi đánh giá kỹ năng nội bộ trước khi đăng ký thi sát hạch chính thức.',
  },
  {
    n: '08',
    title: 'Thi Sát Hạch',
    desc: 'Thi tại Trung tâm sát hạch, nhận bằng lái xe ngay sau khi đậu.',
  },
]

export default function ProcessTimeline() {
  return (
    <section id="quy-trinh" className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[13px] uppercase tracking-[0.08em] text-accent">
            Quy Trình Đào Tạo
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left sticky column */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <RevealText className="mb-6">
              <h2
                className="font-heading font-semibold text-white leading-none"
                style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', letterSpacing: '-0.015em' }}
              >
                Hành Trình<br />8 Bước Đến<br />Bằng Lái
              </h2>
            </RevealText>
            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="text-text-muted text-[16px] leading-relaxed mb-8 max-w-md"
            >
              Quy trình được thiết kế rõ ràng, minh bạch từng bước giúp học viên an tâm học tập và đạt kết quả tốt nhất.
            </motion.p>
            <PillButton variant="outline" icon={ArrowRight} href="#lien-he">
              Đăng Ký Ngay
            </PillButton>
          </div>

          {/* Right timeline */}
          <div className="relative">
            {/* Line track */}
            <div className="absolute left-[27px] top-0 bottom-0 w-px bg-bg-tertiary" />

            <div className="flex flex-col gap-0">
              {steps.map((step, i) => (
                <motion.div
                  key={step.n}
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={defaultViewport}
                  transition={{ delay: i * 0.05 }}
                  className="group relative flex gap-6 pb-10 last:pb-0"
                >
                  {/* Circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-14 h-14 rounded-full border border-bg-tertiary bg-bg-secondary flex items-center justify-center group-hover:border-accent group-hover:bg-accent transition-all duration-300">
                      <span className="font-mono text-[13px] text-text-dim group-hover:text-white transition-colors duration-300">
                        {step.n}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-3 pb-2">
                    <h3 className="font-heading font-semibold text-white text-xl mb-2 leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-text-dim text-[15px] leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
