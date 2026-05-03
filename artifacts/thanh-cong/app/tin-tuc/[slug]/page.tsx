import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { posts, getPostBySlug, getRelatedPosts } from '@/data/posts'
import { ArrowLeft, ArrowRight, Clock, Tag, Phone } from 'lucide-react'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: `${post.seoTitle}`,
    description: post.metaDescription,
    alternates: { canonical: `/tin-tuc/${post.slug}` },
    openGraph: {
      title: post.seoTitle,
      description: post.metaDescription,
      url: `/tin-tuc/${post.slug}`,
      type: 'article',
      locale: 'vi_VN',
      siteName: 'Trung Tâm Lái Xe Thành Công',
      images: [{ url: post.image, alt: post.imageAlt, width: 1200, height: 630 }],
      publishedTime: post.dateISO,
      modifiedTime: post.dateISO,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.metaDescription,
      images: [post.image],
    },
  }
}

const categoryColors: Record<string, string> = {
  'cap-nhat-quy-dinh': 'bg-red-50 text-red-700',
  'kien-thuc-lai-xe': 'bg-blue-50 text-blue-700',
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const related = getRelatedPosts(slug, 3)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: post.image,
    datePublished: post.dateISO,
    dateModified: post.dateISO,
    author: {
      '@type': 'Organization',
      name: 'Trung Tâm Lái Xe Thành Công',
      url: 'https://laixethanhcong.vn',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Trung Tâm Lái Xe Thành Công',
      logo: {
        '@type': 'ImageObject',
        url: 'https://laixethanhcong.vn/images/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://laixethanhcong.vn/tin-tuc/${post.slug}`,
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang Chủ', item: 'https://laixethanhcong.vn' },
      { '@type': 'ListItem', position: 2, name: 'Tin Tức', item: 'https://laixethanhcong.vn/tin-tuc' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://laixethanhcong.vn/tin-tuc/${post.slug}` },
    ],
  }

  const faqSchema = post.faq.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      <main className="bg-bg-primary min-h-screen">
        {/* Breadcrumb */}
        <div className="border-b border-bg-tertiary bg-bg-secondary">
          <div className="container-wide py-3">
            <nav className="flex items-center gap-2 text-[12px] font-mono text-text-dim" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-accent transition-colors">Trang Chủ</Link>
              <span>/</span>
              <Link href="/tin-tuc" className="hover:text-accent transition-colors">Tin Tức</Link>
              <span>/</span>
              <span className="text-ink line-clamp-1 max-w-[200px] sm:max-w-none">{post.title}</span>
            </nav>
          </div>
        </div>

        <article className="container-wide py-10 md:py-14">
          <div className="max-w-3xl mx-auto">
            {/* Back link */}
            <Link
              href="/tin-tuc"
              className="inline-flex items-center gap-2 text-text-dim hover:text-accent text-[13px] font-mono transition-colors mb-8"
            >
              <ArrowLeft size={14} />
              Tất cả tin tức
            </Link>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className={`inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full ${categoryColors[post.categorySlug] ?? 'bg-bg-tertiary text-text-dim'}`}>
                <Tag size={10} />
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-text-dim">
                <Clock size={10} />
                {post.readTime} đọc
              </span>
              <time className="text-[11px] font-mono text-text-dim" dateTime={post.dateISO}>
                {post.date}
              </time>
            </div>

            {/* Title */}
            <h1
              className="font-heading font-semibold text-ink mb-6"
              style={{ fontSize: 'clamp(24px, 4vw, 42px)', lineHeight: 1.15, letterSpacing: '-0.02em' }}
            >
              {post.title}
            </h1>

            {/* Hero image */}
            <div className="relative w-full rounded-2xl overflow-hidden mb-8 md:mb-10 border border-bg-tertiary" style={{ aspectRatio: '16/9' }}>
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
                priority
              />
            </div>

            {/* Body */}
            <div
              className="prose-blog"
              dangerouslySetInnerHTML={{ __html: post.body }}
            />

            {/* FAQ section */}
            {post.faq.length > 0 && (
              <section className="mt-12 md:mt-16">
                <h2
                  className="font-heading font-semibold text-ink mb-6"
                  style={{ fontSize: 'clamp(20px, 3vw, 28px)', letterSpacing: '-0.015em' }}
                >
                  Câu Hỏi Thường Gặp
                </h2>
                <div className="space-y-4">
                  {post.faq.map((item, i) => (
                    <details key={i} className="group border border-bg-tertiary rounded-xl bg-bg-secondary overflow-hidden">
                      <summary className="flex items-start justify-between gap-4 p-5 cursor-pointer list-none font-semibold text-ink text-[15px] leading-snug hover:text-accent transition-colors duration-200">
                        <span>{item.q}</span>
                        <span className="text-text-dim text-lg leading-none flex-shrink-0 transition-transform duration-200 group-open:rotate-45">+</span>
                      </summary>
                      <div className="px-5 pb-5 text-text-dim text-[14px] leading-relaxed border-t border-bg-tertiary pt-4">
                        {item.a}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* CTA */}
            <div className="mt-12 p-7 md:p-8 rounded-2xl bg-accent text-white">
              <h3 className="font-heading font-semibold text-[20px] md:text-[22px] mb-2 leading-snug">
                Bắt Đầu Hành Trình Lái Xe Cùng Thành Công
              </h3>
              <p className="text-white/80 text-[14px] mb-5 leading-relaxed">
                Hơn 1.000 học viên mỗi năm tin chọn Thành Công — tỷ lệ đậu 92%. Khai giảng liên tục hằng tuần tại Nhà Bè, TP.HCM.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/#dang-ky"
                  className="inline-flex items-center gap-2 bg-white text-accent font-semibold text-[14px] px-5 py-2.5 rounded-full hover:bg-white/90 transition-colors"
                >
                  Đăng Ký Học <ArrowRight size={14} />
                </Link>
                <a
                  href="tel:0867741919"
                  className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold text-[14px] px-5 py-2.5 rounded-full hover:bg-white/20 transition-colors"
                >
                  <Phone size={14} />
                  0867 741 919
                </a>
              </div>
            </div>
          </div>

          {/* Related posts */}
          {related.length > 0 && (
            <section className="mt-16 md:mt-20 pt-10 border-t border-bg-tertiary">
              <h2
                className="font-heading font-semibold text-ink mb-8"
                style={{ fontSize: 'clamp(20px, 3vw, 32px)', letterSpacing: '-0.015em' }}
              >
                Bài Viết Liên Quan
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => (
                  <Link key={p.slug} href={`/tin-tuc/${p.slug}`} className="group block">
                    <article className="rounded-2xl overflow-hidden border border-bg-tertiary hover:border-accent transition-all duration-500 hover:-translate-y-1 bg-bg-secondary">
                      <div className="relative overflow-hidden" style={{ aspectRatio: '3/2' }}>
                        <Image
                          src={p.image}
                          alt={p.imageAlt}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </div>
                      <div className="p-5">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-text-dim mb-2">{p.date}</p>
                        <h3 className="font-heading font-semibold text-ink text-[15px] leading-snug line-clamp-2 group-hover:text-accent transition-colors duration-300">
                          {p.title}
                        </h3>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
    </>
  )
}
