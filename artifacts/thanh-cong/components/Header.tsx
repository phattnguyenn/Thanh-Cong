'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowRight } from 'lucide-react'
import PillButton from './PillButton'

const navLinks = [
  { href: '/', label: 'Trang Chủ' },
  { href: '/#khoa-hoc', label: 'Khóa Học' },
  { href: '/#quy-trinh', label: 'Quy Trình' },
  { href: '/#lich-khai-giang', label: 'Lịch Khai Giảng' },
  { href: '/tin-tuc', label: 'Tin Tức' },
  { href: '/#lien-he', label: 'Liên Hệ' },
]

export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Only the homepage has a dark hero behind the transparent header.
  // All other pages have light backgrounds → header should always be in "light" (scrolled) style.
  const hasDarkHero = pathname === '/'
  const onLight = !hasDarkHero || scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        onLight
          ? 'backdrop-blur-2xl saturate-150 bg-bg-primary/80 border-b border-bg-tertiary/60'
          : 'lg:bg-transparent bg-dark-bg/70 backdrop-blur-2xl saturate-150 lg:backdrop-blur-0 lg:saturate-100 border-b border-white/[0.06] lg:border-b-0'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="container-wide flex items-center justify-between h-[52px] md:h-20">
        {/* Logo */}
        <Link href="/" className="inline-flex items-center group" aria-label="Trang chủ">
          <Image
            src="/images/logo-thanh-cong-real.png"
            alt="Trung Tâm Đào Tạo và Sát Hạch Lái Xe Thành Công"
            width={220}
            height={60}
            priority
            className="h-8 md:h-12 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`group relative font-mono text-[12px] uppercase tracking-[0.08em] transition-colors duration-200 ${
                onLight ? 'text-text-muted hover:text-ink' : 'text-white/90 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent scale-0 group-hover:scale-100 transition-transform duration-200" />
                {link.label}
              </span>
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919" mini>
            Đăng Ký Ngay
          </PillButton>
        </div>

        {/* Mobile Menu Button — 44×44 tap target */}
        <button
          className={`lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-lg ${
            onLight ? 'text-ink' : 'text-white'
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-bg-primary/98 backdrop-blur-xl border-t border-bg-tertiary max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="container-wide py-5 flex flex-col">
            {/* Prominent CTA on top */}
            <div className="mb-4">
              <PillButton
                variant="primary"
                icon={ArrowRight}
                href="https://zalo.me/0867741919"
                fullWidth
              >
                Đăng Ký Tư Vấn Miễn Phí
              </PillButton>
            </div>
            <div className="flex flex-col divide-y divide-bg-tertiary">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-[13px] uppercase tracking-[0.08em] text-text-muted active:text-ink transition-colors flex items-center gap-3 py-4 min-h-[44px]"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  {link.label}
                </Link>
              ))}
            </div>
            <a
              href="tel:0867741919"
              className="mt-4 mb-2 flex items-center justify-center gap-2 min-h-[44px] py-3 rounded-full border border-bg-tertiary text-ink font-mono text-[12px] uppercase tracking-widest"
              onClick={() => setMobileOpen(false)}
            >
              Hotline · 0867 741 919
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
