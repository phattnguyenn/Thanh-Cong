import Image from 'next/image'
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
    <section id="quy-trinh" className="relative section-padding bg-dark-bg overflow-hidden">
      {/* Decorative top-right radial */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-20 w-[700px] h-[700px] rounded-full opacity-100"
        style={{ background: 'radial-gradient(ellipse 600px 600px at 100% 0%, rgba(218,37,29,0.10) 0%, transparent 70%)' }}
      />

      <div className="relative container-wide">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-white/80">
            Quy Trình Đào Tạo
          </span>
        </div>

        {/* MOBILE: header + horizontal scroll cards */}
        <div className="lg:hidden">
          <h2
            className="font-heading font-semibold text-white leading-[1.05] mb-4"
            style={{ fontSize: '32px', letterSpacing: '-0.015em' }}
          >
            Hành Trình 8 Bước Đến Bằng Lái
          </h2>
          <p className="text-white/65 text-[15px] leading-relaxed mb-6 max-w-md">
            Quy trình minh bạch từng bước — vuốt ngang để xem.
          </p>

          <div className="h-scroll mb-7" style={{ scrollPaddingInline: '20px' }}>
            {steps.map((step, idx) => (
              <div
                key={step.n}
                className="flex-shrink-0 w-[280px] bg-dark-card rounded-2xl p-5 border border-dark-border"
                style={{ scrollMarginInlineStart: idx === 0 ? '20px' : undefined }}
              >
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-heading font-bold text-accent leading-none" style={{ fontSize: '40px' }}>
                    {step.n}
                  </span>
                  <span className="font-mono text-[10px] text-white/55 uppercase tracking-wider">
                    Bước {parseInt(step.n)}/8
                  </span>
                </div>
                <h3 className="text-white font-semibold text-[17px] mb-2 leading-tight font-heading">
                  {step.title}
                </h3>
                <p className="text-white/60 text-[13px] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" fullWidth>
            Đăng Ký Ngay
          </PillButton>
        </div>

        {/* DESKTOP: original 2-col layout */}
        <div className="hidden lg:grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 lg:gap-20">
          {/* Left sticky column */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <RevealText className="mb-4">
              <h2
                className="font-heading font-semibold text-white leading-none"
                style={{ fontSize: 'clamp(32px, 5.5vw, 80px)', letterSpacing: '-0.015em' }}
              >
                Hành Trình<br />8 Bước Đến<br />Bằng Lái
              </h2>
            </RevealText>
            <p className="text-white/65 text-[15px] md:text-[16px] leading-relaxed mb-7 max-w-md">
              Quy trình được thiết kế rõ ràng, minh bạch từng bước giúp học viên an tâm học tập và đạt kết quả tốt nhất.
            </p>
            <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919">
              Đăng Ký Ngay
            </PillButton>

            {/* Decorative image — hidden mobile */}
            <div className="hidden lg:block relative mt-10 rounded-2xl overflow-hidden h-[400px] ring-1 ring-white/10">
              <Image
                src="/images/fleet-red-cars.png"
                alt="Đội xe Thành Công"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 0px, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right timeline */}
          <div className="relative">
            {/* Line track — aligned to circle center */}
            <div className="absolute left-[21px] md:left-[23px] top-0 bottom-0 w-px bg-white/10" />

            <div className="flex flex-col gap-0">
              {steps.map((step) => (
                <div
                  key={step.n}
                  className="group relative flex gap-4 md:gap-5 pb-6 md:pb-8 last:pb-0"
                >
                  {/* Circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-white/15 bg-dark-bg flex items-center justify-center group-hover:border-accent group-hover:bg-accent transition-all duration-300">
                      <span className="font-mono text-[12px] text-white/70 group-hover:text-white transition-colors duration-300">
                        {step.n}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-2 pb-1 min-w-0">
                    <h3 className="font-heading font-semibold text-white text-lg md:text-xl mb-1.5 leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-white/55 text-[14px] md:text-[15px] leading-relaxed">{step.desc}</p>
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
