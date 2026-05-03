import { ArrowRight } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'

const schedules = [
  { date: '12/05', course: 'B Tự Động', status: 'filling', statusLabel: 'Sắp đầy' },
  { date: '28/05', course: 'B Cơ Khí', status: 'available', statusLabel: 'Còn chỗ' },
  { date: '09/06', course: 'C1', status: 'available', statusLabel: 'Còn chỗ' },
  { date: '14/07', course: 'B Tự Động', status: 'available', statusLabel: 'Còn chỗ' },
  { date: '05/08', course: 'B Cơ Khí', status: 'filling', statusLabel: 'Sắp đầy' },
  { date: '19/09', course: 'C1', status: 'available', statusLabel: 'Còn chỗ' },
  { date: '11/10', course: 'B Tự Động', status: 'available', statusLabel: 'Còn chỗ' },
  { date: '02/11', course: 'B Cơ Khí', status: 'available', statusLabel: 'Còn chỗ' },
  { date: '17/12', course: 'C1', status: 'available', statusLabel: 'Còn chỗ' },
]

export default function Schedule() {
  return (
    <section id="lich-khai-giang" className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Lịch Khai Giảng
          </span>
        </div>

        <RevealText className="mb-16 max-w-2xl">
          <h2
            className="font-heading font-semibold text-ink"
            style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', lineHeight: 1.0, letterSpacing: '-0.015em' }}
          >
            Luôn Có Lớp Học Phù Hợp Với Thời Gian Của Bạn
          </h2>
        </RevealText>

        {/* Table */}
        <div className="rounded-2xl border border-bg-tertiary overflow-hidden bg-bg-primary">
          {/* Header */}
          <div className="grid grid-cols-4 gap-4 px-8 py-4 border-b border-bg-tertiary">
            {['Ngày', 'Khóa Học', 'Trạng Thái', ''].map((h) => (
              <span key={h} className="font-mono text-[11px] uppercase tracking-widest text-text-dim">
                {h}
              </span>
            ))}
          </div>

          {schedules.map((row, i) => (
            <div
              key={i}
              className="group grid grid-cols-4 gap-4 items-center px-8 py-6 border-b border-bg-tertiary last:border-b-0 hover:bg-bg-secondary transition-colors duration-200 relative"
            >
              {/* Active dot */}
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-accent rounded-r opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

              <span className="font-mono text-ink text-[15px] tracking-wider">{row.date}</span>
              <span className="font-heading font-semibold text-ink text-[16px]">{row.course}</span>
              <span
                className="font-mono text-[12px] uppercase tracking-widest"
                style={{ color: row.status === 'filling' ? '#B45309' : '#15803D' }}
              >
                {row.statusLabel} {row.status === 'available' ? '✓' : '⚠'}
              </span>
              <div>
                <PillButton variant="outline" icon={ArrowRight} href="#lien-he" mini>
                  Đăng Ký
                </PillButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
