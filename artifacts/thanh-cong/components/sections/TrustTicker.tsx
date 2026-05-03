import Marquee from '@/components/Marquee'

const items = [
  '16 năm hoạt động',
  'Top 3 TP.HCM',
  'Sân sát hạch tại chỗ',
  '10+ cabin mô phỏng đời mới',
  'Sân tập chuẩn mẫu sân sát hạch',
  'Cấp phép Sở GTVT TP.HCM',
  'Thành Công — Vững Tin Tay Lái',
]

export default function TrustTicker() {
  return (
    <div className="bg-white py-3 md:py-4 overflow-hidden border-y border-bg-tertiary">
      <Marquee
        items={items}
        speed="medium"
        itemClassName="font-heading font-medium text-ink text-[13px] sm:text-sm md:text-base tracking-wide"
        separatorClassName="text-ink/30"
        separator="·"
      />
    </div>
  )
}
