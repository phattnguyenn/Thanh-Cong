import { ArrowRight, Phone, MapPin, MessageCircle, Clock } from 'lucide-react'
import RevealText from '@/components/RevealText'
import PillButton from '@/components/PillButton'

const ZALO_URL = 'https://zalo.me/0867741919'

export default function ContactSection() {
  return (
    <section id="lien-he" className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-stretch">
          {/* Left */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
                Đăng Ký Tư Vấn
              </span>
            </div>

            <RevealText className="mb-8">
              <h2
                className="font-heading font-semibold text-ink"
                style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', lineHeight: 1.12, letterSpacing: '-0.015em' }}
              >
                Một Quyết Định Thay Đổi Sự Tự Do Di Chuyển
              </h2>
            </RevealText>

            <div className="flex flex-col gap-4 mb-10">
              {[
                'Tư vấn hoàn toàn miễn phí, không ràng buộc',
                'Hỗ trợ học phí trả góp linh hoạt',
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
                  <a href="tel:0867741919" className="font-heading font-semibold text-ink text-xl hover:text-accent transition-colors">
                    0867 741 919
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-text-dim mb-1">
                    Địa Chỉ
                  </p>
                  <p className="text-text-muted text-[15px] leading-relaxed">
                    1184 Nguyễn Văn Tạo, Ấp 31, Hiệp Phước, TP. Hồ Chí Minh
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Zalo CTA card */}
          <div>
            <div className="h-full rounded-2xl bg-dark-bg p-10 md:p-12 flex flex-col justify-between gap-10 relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent/15 blur-3xl pointer-events-none" />

              <div className="relative">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <p className="font-mono text-[11px] uppercase tracking-widest text-white/70">
                    Liên Hệ Trực Tiếp
                  </p>
                </div>

                <h3
                  className="font-heading font-semibold text-white mb-5"
                  style={{ fontSize: 'clamp(28px, 3vw, 44px)', lineHeight: 1.1, letterSpacing: '-0.01em' }}
                >
                  Chat ngay với tư vấn viên qua Zalo
                </h3>

                <p className="text-white/70 text-[16px] leading-relaxed mb-8 max-w-md">
                  Không cần điền form — bấm nút bên dưới để mở ngay khung chat Zalo với hotline trung tâm. Tư vấn miễn phí, phản hồi trong vài phút.
                </p>

                <div className="flex flex-col gap-4">
                  {[
                    { icon: MessageCircle, text: 'Tư vấn 1-1, không ràng buộc' },
                    { icon: Clock, text: 'Phản hồi trong giờ hành chính' },
                    { icon: Phone, text: 'Có thể gọi điện trực tiếp nếu cần' },
                  ].map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.text} className="flex items-center gap-3 text-white/80 text-[14px]">
                        <Icon size={16} className="text-accent flex-shrink-0" />
                        <span>{item.text}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="relative flex flex-col gap-4">
                <PillButton variant="primary" icon={ArrowRight} href={ZALO_URL} fullWidth>
                  Mở Chat Zalo Ngay
                </PillButton>
                <a
                  href="tel:0867741919"
                  className="font-mono text-[12px] uppercase tracking-widest text-white/60 hover:text-white transition-colors text-center py-1"
                >
                  Hoặc gọi hotline 0867 741 919
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
