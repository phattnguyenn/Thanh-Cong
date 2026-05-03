import Link from 'next/link'
import { Facebook, MessageCircle, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-bg-primary" style={{ paddingTop: 'clamp(80px, 12vw, 120px)', paddingBottom: '48px' }}>
      <div className="container-wide">
        {/* Giant Title */}
        <div className="mb-16 pb-16 border-b border-bg-tertiary">
          <div className="flex flex-wrap items-end gap-3">
            <h2
              className="font-heading font-semibold text-white leading-none tracking-tight"
              style={{ fontSize: 'clamp(40px, 7vw, 96px)' }}
            >
              TRUNG TÂM THÀNH CÔNG
            </h2>
            <span
              className="text-accent font-heading font-semibold leading-none"
              style={{ fontSize: 'clamp(32px, 5vw, 64px)', marginBottom: '0.05em' }}
            >
              ↗
            </span>
          </div>
        </div>

        {/* 4-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <p className="text-text-muted text-[15px] leading-relaxed mb-4">
              Trung Tâm Giáo Dục Nghề Nghiệp Lái Xe Thành Công
            </p>
            <p className="font-mono text-[11px] text-text-dim uppercase tracking-widest leading-relaxed">
              Quyết định thành lập số 773 — UBND TP.HCM — 27/02/2009
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-dim mb-6">
              Điều Hướng
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                ['Trang chủ', '/'],
                ['Khóa học', '/#khoa-hoc'],
                ['Quy trình', '/#quy-trinh'],
                ['Tin tức', '/tin-tuc'],
                ['Liên hệ', '/#lien-he'],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="text-text-muted hover:text-white transition-colors text-[14px]"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-dim mb-6">
              Khóa Học
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                ['Hạng B Tự Động', '/khoa-hoc/hang-b1'],
                ['Hạng B Cơ Khí', '/khoa-hoc/hang-b2'],
                ['Hạng C1', '/khoa-hoc/hang-c'],
                ['Lịch khai giảng', '/#lich-khai-giang'],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="text-text-muted hover:text-white transition-colors text-[14px]"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-dim mb-6">
              Liên Hệ
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href="tel:0867741919"
                className="font-heading font-semibold text-white text-xl hover:text-accent transition-colors"
              >
                0867 741 919
              </a>
              <a
                href="https://maps.google.com/?q=1184+Nguyen+Van+Tao+Long+Thoi+Nha+Be+TPHCM"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted text-[14px] leading-relaxed hover:text-white transition-colors"
              >
                1184 Nguyễn Văn Tạo, Long Thới, Nhà Bè, TP.HCM
              </a>
              <div className="flex items-center gap-3 mt-1">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-bg-tertiary flex items-center justify-center text-text-dim hover:border-accent hover:text-accent transition-all duration-300"
                >
                  <Facebook size={15} />
                </a>
                <a
                  href="https://zalo.me/0867741919"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-bg-tertiary flex items-center justify-center text-text-dim hover:border-accent hover:text-accent transition-all duration-300"
                >
                  <MessageCircle size={15} />
                </a>
                <a
                  href="tel:0867741919"
                  className="w-9 h-9 rounded-full border border-bg-tertiary flex items-center justify-center text-text-dim hover:border-accent hover:text-accent transition-all duration-300"
                >
                  <Phone size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-bg-tertiary pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim">
            © 2026 Trung Tâm Thành Công
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim text-center">
            Được Cấp Phép Bộ GTVT · Đã Thông Báo Bộ Công Thương
          </p>
        </div>
      </div>
    </footer>
  )
}
