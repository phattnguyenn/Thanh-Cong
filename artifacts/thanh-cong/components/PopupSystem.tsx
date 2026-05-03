'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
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
    <div className="flex flex-col items-center gap-1 min-w-[40px] md:min-w-[52px]">
      <span className="font-heading font-semibold text-ink leading-none text-[34px] md:text-[48px]">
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

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY
    const docHeight = document.body.scrollHeight - window.innerHeight
    const progress = Math.min(100, (scrollY / docHeight) * 100)
    setScrollProgress(progress)
    // Mobile: always visible. Desktop: appear after scrolling.
    const isMobile = window.innerWidth < 768
    setStickyVisible(isMobile || scrollY > 400)
    setScrollToTopVisible(scrollY > 600)

    // Show main popup at 60% scroll
    if (!mainShown.current && progress >= 60) {
      const shown = sessionStorage.getItem('main-shown')
      if (!shown) {
        setMainOpen(true)
        mainShown.current = true
        sessionStorage.setItem('main-shown', '1')
      }
    }
  }, [])

  useEffect(() => {
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [handleScroll])

  // Toggle body padding so floating buttons & content don't sit under sticky bar (mobile only via CSS)
  useEffect(() => {
    if (stickyVisible) {
      document.body.classList.add('has-sticky-cta')
    } else {
      document.body.classList.remove('has-sticky-cta')
    }
    return () => document.body.classList.remove('has-sticky-cta')
  }, [stickyVisible])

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

  // iOS-style bottom sheet on mobile, centered modal on md+
  const modalBase =
    'fixed inset-0 z-[200] flex items-end md:items-center justify-center md:p-4 bg-black/60 backdrop-blur-sm'
  const cardBase =
    'relative bg-bg-primary rounded-t-3xl md:rounded-3xl border border-bg-tertiary shadow-2xl w-full max-w-md max-h-[88vh] md:max-h-none overflow-y-auto animate-in slide-in-from-bottom md:slide-in-from-bottom-0 duration-300'

  const circumference = 2 * Math.PI * 18
  const dashOffset = circumference - (scrollProgress / 100) * circumference

  return (
    <>
      {/* Main Popup */}
      {mainOpen && (
        <div className={modalBase} onClick={() => setMainOpen(false)}>
          <div className={`${cardBase} p-6 md:p-10 pb-[calc(24px+env(safe-area-inset-bottom))]`} onClick={(e) => e.stopPropagation()}>
            {/* Drag handle (mobile only) */}
            <div className="md:hidden w-10 h-1 rounded-full bg-text-dim/30 mx-auto mb-4" aria-hidden />
            <button
              onClick={() => setMainOpen(false)}
              className="absolute top-3 right-3 inline-flex items-center justify-center w-11 h-11 text-text-dim hover:text-ink transition-colors"
              aria-label="Đóng"
            >
              <X size={20} />
            </button>
            <h3 className="font-heading font-semibold text-ink text-[22px] md:text-[28px] mb-5 md:mb-6 leading-tight pr-8">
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
            <div className="flex items-center gap-2 md:gap-4 mb-7 md:mb-8">
              <CountdownBlock value={countdown.days} label="Ngày" />
              <span className="text-ink font-heading text-xl md:text-2xl mb-4">:</span>
              <CountdownBlock value={countdown.hours} label="Giờ" />
              <span className="text-ink font-heading text-xl md:text-2xl mb-4">:</span>
              <CountdownBlock value={countdown.minutes} label="Phút" />
              <span className="text-ink font-heading text-xl md:text-2xl mb-4">:</span>
              <CountdownBlock value={countdown.seconds} label="Giây" />
            </div>

            {/* CTA */}
            <div className="flex flex-col gap-3">
              <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" fullWidth>
                Nhắn Zalo Giữ Chỗ Ngay
              </PillButton>
              <a
                href="tel:0867741919"
                className="font-mono text-[12px] uppercase tracking-widest text-text-dim hover:text-ink transition-colors text-center py-2"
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
          <div className={`${cardBase} overflow-hidden pb-[calc(0px+env(safe-area-inset-bottom))]`} onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setExitOpen(false)}
              className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
              aria-label="Đóng"
            >
              <X size={18} />
            </button>

            {/* Drag handle (mobile only) */}
            <div className="md:hidden absolute top-2 left-1/2 -translate-x-1/2 z-20 w-10 h-1 rounded-full bg-white/40" aria-hidden />

            {/* Image — focal */}
            <div className="relative h-44 md:h-56 w-full overflow-hidden">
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
                Đăng ký hôm nay để được xếp lịch học sớm nhất và nhận tư vấn lộ trình học phù hợp.
              </p>
              <div className="flex flex-col gap-2">
                <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" fullWidth>
                  Giữ Chỗ Cho Tôi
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
          className="fixed bottom-0 left-0 right-0 z-[100] bg-bg-primary/95 backdrop-blur-xl border-t border-accent shadow-[0_-4px_20px_rgba(0,0,0,0.06)] safe-pb"
          style={{ paddingTop: '10px', paddingLeft: 'clamp(12px, 5vw, 80px)', paddingRight: 'clamp(12px, 5vw, 80px)' }}
        >
          {/* Mobile layout: dual-CTA Zalo + Gọi */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="https://zalo.me/0867741919"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-accent text-white rounded-full h-11 font-mono text-[12px] uppercase tracking-widest active:bg-accent-hover transition-colors"
            >
              <MessageCircle size={15} />
              Nhắn Zalo
            </a>
            <a
              href="tel:0867741919"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-ink text-white rounded-full h-11 font-mono text-[12px] uppercase tracking-widest active:opacity-90 transition-opacity"
            >
              <Phone size={15} />
              Gọi Ngay
            </a>
          </div>

          {/* Desktop / tablet layout */}
          <div className="hidden md:flex items-center justify-between gap-4 pb-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse flex-shrink-0" />
              <p className="font-mono text-[12px] uppercase tracking-widest text-ink">
                Liên hệ ngay để được xếp lịch học sớm nhất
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

      {/* Floating Buttons — hidden on mobile when sticky CTA is visible (Zalo+Gọi already in bar) */}
      <div
        className={`fixed z-[150] flex flex-col gap-3 items-center ${stickyVisible ? 'hidden md:flex' : 'flex'}`}
        style={{ right: '16px', bottom: stickyVisible ? '88px' : 'max(20px, env(safe-area-inset-bottom))' }}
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
