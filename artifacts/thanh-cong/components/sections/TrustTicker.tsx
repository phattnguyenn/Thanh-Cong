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
    <div className="bg-accent py-3 md:py-4 overflow-hidden">
      <Marquee
        items={items}
        speed="medium"
        itemClassName="font-heading font-semibold text-white text-[14px] sm:text-base md:text-lg tracking-wide"
        separatorClassName="text-white/50"
      />
    </div>
  )
}
