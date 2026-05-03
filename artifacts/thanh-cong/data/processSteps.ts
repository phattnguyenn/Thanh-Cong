import {
  FileText,
  Inbox,
  Calendar,
  BookOpen,
  Monitor,
  Car,
  ClipboardCheck,
  Award,
  type LucideIcon,
} from 'lucide-react'

export interface ProcessStep {
  n: string
  title: string
  desc: string
  icon: LucideIcon
  image?: string
}

export const processSteps: ProcessStep[] = [
  {
    n: '01',
    title: 'Thủ Tục Đăng Ký',
    desc: 'Điền form đăng ký, nộp hồ sơ, chọn lịch khai giảng phù hợp với lịch cá nhân.',
    icon: FileText,
    image: '/images/yard-overview.png',
  },
  {
    n: '02',
    title: 'Nộp & Xử Lý Hồ Sơ',
    desc: 'Trung tâm tiếp nhận và hoàn tất xử lý hồ sơ trong vòng 2–3 ngày làm việc.',
    icon: Inbox,
    image: '/images/bg-decor-1.png',
  },
  {
    n: '03',
    title: 'Nhận Thông Tin Lớp',
    desc: 'Xác nhận lịch học, nhận tài liệu và thông tin lớp học đầy đủ.',
    icon: Calendar,
    image: '/images/bg-decor-3.png',
  },
  {
    n: '04',
    title: 'Học Lý Thuyết',
    desc: 'Ôn 450 câu hỏi pháp luật giao thông, học trực tiếp kết hợp ứng dụng ôn tập.',
    icon: BookOpen,
    image: '/images/course-b1-auto.png',
  },
  {
    n: '05',
    title: 'Học Cabin Điện Tử',
    desc: 'Luyện lái xe mô phỏng trong cabin điện tử hiện đại trước khi ra sân thật.',
    icon: Monitor,
    image: '/images/training-car-stop.png',
  },
  {
    n: '06',
    title: 'Học Thực Hành',
    desc: 'Thực hành lái xe trên sân tập đạt chuẩn với giáo viên dày dạn kinh nghiệm.',
    icon: Car,
    image: '/images/fleet-red-cars.png',
  },
  {
    n: '07',
    title: 'Thi Tốt Nghiệp',
    desc: 'Thi đánh giá kỹ năng nội bộ trước khi đăng ký thi sát hạch chính thức.',
    icon: ClipboardCheck,
    image: '/images/fleet-yard-2.png',
  },
  {
    n: '08',
    title: 'Thi Sát Hạch',
    desc: 'Thi tại Trung tâm sát hạch, nhận bằng lái xe ngay sau khi đậu.',
    icon: Award,
    image: '/images/hero-fleet.png',
  },
]
