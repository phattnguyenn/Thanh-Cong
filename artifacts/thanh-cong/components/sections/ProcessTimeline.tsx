import { ArrowRight } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'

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
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Quy Trình Đào Tạo
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24">
          {/* Left sticky column */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <RevealText className="mb-5 md:mb-6">
              <h2
                className="font-heading font-semibold text-ink leading-none"
                style={{ fontSize: 'clamp(32px, 5.5vw, 80px)', letterSpacing: '-0.015em' }}
              >
                Hành Trình<br />8 Bước Đến<br />Bằng Lái
              </h2>
            </RevealText>
            <p className="text-text-muted text-[15px] md:text-[16px] leading-relaxed mb-6 md:mb-8 max-w-md">
              Quy trình được thiết kế rõ ràng, minh bạch từng bước giúp học viên an tâm học tập và đạt kết quả tốt nhất.
            </p>
            <PillButton variant="outline" icon={ArrowRight} href="https://zalo.me/0867741919">
              Đăng Ký Ngay
            </PillButton>
          </div>

          {/* Right timeline */}
          <div className="relative">
            {/* Line track — aligned to circle center (24px on mobile, 27px desktop) */}
            <div className="absolute left-[23px] md:left-[27px] top-0 bottom-0 w-px bg-bg-tertiary" />

            <div className="flex flex-col gap-0">
              {steps.map((step) => (
                <div
                  key={step.n}
                  className="group relative flex gap-4 md:gap-6 pb-6 md:pb-10 last:pb-0"
                >
                  {/* Circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-bg-tertiary bg-bg-primary flex items-center justify-center group-hover:border-accent group-hover:bg-accent transition-all duration-300">
                      <span className="font-mono text-[12px] md:text-[13px] text-text-dim group-hover:text-white transition-colors duration-300">
                        {step.n}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-2.5 md:pt-3 pb-1 md:pb-2 min-w-0">
                    <h3 className="font-heading font-semibold text-ink text-lg md:text-xl mb-1.5 md:mb-2 leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-text-dim text-[14px] md:text-[15px] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
