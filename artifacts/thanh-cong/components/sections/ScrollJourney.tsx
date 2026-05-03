'use client'

import { useRef, useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useMotionValue,
  animate,
  type MotionValue,
} from 'framer-motion'
import PillButton from '@/components/PillButton'
import { processSteps, type ProcessStep } from '@/data/processSteps'
import { useDesktopMotion } from '@/hooks/useDesktopMotion'

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1]

function AnimatedStepNumber({ value }: { value: number }) {
  const mv = useMotionValue(value)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const controls = animate(mv, value, {
      duration: 0.4,
      ease: easing,
    })
    const unsub = mv.on('change', (latest) => {
      setDisplay(Math.round(latest))
    })
    return () => {
      controls.stop()
      unsub()
    }
  }, [value, mv])

  return <>{String(display).padStart(2, '0')}</>
}

function StaticTimeline() {
  return (
    <section id="quy-trinh" className="section-padding bg-bg-secondary">
      <div className="container-wide">
        <div className="flex items-center gap-2 mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
            Quy Trình Đào Tạo
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2
              className="font-heading font-semibold text-ink mb-6"
              style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', letterSpacing: '-0.015em', lineHeight: 1.05 }}
            >
              Hành Trình<br />8 Bước Đến<br />Bằng Lái
            </h2>
            <p className="text-text-muted text-[16px] leading-relaxed mb-8 max-w-md">
              Quy trình được thiết kế rõ ràng, minh bạch từng bước giúp học viên an tâm học tập và đạt kết quả tốt nhất.
            </p>
            <PillButton variant="outline" icon={ArrowRight} href="https://zalo.me/0867741919">
              Đăng Ký Ngay
            </PillButton>
          </div>

          <div className="relative">
            <div className="absolute left-[27px] top-0 bottom-0 w-px bg-bg-tertiary" />
            <div className="flex flex-col gap-0">
              {processSteps.map((step) => {
                const Icon = step.icon
                return (
                  <div key={step.n} className="group relative flex gap-6 pb-10 last:pb-0">
                    <div className="relative z-10 flex-shrink-0">
                      <div className="w-14 h-14 rounded-full border border-bg-tertiary bg-bg-primary flex items-center justify-center">
                        <Icon size={20} className="text-text-dim" />
                      </div>
                    </div>
                    <div className="pt-3 pb-2">
                      <div className="font-mono text-[12px] text-text-dim mb-1">{step.n}</div>
                      <h3 className="font-heading font-semibold text-ink text-xl mb-2 leading-tight">
                        {step.title}
                      </h3>
                      <p className="text-text-dim text-[15px] leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

interface StepPanelProps {
  step: ProcessStep
  index: number
  total: number
  scrollYProgress: MotionValue<number>
}

function StepPanel({ step, index, total, scrollYProgress }: StepPanelProps) {
  const Icon = step.icon
  // Each step occupies a slice of overall progress.
  // Use small overlap regions (0.5/total wide) for smooth fade between adjacent steps.
  const slot = 1 / total
  const center = slot * (index + 0.5)
  const fadeRange = slot * 0.5

  const opacity = useTransform(
    scrollYProgress,
    [center - slot, center - fadeRange, center + fadeRange, center + slot],
    [0, 1, 1, 0]
  )
  const y = useTransform(
    scrollYProgress,
    [center - slot, center, center + slot],
    [60, 0, -60]
  )

  return (
    <motion.div
      style={{
        opacity,
        y,
        willChange: 'transform, opacity',
      }}
      className="absolute inset-0 flex flex-col justify-center"
    >
      <div
        className="font-heading font-semibold text-accent leading-none mb-4 select-none"
        style={{
          fontSize: 'clamp(140px, 18vw, 260px)',
          letterSpacing: '-0.04em',
          opacity: 0.95,
        }}
      >
        {step.n}
      </div>

      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
          <Icon size={18} className="text-accent" />
        </div>
        <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-text-dim">
          Bước {step.n} / {String(total).padStart(2, '0')}
        </div>
      </div>

      <h3
        className="font-heading font-semibold text-ink mb-4"
        style={{ fontSize: 'clamp(28px, 3vw, 44px)', lineHeight: 1.1, letterSpacing: '-0.01em' }}
      >
        {step.title}
      </h3>

      <p className="text-text-muted text-[17px] leading-relaxed max-w-xl">
        {step.desc}
      </p>
    </motion.div>
  )
}

const STEP_VH = 70 // Each step takes 70vh of scroll. Total = total * 70vh.

function ScrollJourneyDesktop() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const total = processSteps.length

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(total - 1, Math.max(0, Math.floor(v * total - 0.0001)))
    setActiveIndex((prev) => (prev === idx ? prev : idx))
  })

  const scrollToStep = (i: number) => {
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const scrollTop = window.scrollY + rect.top
    const stepHeight = (rect.height - window.innerHeight) / total
    const target = scrollTop + stepHeight * i + 4
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  return (
    <section
      id="quy-trinh"
      ref={sectionRef}
      className="relative bg-bg-secondary"
      style={{ height: `calc(100vh + ${total * STEP_VH}vh)` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <div className="container-wide w-full">
          <div className="grid grid-cols-12 gap-8 items-center">
            {/* Left: heading + progress rail */}
            <div className="col-span-5">
              <div className="flex items-center gap-2 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">
                  Quy Trình Đào Tạo
                </span>
              </div>

              <h2
                className="font-heading font-semibold text-ink mb-6"
                style={{ fontSize: 'clamp(40px, 4.6vw, 72px)', letterSpacing: '-0.015em', lineHeight: 1.05 }}
              >
                Hành Trình<br />8 Bước Đến<br />Bằng Lái
              </h2>

              <p className="text-text-muted text-[15px] leading-relaxed mb-8 max-w-md">
                Cuộn để khám phá từng bước trong quy trình đào tạo minh bạch, được thiết kế dẫn dắt bạn đến tấm bằng lái một cách vững chắc.
              </p>

              <div className="flex items-center gap-6 mb-2">
                <div className="font-mono text-[13px] text-ink tracking-[0.08em] tabular-nums">
                  <span className="text-accent font-semibold">
                    <AnimatedStepNumber value={activeIndex + 1} />
                  </span>
                  <span className="text-text-dim"> / {String(total).padStart(2, '0')}</span>
                </div>
                <PillButton variant="outline" icon={ArrowRight} href="https://zalo.me/0867741919" mini>
                  Đăng Ký
                </PillButton>
              </div>
            </div>

            {/* Middle: dot rail */}
            <div className="col-span-1 flex justify-center">
              <div className="relative h-[420px] w-px bg-bg-tertiary">
                <motion.div
                  className="absolute left-0 top-0 w-px bg-accent origin-top"
                  style={{ scaleY: progressScale, height: '100%', willChange: 'transform' }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-between">
                  {processSteps.map((step, i) => {
                    const isActive = i === activeIndex
                    const isPast = i < activeIndex
                    return (
                      <button
                        key={step.n}
                        type="button"
                        onClick={() => scrollToStep(i)}
                        aria-label={`Bước ${step.n}: ${step.title}`}
                        className="group relative flex items-center justify-center w-5 h-5"
                      >
                        <span
                          className={`block rounded-full transition-all duration-300 ${
                            isActive
                              ? 'w-3.5 h-3.5 bg-accent ring-4 ring-accent/15'
                              : isPast
                                ? 'w-2.5 h-2.5 bg-accent'
                                : 'w-2 h-2 bg-bg-tertiary border border-text-dim/30'
                          }`}
                        />
                        <span className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink text-bg-primary text-[11px] font-mono px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          {step.n} · {step.title}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right: stacked step panels driven by scroll */}
            <div className="col-span-6 relative h-[520px]">
              {processSteps.map((step, i) => (
                <StepPanel
                  key={step.n}
                  step={step}
                  index={i}
                  total={total}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function ScrollJourney() {
  const desktopMotion = useDesktopMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted || !desktopMotion) {
    return <StaticTimeline />
  }

  return <ScrollJourneyDesktop />
}
