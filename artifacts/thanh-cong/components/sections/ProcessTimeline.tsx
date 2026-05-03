import {
  ArrowRight,
  ClipboardList,
  FileCheck2,
  Bell,
  BookOpen,
  MonitorPlay,
  Car,
  GraduationCap,
  Award,
} from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'

const steps = [
  {
    n: '01',
    icon: ClipboardList,
    title: 'Thủ Tục Đăng Ký',
    desc: 'Điền form đăng ký, nộp hồ sơ, chọn lịch khai giảng phù hợp với lịch cá nhân.',
  },
  {
    n: '02',
    icon: FileCheck2,
    title: 'Nộp & Xử Lý Hồ Sơ',
    desc: 'Trung tâm tiếp nhận và hoàn tất xử lý hồ sơ trong vòng 2–3 ngày làm việc.',
  },
  {
    n: '03',
    icon: Bell,
    title: 'Nhận Thông Tin Lớp',
    desc: 'Xác nhận lịch học, nhận tài liệu và thông tin lớp học đầy đủ.',
  },
  {
    n: '04',
    icon: BookOpen,
    title: 'Học Lý Thuyết',
    desc: 'Ôn 450 câu hỏi pháp luật giao thông, học trực tiếp kết hợp ứng dụng ôn tập.',
  },
  {
    n: '05',
    icon: MonitorPlay,
    title: 'Học Cabin Điện Tử',
    desc: 'Luyện lái xe mô phỏng trong cabin điện tử hiện đại trước khi ra sân thật.',
  },
  {
    n: '06',
    icon: Car,
    title: 'Học Thực Hành',
    desc: 'Thực hành lái xe trên sân tập đạt chuẩn với giáo viên dày dạn kinh nghiệm.',
  },
  {
    n: '07',
    icon: GraduationCap,
    title: 'Thi Tốt Nghiệp',
    desc: 'Thi đánh giá kỹ năng nội bộ trước khi đăng ký thi sát hạch chính thức.',
  },
  {
    n: '08',
    icon: Award,
    title: 'Thi Sát Hạch',
    desc: 'Thi tại Trung tâm sát hạch, nhận bằng lái xe ngay sau khi đậu.',
  },
]

export default function ProcessTimeline() {
  return (
    <section id="quy-trinh" className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Quy Trình Đào Tạo
          </span>
        </div>

        {/* Heading row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-16 items-end">
          <div className="lg:col-span-7">
            <RevealText>
              <h2
                className="font-heading font-semibold text-ink leading-none"
                style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', letterSpacing: '-0.015em' }}
              >
                Hành Trình<br />8 Bước Đến Bằng Lái
              </h2>
            </RevealText>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="text-text-muted text-[16px] leading-relaxed max-w-md">
              Quy trình được thiết kế rõ ràng, minh bạch từng bước giúp học viên an tâm học tập và đạt kết quả tốt nhất.
            </p>
            <div>
              <PillButton variant="outline" icon={ArrowRight} href="https://zalo.me/0867741919">
                Đăng Ký Ngay
              </PillButton>
            </div>
          </div>
        </div>

        {/* Cards grid — FeatureCard style: centered, icon-in-circle, hover lift */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.n}
                className="group relative bg-bg-primary rounded-2xl border border-bg-tertiary p-8 flex flex-col items-center text-center transition-all duration-300 ease-out hover:shadow-lg hover:-translate-y-2 hover:border-accent"
              >
                {/* Step number badge — top corner */}
                <span className="absolute top-4 right-4 font-mono text-[11px] tracking-widest text-text-dim group-hover:text-accent transition-colors duration-300">
                  {step.n}
                </span>

                {/* Icon in circle */}
                <div className="mb-6 bg-bg-secondary group-hover:bg-accent/10 p-5 rounded-full transition-colors duration-300 ring-1 ring-bg-tertiary group-hover:ring-accent/30">
                  <Icon size={28} className="text-ink group-hover:text-accent transition-colors duration-300" strokeWidth={1.6} />
                </div>

                {/* Title */}
                <h3 className="font-heading font-semibold text-ink text-[17px] mb-2 tracking-tight leading-tight">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-text-dim text-[14px] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
