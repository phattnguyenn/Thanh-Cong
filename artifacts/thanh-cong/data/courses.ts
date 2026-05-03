export type Course = {
  slug: string
  number: string
  title: string
  shortName: string
  image: string
  badge: string | null
  subtitle: string
  description: string
  duration: string
  hours: string
  vehicles: string[]
  features: string[]
}

export const COURSES: Course[] = [
  {
    slug: 'hang-b1',
    number: '01',
    title: 'Hạng B Tự Động (B1)',
    shortName: 'Hạng B Tự Động',
    image: '/images/course-b1-auto.png',
    badge: 'Phổ Biến Nhất',
    subtitle: 'Xe ô tô số tự động dưới 9 chỗ',
    description:
      'Bằng lái xe B1 dành cho cá nhân/gia đình, không kinh doanh vận tải. Lái xe số tự động 4-9 chỗ, tải dưới 3,5 tấn.',
    duration: '3–4 tháng',
    hours: '292 giờ',
    vehicles: ['Xe ô tô số tự động 4-9 chỗ', 'Xe tải dưới 3,5 tấn (số tự động)'],
    features: [
      '292 giờ học theo chuẩn Bộ GTVT',
      'Thực hành tại sân tập đạt chuẩn',
      'Cabin điện tử mô phỏng hiện đại',
      'Giáo viên chứng chỉ hành nghề quốc gia',
    ],
  },
  {
    slug: 'hang-b2',
    number: '02',
    title: 'Hạng B Cơ Khí (B2)',
    shortName: 'Hạng B Cơ Khí',
    image: '/images/course-b2-manual.png',
    badge: null,
    subtitle: 'Xe ô tô số sàn dưới 9 chỗ',
    description:
      'Bằng lái phổ biến, lái được cả số sàn và tự động, kinh doanh vận tải (Grab, taxi), đổi được bằng quốc tế IDP.',
    duration: '4–5 tháng',
    hours: '352 giờ',
    vehicles: ['Xe ô tô số sàn 4-9 chỗ', 'Xe ô tô số tự động 4-9 chỗ', 'Xe tải dưới 3,5 tấn'],
    features: [
      '352 giờ học theo chuẩn Bộ GTVT',
      'Luyện kỹ năng sang số thành thạo',
      'Thực hành trên xe đời mới nhất',
      'Ôn luyện 450 câu lý thuyết pháp luật',
    ],
  },
  {
    slug: 'hang-c',
    number: '03',
    title: 'Hạng C1',
    shortName: 'Hạng C1',
    image: '/images/course-c1-truck.png',
    badge: null,
    subtitle: 'Xe tải trọng tải dưới 3,5 tấn',
    description:
      'Bằng lái xe tải hạng nặng (trên 3,5 tấn), lái được cả xe 4-9 chỗ, mở rộng cơ hội việc làm chuyên nghiệp.',
    duration: '4–5 tháng',
    hours: '420 giờ',
    vehicles: ['Xe ô tô số sàn & tự động 4-9 chỗ', 'Xe tải từ 3,5 tấn trở lên'],
    features: [
      'Đào tạo lái xe tải hạng nhẹ',
      'Kỹ năng xử lý xe tải chuyên biệt',
      'Sân luyện tập xe tải chuẩn Bộ GTVT',
      'Hỗ trợ hồ sơ thi sát hạch trọn gói',
    ],
  },
]

export const getCourse = (slug: string) => COURSES.find((c) => c.slug === slug)
export const getOtherCourses = (slug: string) => COURSES.filter((c) => c.slug !== slug)
