import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { posts } from '@/data/posts'
import { ArrowRight, Clock, Tag } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Tin Tức & Kiến Thức Lái Xe | Trung Tâm Lái Xe Thành Công',
  description: 'Cập nhật mới nhất về quy định lái xe, thủ tục thi bằng GPLX, kiến thức lái xe an toàn và thông tin từ Trung tâm Lái xe Thành Công tại TP.HCM.',
  alternates: { canonical: '/tin-tuc' },
  openGraph: {
    title: 'Tin Tức & Kiến Thức Lái Xe | Trung Tâm Lái Xe Thành Công',
    description: 'Cập nhật mới nhất về quy định lái xe, thủ tục thi bằng GPLX, kiến thức lái xe an toàn.',
    url: '/tin-tuc',
    type: 'website',
    locale: 'vi_VN',
    siteName: 'Trung Tâm Lái Xe Thành Công',
  },
}

const categoryColors: Record<string, string> = {
  'cap-nhat-quy-dinh': 'bg-red-50 text-red-700',
  'kien-thuc-lai-xe': 'bg-blue-50 text-blue-700',
}

export default function TinTucPage() {
  const featured = posts[0]
  const rest = posts.slice(1)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Tin Tức Lái Xe Thành Công',
            description: 'Cập nhật quy định lái xe, kiến thức và thủ tục thi bằng GPLX tại TP.HCM',
            url: 'https://laixethanhcong.vn/tin-tuc',
            numberOfItems: posts.length,
            itemListElement: posts.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `https://laixethanhcong.vn/tin-tuc/${p.slug}`,
              name: p.title,
            })),
          }),
        }}
      />

      <main className="bg-bg-primary min-h-screen">
        {/* Hero Header */}
        <div className="bg-bg-secondary border-b border-bg-tertiary">
          <div className="container-wide py-16 md:py-20">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-text-dim">
                Blog & Kiến Thức
              </span>
            </div>
            <h1
              className="font-heading font-semibold text-ink mb-4"
              style={{ fontSize: 'clamp(32px, 5vw, 64px)', lineHeight: 1.1, letterSpacing: '-0.02em' }}
            >
              Tin Tức &amp; Cập Nhật
            </h1>
            <p className="text-text-dim text-[16px] md:text-[18px] max-w-2xl leading-relaxed">
              Tổng hợp quy định mới nhất về thi bằng lái xe, thủ tục GPLX và kiến thức lái xe an toàn tại TP.HCM.
            </p>
          </div>
        </div>

        <div className="container-wide py-12 md:py-16">
          {/* Featured post */}
          <Link href={`/tin-tuc/${featured.slug}`} className="group block mb-12 md:mb-16">
            <article className="grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-bg-tertiary hover:border-accent transition-all duration-500 bg-bg-secondary">
              <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="p-7 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full ${categoryColors[featured.categorySlug] ?? 'bg-bg-tertiary text-text-dim'}`}>
                    <Tag size={10} />
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-text-dim">
                    <Clock size={10} />
                    {featured.readTime}
                  </span>
                </div>
                <h2
                  className="font-heading font-semibold text-ink mb-3 group-hover:text-accent transition-colors duration-300"
                  style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', lineHeight: 1.2 }}
                >
                  {featured.title}
                </h2>
                <p className="text-text-dim text-[14px] md:text-[15px] leading-relaxed mb-6 line-clamp-3">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-2 text-accent text-[13px] font-medium">
                  <span>{featured.date}</span>
                  <span className="mx-1">·</span>
                  <span className="flex items-center gap-1">
                    Đọc bài <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </article>
          </Link>

          {/* Rest of posts */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {rest.map((post) => (
              <Link key={post.slug} href={`/tin-tuc/${post.slug}`} className="group block">
                <article className="rounded-2xl overflow-hidden border border-bg-tertiary hover:border-accent transition-all duration-500 hover:-translate-y-1 bg-bg-secondary h-full flex flex-col">
                  <div className="relative overflow-hidden" style={{ aspectRatio: '3/2' }}>
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  <div className="p-5 md:p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full ${categoryColors[post.categorySlug] ?? 'bg-bg-tertiary text-text-dim'}`}>
                        {post.category}
                      </span>
                    </div>
                    <h2
                      className="font-heading font-semibold text-ink text-[16px] md:text-[17px] leading-snug mb-3 line-clamp-3 group-hover:text-accent transition-colors duration-300 flex-1"
                    >
                      {post.title}
                    </h2>
                    <p className="text-text-dim text-[13px] leading-relaxed line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-[12px] font-mono text-text-dim mt-auto">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1 text-accent">
                        <Clock size={11} />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
