'use client'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { X, Phone, MessageCircle, ArrowUp, ArrowRight } from 'lucide-react'
import PillButton from './PillButton'

function useCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(14 * 86400)

  useEffect(() => {
    let target: number
    const stored = sessionStorage.getItem('countdown-target')
    if (stored) {
      target = Number(stored)
    } else {
      target = Date.now() + 14 * 86400 * 1000
      sessionStorage.setItem('countdown-target', String(target))
    }
    const update = () => {
      const s = Math.max(0, Math.floor((target - Date.now()) / 1000))
      setSecondsLeft((prev) => (prev === s ? prev : s))
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return {
    days: Math.floor(secondsLeft / 86400),
    hours: Math.floor((secondsLeft % 86400) / 3600),
    minutes: Math.floor((secondsLeft % 3600) / 60),
    seconds: secondsLeft % 60,
  }
}

function CountdownBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 min-w-[52px]">
      <span className="font-heading font-semibold text-ink leading-none" style={{ fontSize: '48px' }}>
        {String(value).padStart(2, '0')}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-widest text-text-dim">{label}</span>
    </div>
  )
}

// Ripple Phone Button
function RipplePhone() {
  return (
    <a
      href="tel:0867741919"
      className="relative w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white shadow-lg"
      aria-label="Gọi điện"
    >
      <Phone size={20} />
      <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-30" />
    </a>
  )
}

export default function PopupSystem() {
  const [mainOpen, setMainOpen] = useState(false)
  const [exitOpen, setExitOpen] = useState(false)
  const [stickyVisible, setStickyVisible] = useState(false)
  const [scrollToTopVisible, setScrollToTopVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const mainShown = useRef(false)
  const exitShown = useRef(false)

  const countdown = useCountdown()

  useEffect(() => {
    let ticking = false
    let docHeight = document.documentElement.scrollHeight - window.innerHeight

    const recalcDocHeight = () => {
      docHeight = document.documentElement.scrollHeight - window.innerHeight
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const scrollY = window.scrollY
        const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0

        setScrollProgress((prev) => (Math.abs(prev - progress) < 0.5 ? prev : progress))
        setStickyVisible((prev) => {
          const next = scrollY > 400
          return prev === next ? prev : next
        })
        setScrollToTopVisible((prev) => {
          const next = scrollY > 600
          return prev === next ? prev : next
        })

        if (!mainShown.current && progress >= 60) {
          const shown = sessionStorage.getItem('main-shown')
          if (!shown) {
            setMainOpen(true)
            mainShown.current = true
            sessionStorage.setItem('main-shown', '1')
          }
        }
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', recalcDocHeight, { passive: true })
    // Recalc once after mount in case layout settles late.
    const t = setTimeout(recalcDocHeight, 500)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', recalcDocHeight)
      clearTimeout(t)
    }
  }, [])

  // Show main popup after 25s if not shown
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!mainShown.current) {
        const shown = sessionStorage.getItem('main-shown')
        if (!shown) {
          setMainOpen(true)
          mainShown.current = true
          sessionStorage.setItem('main-shown', '1')
        }
      }
    }, 25000)
    return () => clearTimeout(timer)
  }, [])

  // Exit intent
  useEffect(() => {
    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !exitShown.current) {
        exitShown.current = true
        setExitOpen(true)
      }
    }
    document.addEventListener('mouseleave', onMouseLeave)
    return () => document.removeEventListener('mouseleave', onMouseLeave)
  }, [])

  const modalBase =
    'fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm'
  const cardBase =
    'relative bg-bg-primary rounded-3xl border border-bg-tertiary shadow-2xl w-full max-w-md'

  const circumference = 2 * Math.PI * 18
  const dashOffset = circumference - (scrollProgress / 100) * circumference

  return (
    <>
      {/* Main Popup */}
      {mainOpen && (
        <div className={modalBase} onClick={() => setMainOpen(false)}>
          <div className={`${cardBase} p-10`} onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setMainOpen(false)}
              className="absolute top-4 right-4 text-text-dim hover:text-ink transition-colors"
            >
              <X size={20} />
            </button>
            <h3 className="font-heading font-semibold text-ink text-[28px] mb-6 leading-tight">
              Đăng Ký Sớm — Giữ Chỗ Lớp Gần Nhất
            </h3>

            {/* Progress bar */}
            <div className="mb-2">
              <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all"
                  style={{ width: '88%' }}
                />
              </div>
            </div>
            <p className="font-mono text-[12px] text-text-dim mb-8">
              22/25 học viên — Còn đúng 3 chỗ trống
            </p>

            {/* Countdown */}
            <div className="flex items-center gap-4 mb-8">
              <CountdownBlock value={countdown.days} label="Ngày" />
              <span className="text-ink font-heading text-2xl mb-4">:</span>
              <CountdownBlock value={countdown.hours} label="Giờ" />
              <span className="text-ink font-heading text-2xl mb-4">:</span>
              <CountdownBlock value={countdown.minutes} label="Phút" />
              <span className="text-ink font-heading text-2xl mb-4">:</span>
              <CountdownBlock value={countdown.seconds} label="Giây" />
            </div>

            {/* CTA — chat ngay qua Zalo */}
            <div className="flex flex-col gap-3">
              <p className="text-text-muted text-[14px] leading-relaxed">
                Bấm nút bên dưới để chat trực tiếp với tư vấn viên qua Zalo và giữ chỗ ngay trong vài phút.
              </p>
              <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" fullWidth>
                Chat Zalo Giữ Chỗ Ngay
              </PillButton>
              <a
                href="tel:0867741919"
                className="font-mono text-[12px] uppercase tracking-widest text-text-dim hover:text-accent transition-colors text-center py-1"
              >
                Hoặc gọi 0867 741 919
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Exit Intent Popup */}
      {exitOpen && (
        <div className={modalBase} onClick={() => setExitOpen(false)}>
          <div className={`${cardBase} overflow-hidden`} onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setExitOpen(false)}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
              aria-label="Đóng"
            >
              <X size={16} />
            </button>

            {/* Image — focal */}
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src="/images/hero-fleet.png"
                alt="Đội xe Thành Công"
                fill
                className="object-cover"
                sizes="448px"
                priority={false}
              />
              {/* Subtle bottom fade for legibility, not full white-out */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-bg-primary to-transparent" />

              {/* Eyebrow on image */}
              <div className="absolute top-5 left-6 inline-flex items-center gap-2 bg-accent text-white px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-widest">
                  Số Chỗ Có Hạn
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="px-8 pt-6 pb-8">
              <h3 className="font-heading font-semibold text-ink text-[26px] mb-3 leading-tight">
                Khoan Đã — Liên Hệ Ngay Để Giữ Chỗ
              </h3>
              <p className="text-text-dim text-[14px] leading-relaxed mb-6">
                Đăng ký hôm nay để được xếp lịch học sớm nhất và nhận ưu đãi học phí trả góp 0% lãi suất.
              </p>
              <div className="flex flex-col gap-2">
                <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" fullWidth>
                  Chat Zalo Giữ Chỗ
                </PillButton>
                <button
                  onClick={() => setExitOpen(false)}
                  className="font-mono text-[11px] uppercase tracking-widest text-text-dim hover:text-ink transition-colors text-center py-2"
                >
                  Để Sau Tính
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Bar */}
      {stickyVisible && (
        <div
          className="fixed bottom-0 left-0 right-0 z-[100] bg-bg-primary border-t border-accent shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
          style={{ padding: '12px clamp(24px, 5vw, 80px)' }}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse flex-shrink-0" />
              <p className="font-mono text-[12px] uppercase tracking-widest text-ink hidden sm:block">
                Liên hệ ngay để được xếp lịch học sớm nhất
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink sm:hidden">
                Đăng ký giữ chỗ ngay
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-3 font-mono text-[13px] text-text-dim">
                <span>{String(countdown.days).padStart(2,'0')}d</span>
                <span className="text-ink">:</span>
                <span>{String(countdown.hours).padStart(2,'0')}h</span>
                <span className="text-ink">:</span>
                <span>{String(countdown.minutes).padStart(2,'0')}m</span>
              </div>
              <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" mini>
                Đăng Ký
              </PillButton>
            </div>
          </div>
        </div>
      )}

      {/* Floating Buttons */}
      <div
        className="fixed z-[150] flex flex-col gap-3 items-center"
        style={{ right: '20px', bottom: stickyVisible ? '80px' : '24px' }}
      >
        <RipplePhone />

        <a
          href="https://m.me/trungtamthanhhcong"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-transform hover:scale-110"
          style={{ backgroundColor: '#0099FF' }}
          aria-label="Messenger"
        >
          <MessageCircle size={20} />
        </a>

        <a
          href="https://zalo.me/0867741919"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg font-mono font-bold text-[13px] transition-transform hover:scale-110"
          style={{ backgroundColor: '#0068FF' }}
          aria-label="Zalo"
        >
          Zalo
        </a>

        {/* Scroll to top with circular progress */}
        {scrollToTopVisible && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="relative w-12 h-12 rounded-full bg-bg-primary border border-bg-tertiary flex items-center justify-center text-ink hover:border-accent transition-all duration-300 shadow-md"
            aria-label="Scroll to top"
          >
            <svg
              className="absolute inset-0 -rotate-90"
              width="48"
              height="48"
              viewBox="0 0 48 48"
            >
              <circle
                cx="24"
                cy="24"
                r="18"
                fill="none"
                stroke="#E7E5E4"
                strokeWidth="2"
              />
              <circle
                cx="24"
                cy="24"
                r="18"
                fill="none"
                stroke="#DA251D"
                strokeWidth="2"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <ArrowUp size={16} className="relative z-10" />
          </button>
        )}
      </div>
    </>
  )
}
