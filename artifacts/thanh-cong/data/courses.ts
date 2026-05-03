export type Course = {
  slug: string
  number: string
  title: string
  shortName: string
  licenseType: string
  image: string
  badge: string | null
  subtitle: string
  description: string
  what: string
  minAge: number
  duration: string
  hours: string
  vehicles: string[]
  features: string[]
  material: string
  validity: string
  notAllowed?: string[]
  bestFor: string[]
}

export const COURSES: Course[] = [
  {
    slug: 'hang-b1',
    number: '01',
    title: 'Hạng B Tự Động (B1)',
    shortName: 'Hạng B Tự Động',
    licenseType: 'B1',
    image: '/images/course-b1-auto.png',
    badge: 'Phổ Biến Nhất',
    subtitle: 'Xe ô tô số tự động dưới 9 chỗ',
    description:
      'Bằng lái xe B1 dành cho cá nhân/gia đình, không kinh doanh vận tải. Lái xe số tự động 4-9 chỗ, tải dưới 3,5 tấn.',
    what:
      'Bằng lái xe B1 là hạng xe ưu tiên dành cho các bạn mua xe riêng để chở gia đình, hoặc tài xế công ty chở công nhân viên đi làm. Bằng B1 chỉ được phép lái các loại ô tô có hệ thống số tự động (từ 4 đến 9 chỗ) và xe tải có tải trọng dưới 3,5 tấn (số tự động). Đây là lựa chọn lý tưởng cho những ai mới bắt đầu, ưu tiên sự thoải mái và an toàn khi di chuyển trong đô thị.',
    minAge: 18,
    duration: '3–4 tháng',
    hours: '292 giờ',
    vehicles: [
      'Xe ô tô số tự động từ 4 đến 9 chỗ',
      'Xe tải trọng tải dưới 3,5 tấn (số tự động)',
    ],
    notAllowed: [
      'Không lái được xe số sàn',
      'Không phục vụ kinh doanh vận tải (Grab, taxi, xe công nghệ)',
    ],
    bestFor: [
      'Cá nhân, gia đình mua xe riêng',
      'Phụ nữ, người mới lái muốn dễ học',
      'Tài xế nội bộ doanh nghiệp',
    ],
    features: [
      '292 giờ học theo chuẩn Bộ GTVT',
      'Thực hành tại sân tập đạt chuẩn',
      'Cabin điện tử mô phỏng hiện đại',
      'Giáo viên chứng chỉ hành nghề quốc gia',
    ],
    material:
      'Bằng lái xe B1 được làm từ chất liệu nhựa PET cao cấp, chịu được nhiệt độ lên đến 200°C, chống bong tróc và phai mực. Hình dáng tương tự thẻ ATM, dễ bảo quản trong ví.',
    validity:
      'Có thời hạn đến khi người lái đủ 55 tuổi (nữ) và đủ 60 tuổi (nam). Trường hợp người lái trên 45 tuổi (nữ) hoặc trên 50 tuổi (nam) thì giấy phép được cấp có thời hạn 10 năm kể từ ngày cấp.',
  },
  {
    slug: 'hang-b2',
    number: '02',
    title: 'Hạng B Cơ Khí (B2)',
    shortName: 'Hạng B Cơ Khí',
    licenseType: 'B2',
    image: '/images/course-b2-manual.png',
    badge: null,
    subtitle: 'Xe ô tô số sàn dưới 9 chỗ — đa năng nhất',
    description:
      'Bằng lái phổ biến, lái được cả số sàn và tự động, kinh doanh vận tải (Grab, taxi), đổi được bằng quốc tế IDP.',
    what:
      'Bằng lái xe B2 là hạng xe được nhiều người chọn học hiện nay nhờ tính linh hoạt cao. Bằng B2 được phép lái cả xe số sàn (từ 4 đến 9 chỗ), xe số tự động (từ 4 đến 9 chỗ) và xe tải có tải trọng dưới 3,5 tấn. Đặc biệt, bằng B2 có thể đổi sang bằng lái xe quốc tế (IDP) khi đi nước ngoài và sử dụng được cho mục đích kinh doanh vận tải như Grab, Be, taxi công nghệ.',
    minAge: 18,
    duration: '4–5 tháng',
    hours: '352 giờ',
    vehicles: [
      'Xe ô tô số sàn từ 4 đến 9 chỗ',
      'Xe ô tô số tự động từ 4 đến 9 chỗ',
      'Xe tải trọng tải dưới 3,5 tấn',
      'Đổi được bằng lái xe quốc tế (IDP)',
    ],
    bestFor: [
      'Người muốn lái được mọi loại xe phổ thông',
      'Tài xế Grab, Be, taxi công nghệ',
      'Người có kế hoạch đi nước ngoài (đổi IDP)',
    ],
    features: [
      '352 giờ học theo chuẩn Bộ GTVT',
      'Luyện kỹ năng sang số thành thạo',
      'Thực hành trên xe đời mới nhất',
      'Ôn luyện 600 câu lý thuyết pháp luật',
    ],
    material:
      'Bằng lái xe B2 được làm từ chất liệu nhựa PET cao cấp, chịu được nhiệt độ lên đến 200°C, chống bong tróc và phai mực. Hình dáng tương tự thẻ ATM, dễ bảo quản trong ví.',
    validity:
      'Thời hạn bằng lái xe B2 là 10 năm kể từ ngày cấp. Hết hạn cần làm thủ tục cấp đổi tại Sở GTVT (không cần thi lại nếu đổi đúng hạn).',
  },
  {
    slug: 'hang-c',
    number: '03',
    title: 'Hạng C1',
    shortName: 'Hạng C1',
    licenseType: 'C',
    image: '/images/course-c1-truck.png',
    badge: null,
    subtitle: 'Xe tải hạng nặng — mở rộng cơ hội việc làm',
    description:
      'Bằng lái xe tải hạng nặng (trên 3,5 tấn), lái được cả xe 4-9 chỗ, mở rộng cơ hội việc làm chuyên nghiệp.',
    what:
      'Bằng lái xe C là hạng xe được nhiều người chọn học để mở rộng cơ hội việc làm trong lĩnh vực vận tải hàng hóa. Bằng C được phép lái xe số sàn (4 đến 9 chỗ), xe số tự động (4 đến 9 chỗ) và đặc biệt là xe tải có tải trọng từ 3,5 tấn trở lên. Bằng C cũng có thể đổi sang bằng lái xe quốc tế khi đi nước ngoài, là lựa chọn hàng đầu cho tài xế chuyên nghiệp.',
    minAge: 21,
    duration: '4–5 tháng',
    hours: '420 giờ',
    vehicles: [
      'Xe ô tô số sàn & tự động từ 4 đến 9 chỗ',
      'Xe tải trọng tải từ 3,5 tấn trở lên',
      'Đổi được bằng lái xe quốc tế (IDP)',
    ],
    bestFor: [
      'Tài xế xe tải, vận tải hàng hóa',
      'Người làm trong logistics, kho vận',
      'Người muốn nâng hạng từ B2 lên C',
    ],
    features: [
      'Đào tạo lái xe tải hạng nhẹ và nặng',
      'Kỹ năng xử lý xe tải chuyên biệt',
      'Sân luyện tập xe tải chuẩn Bộ GTVT',
      'Hỗ trợ hồ sơ thi sát hạch trọn gói',
    ],
    material:
      'Bằng lái xe C được làm từ chất liệu nhựa PET cao cấp, chịu được nhiệt độ lên đến 200°C, chống bong tróc và phai mực. Hình dáng tương tự thẻ ATM, dễ bảo quản trong ví.',
    validity:
      'Thời hạn bằng lái xe C là 5 năm kể từ ngày cấp. Hết hạn cần làm thủ tục cấp đổi và khám sức khỏe lại tại Sở GTVT.',
  },
]

export const DOCUMENTS = [
  'Đơn xin học theo mẫu (không cần xác nhận địa phương)',
  'Phiếu khám sức khoẻ theo mẫu (trung tâm hỗ trợ khám)',
  '12 tấm hình 3×4 (phông nền xanh dương)',
  '1 bản photo CMND / CCCD (không cần thị thực)',
  '1 bản photo bằng PET A1 (nếu có — áp dụng nâng hạng)',
]

export const THEORY_SCHEDULE = [
  { label: 'Học lý thuyết', value: 'Thứ 7 hàng tuần' },
  { label: 'Sáng', value: '7h30 – 11h30' },
  { label: 'Chiều', value: '13h30 – 17h30' },
]

export const PRACTICE_SCHEDULE = [
  { label: 'Ca 1', value: '7h30 – 9h30' },
  { label: 'Ca 2', value: '9h30 – 11h30' },
  { label: 'Ca 3', value: '13h30 – 15h30' },
  { label: 'Ca 4', value: '15h30 – 17h30' },
]

export const COMMITMENTS = [
  'Tư vấn miễn phí, không ràng buộc',
  'Học phí công khai, không phát sinh',
  'Bảo hành thi lại miễn phí nếu chưa đậu',
  'Tỷ lệ đậu sát hạch trên 92%',
  'Sân tập riêng tại Hiệp Phước, không di chuyển xa',
]

export const getCourse = (slug: string) => COURSES.find((c) => c.slug === slug)
export const getOtherCourses = (slug: string) => COURSES.filter((c) => c.slug !== slug)
