import { ArrowRight, Phone, MapPin, MessageCircle, Clock } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'

const ZALO_URL = 'https://zalo.me/0867741919'
const HOTLINE = '0867741919'
const HOTLINE_DISPLAY = '0867 741 919'
const MAP_URL = 'https://maps.app.goo.gl/sok6NzUsynGHz93J6'

export default function ContactSection() {
  return (
    <section id="lien-he" className="section-padding-tight bg-bg-secondary">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
                Đăng Ký Tư Vấn
              </span>
            </div>

            <RevealText className="mb-6 md:mb-8">
              <h2
                className="font-heading font-semibold text-ink"
                style={{ fontSize: 'clamp(28px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
              >
                Một Quyết Định Thay Đổi Sự Tự Do Di Chuyển
              </h2>
            </RevealText>

            <div className="flex flex-col gap-4 mb-10">
              {[
                'Tư vấn hoàn toàn miễn phí, không ràng buộc',
                'Học phí công khai, không phát sinh chi phí ẩn',
                'Bảo hành thi lại miễn phí nếu chưa đậu',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" />
                  <span className="text-text-muted text-[16px] leading-relaxed">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 pt-8 border-t border-bg-tertiary">
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-1">
                    Hotline
                  </p>
                  <a
                    href={`tel:${HOTLINE}`}
                    className="font-heading font-semibold text-ink text-xl hover:text-accent transition-colors"
                  >
                    {HOTLINE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-accent flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-1">
                      Trụ Sở Chính
                    </p>
                    <a
                      href={MAP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-muted text-[15px] leading-relaxed hover:text-ink transition-colors block"
                    >
                      1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. Hồ Chí Minh
                    </a>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-1">
                      Chi Nhánh Tuyển Sinh
                    </p>
                    <a
                      href="https://maps.google.com/maps?q=160+Nguyen+Van+Cu,+Cau+Ong+Lanh,+HCMC"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-muted text-[15px] leading-relaxed hover:text-ink transition-colors block"
                    >
                      160 Nguyễn Văn Cừ, Phường Cầu Ông Lãnh, TP. Hồ Chí Minh
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-accent flex-shrink-0" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-1">
                    Giờ Làm Việc
                  </p>
                  <p className="text-text-muted text-[15px]">7:00 — 21:00 (Cả tuần)</p>
                </div>
              </div>
            </div>

            {/* Map embed */}
            <div className="mt-8 w-full h-[180px] md:h-[220px] rounded-xl overflow-hidden border border-bg-tertiary">
              <iframe
                src="https://maps.google.com/maps?q=1184+Nguyen+Van+Tao,+Hiep+Phuoc,+HCMC&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bản đồ Trung Tâm Lái Xe Thành Công"
              />
            </div>
          </div>

          {/* Right — CTA card */}
          <div>
            <div className="bg-dark-bg rounded-2xl p-7 md:p-14 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-5 md:mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="font-mono text-[11px] uppercase tracking-widest text-white/70">
                    Liên Hệ Trong 1 Phút
                  </span>
                </div>
                <h3
                  className="font-heading font-semibold text-white mb-5 md:mb-6 leading-tight"
                  style={{ fontSize: 'clamp(24px, 3.2vw, 44px)' }}
                >
                  Bấm Một Nút — Được Tư Vấn Ngay
                </h3>
                <p className="text-white/70 text-[14px] md:text-[16px] leading-relaxed mb-8 md:mb-10">
                  Chọn cách bạn muốn liên hệ. Tư vấn viên sẽ phản hồi trong vòng 15 phút (giờ hành chính).
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {/* Hotline number — big */}
                <a
                  href={`tel:${HOTLINE}`}
                  className="block group"
                >
                  <p className="font-mono text-[11px] uppercase tracking-widest text-white/50 mb-2">
                    Hotline 24/7
                  </p>
                  <p className="font-heading font-bold text-white whitespace-nowrap leading-none group-hover:text-accent transition-colors" style={{ fontSize: 'clamp(28px, 4.5vw, 56px)' }}>
                    {HOTLINE_DISPLAY}
                  </p>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 md:mt-4">
                  <a
                    href={ZALO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white rounded-full px-6 py-4 font-mono text-[12px] uppercase tracking-widest transition-colors"
                  >
                    <MessageCircle size={16} />
                    Chat Zalo
                    <ArrowRight size={14} />
                  </a>
                  <a
                    href={`tel:${HOTLINE}`}
                    className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white rounded-full px-6 py-4 font-mono text-[12px] uppercase tracking-widest transition-colors border border-white/15"
                  >
                    <Phone size={16} />
                    Gọi Ngay
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
