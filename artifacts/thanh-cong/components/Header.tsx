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
        onLight ? 'backdrop-blur-xl bg-bg-primary/85 border-b border-bg-tertiary' : ''
      }`}
    >
      <div className="container-wide flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="inline-flex items-center group">
          <Image
            src="/images/logo-thanh-cong-real.png"
            alt="Trung Tâm Đào Tạo và Sát Hạch Lái Xe Thành Công"
            width={220}
            height={60}
            priority
            className="h-12 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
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

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden p-2 ${onLight ? 'text-ink' : 'text-white'}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-bg-primary/95 backdrop-blur-xl border-t border-bg-tertiary">
          <nav className="container-wide py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-[13px] uppercase tracking-[0.08em] text-text-muted hover:text-ink transition-colors flex items-center gap-2"
                onClick={() => setMobileOpen(false)}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <PillButton variant="primary" icon={ArrowRight} href="https://zalo.me/0867741919">
                Đăng Ký Ngay
              </PillButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
