import Link from 'next/link'
import { Facebook, MessageCircle, Phone, ChevronDown } from 'lucide-react'

const navLinks: [string, string][] = [
  ['Trang chủ', '/'],
  ['Khóa học', '/#khoa-hoc'],
  ['Quy trình', '/#quy-trinh'],
  ['Tin tức', '/tin-tuc'],
  ['Liên hệ', '/#lien-he'],
]
const courseLinks: [string, string][] = [
  ['Hạng B Tự Động', '/khoa-hoc/hang-b1'],
  ['Hạng B Cơ Khí', '/khoa-hoc/hang-b2'],
  ['Hạng C1', '/khoa-hoc/hang-c'],
  ['Lịch khai giảng', '/#lich-khai-giang'],
]

function MobileAccordion({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-dark-border md:hidden">
      <summary className="flex items-center justify-between py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/70">
          {title}
        </span>
        <ChevronDown
          size={16}
          className="text-white/50 transition-transform duration-300 group-open:rotate-180"
        />
      </summary>
      <div className="pb-4 pt-1">{children}</div>
    </details>
  )
}

export default function Footer() {
  return (
    <footer
      className="bg-dark-bg"
      style={{
        paddingTop: 'clamp(40px, 10vw, 120px)',
        paddingBottom: 'calc(32px + env(safe-area-inset-bottom))',
      }}
    >
      <div className="container-wide">
        {/* Giant Title */}
        <div className="mb-8 md:mb-16 pb-8 md:pb-16 border-b border-dark-border">
          <div className="flex flex-wrap items-end gap-3">
            <h2
              className="font-heading font-semibold text-white leading-none tracking-tight text-[32px] md:text-[clamp(40px,7vw,96px)]"
            >
              TRUNG TÂM THÀNH CÔNG
            </h2>
            <span
              className="text-white font-heading font-semibold leading-none text-[24px] md:text-[clamp(32px,5vw,64px)]"
              style={{ marginBottom: '0.05em' }}
            >
              ↗
            </span>
          </div>
          <p className="mt-3 md:mt-4 italic font-mono text-accent text-[14px] tracking-wide">
            Thành Công — Vững Tin Tay Lái
          </p>
        </div>

        {/* MOBILE: accordion */}
        <div className="md:hidden mb-8">
          <p className="text-white/80 text-[14px] leading-relaxed mb-3">
            Trung Tâm Giáo Dục Nghề Nghiệp Lái Xe Thành Công
          </p>
          <p className="font-mono text-[10px] text-white/50 uppercase tracking-widest leading-relaxed mb-4">
            QĐ thành lập số 773 — UBND TP.HCM — 27/02/2009
          </p>

          <MobileAccordion title="Điều Hướng">
            <nav className="flex flex-col gap-3">
              {navLinks.map(([label, href]) => (
                <Link key={label} href={href} className="text-white/85 text-[14px] py-1">
                  {label}
                </Link>
              ))}
            </nav>
          </MobileAccordion>

          <MobileAccordion title="Khóa Học">
            <nav className="flex flex-col gap-3">
              {courseLinks.map(([label, href]) => (
                <Link key={label} href={href} className="text-white/85 text-[14px] py-1">
                  {label}
                </Link>
              ))}
            </nav>
          </MobileAccordion>

          <div className="border-b border-dark-border py-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/70 mb-3">
              Liên Hệ
            </p>
            <a
              href="tel:0867741919"
              className="press inline-block font-heading font-semibold text-white text-[20px] mb-2"
            >
              0867 741 919
            </a>
            <div className="space-y-2 mb-4">
              <div>
                <span className="text-white/40 text-[11px] font-mono block uppercase">Trụ sở chính:</span>
                <a
                  href="https://maps.app.goo.gl/sok6NzUsynGHz93J6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/80 text-[13px] leading-relaxed hover:text-white transition-colors"
                >
                  1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. Hồ Chí Minh
                </a>
              </div>
              <div>
                <span className="text-white/40 text-[11px] font-mono block uppercase">Chi nhánh:</span>
                <a
                  href="https://maps.google.com/maps?q=160+Nguyen+Van+Cu,+Cau+Ong+Lanh,+HCMC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/80 text-[13px] leading-relaxed hover:text-white transition-colors"
                >
                  160 Nguyễn Văn Cừ, Phường Cầu Ông Lãnh, TP. Hồ Chí Minh
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="press w-11 h-11 rounded-full border border-dark-border flex items-center justify-center text-white/70"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://zalo.me/0867741919"
                target="_blank"
                rel="noopener noreferrer"
                className="press w-11 h-11 rounded-full border border-dark-border flex items-center justify-center text-white/70"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="tel:0867741919"
                className="press w-11 h-11 rounded-full border border-dark-border flex items-center justify-center text-white/70"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* DESKTOP: 4-col grid */}
        <div className="hidden md:grid sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
          <div>
            <p className="text-white/80 text-[15px] leading-relaxed mb-4">
              Trung Tâm Giáo Dục Nghề Nghiệp Lái Xe Thành Công
            </p>
            <p className="font-mono text-[11px] text-white/50 uppercase tracking-widest leading-relaxed">
              Quyết định thành lập số 773 — UBND TP.HCM — 27/02/2009
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/50 mb-6">
              Điều Hướng
            </h4>
            <nav className="flex flex-col gap-3">
              {navLinks.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="text-white/80 hover:text-white transition-colors text-[14px]"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/50 mb-6">
              Khóa Học
            </h4>
            <nav className="flex flex-col gap-3">
              {courseLinks.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="text-white/80 hover:text-white transition-colors text-[14px]"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/50 mb-6">
              Liên Hệ
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href="tel:0867741919"
                className="font-heading font-semibold text-white text-xl hover:text-white transition-colors"
              >
                0867 741 919
              </a>
              <div className="space-y-1.5">
                <div>
                  <span className="text-white/40 text-[11px] font-mono block uppercase">Trụ sở chính:</span>
                  <a
                    href="https://maps.app.goo.gl/sok6NzUsynGHz93J6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 text-[14px] leading-relaxed hover:text-white transition-colors block"
                  >
                    1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. Hồ Chí Minh
                  </a>
                </div>
                <div>
                  <span className="text-white/40 text-[11px] font-mono block uppercase">Chi nhánh:</span>
                  <a
                    href="https://maps.google.com/maps?q=160+Nguyen+Van+Cu,+Cau+Ong+Lanh,+HCMC"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 text-[14px] leading-relaxed hover:text-white transition-colors block"
                  >
                    160 Nguyễn Văn Cừ, Phường Cầu Ông Lãnh, TP. Hồ Chí Minh
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-1">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-dark-border flex items-center justify-center text-white/60 hover:border-accent hover:text-white transition-all duration-300"
                >
                  <Facebook size={15} />
                </a>
                <a
                  href="https://zalo.me/0867741919"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-dark-border flex items-center justify-center text-white/60 hover:border-accent hover:text-white transition-all duration-300"
                >
                  <MessageCircle size={15} />
                </a>
                <a
                  href="tel:0867741919"
                  className="w-9 h-9 rounded-full border border-dark-border flex items-center justify-center text-white/60 hover:border-accent hover:text-white transition-all duration-300"
                >
                  <Phone size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-dark-border pt-6 md:pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-4">
          <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-white/50">
            © 2026 Trung Tâm Thành Công
          </p>
          <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-white/50 md:text-center">
            Được Cấp Phép Bộ GTVT · Đã Thông Báo Bộ Công Thương
          </p>
        </div>
      </div>
    </footer>
  )
}
