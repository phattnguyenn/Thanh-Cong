import Marquee from '@/components/Marquee'

const items = [
  'Thành lập 2009 — 15+ năm hoạt động',
  'Được cấp phép Sở GTVT TP.HCM',
  'Hơn 10.000 học viên đã tốt nghiệp',
  'Sân tập rộng tại Hiệp Phước, TP. Hồ Chí Minh',
  'Tỷ lệ đậu sát hạch trên 92%',
]

export default function TrustTicker() {
  return (
    <div className="bg-bg-primary py-4 md:py-6 border-y border-bg-tertiary overflow-hidden">
      <Marquee
        items={items}
        speed="slow"
        itemClassName="font-heading font-semibold text-ink text-base sm:text-xl md:text-3xl"
      />
    </div>
  )
}
