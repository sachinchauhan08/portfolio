import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiClock, FiCalendar, FiBookOpen } from 'react-icons/fi'
import SiteHeader from '@/components/ui/SiteHeader'
import SiteFooter from '@/components/ui/SiteFooter'
import AdBanner from '@/components/ui/AdBanner'
import profile from '@/lib/profile'
import { SITE_URL } from '@/lib/siteConfig'
import articles from '@/data/articles.json'
import styles from '@/styles/Blog.module.css'

export async function generateStaticParams() {
  return articles.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params
  const post = articles.find((p) => p.slug === resolvedParams.slug)

  if (!post) {
    return {
      title: 'Article Not Found',
    }
  }

  return {
    title: `${post.title} | ${profile.name.full}`,
    description: post.excerpt,
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: `${SITE_URL}/blog/${post.slug}`,
      authors: [profile.name.full],
    },
  }
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params
  const post = articles.find((p) => p.slug === resolvedParams.slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = articles
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: {
      '@type': 'Person',
      name: profile.name.full,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Person',
      name: profile.name.full,
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  }

  return (
    <div className={styles.container}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <SiteHeader backHref="/blog" backLabel="All Articles" />

      <main className={styles.articleShell}>
        <article>
          <header className={styles.articleHeader}>
            <div className={styles.articleMeta}>
              <span className={`${styles.badge} ${styles.articleBadge}`}>
                <FiBookOpen size={12} /> {post.category}
              </span>
              <span className={styles.articleMetaItem}>
                <FiCalendar size={13} /> {post.date}
              </span>
              <span className={styles.articleMetaItem}>
                <FiClock size={13} /> {post.readTime}
              </span>
            </div>

            <h1 className={styles.articleTitle}>{post.title}</h1>
            <p className={styles.articleExcerptLead}>{post.excerpt}</p>
          </header>

          <div className={styles.articleBody}>
            {post.content.map((section, idx) => (
              <div key={idx}>
                <section>
                  <h2 className={styles.articleHeading}>{section.heading}</h2>
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className={styles.articleParagraph}>
                      {para}
                    </p>
                  ))}

                  {Array.isArray(section.bullets) && section.bullets.length > 0 && (
                    <ul className={styles.bulletList}>
                      {section.bullets.map((item, bIdx) => (
                        <li key={bIdx} className={styles.bulletItem}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.code?.snippet && (
                    <div className={styles.codeBlock}>
                      <div className={styles.codeHeader}>
                        <span className={styles.codeLang}>{section.code.language || 'code'}</span>
                      </div>
                      <pre className={styles.codePre}>
                        <code>{section.code.snippet}</code>
                      </pre>
                    </div>
                  )}
                </section>
                {/* Mid-article Ad Unit after Section 2 */}
                {idx === 1 && <AdBanner />}
              </div>
            ))}
          </div>

          {/* End-of-article Ad Unit */}
          <AdBanner />

          <div className={styles.authorBox}>
            <div className={styles.authorInfo}>
              <span className={styles.authorLabel}>Written by</span>
              <div className={styles.authorName}>{profile.name.full}</div>
              <div className={styles.authorBio}>
                {profile.roles.short} based in {profile.location.based}. {profile.description}
              </div>
            </div>
          </div>

          <section className={styles.relatedSection} aria-label="Related Articles">
            <h2 className={styles.relatedTitle}>More Engineering Articles</h2>
            <div className={styles.relatedGrid}>
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className={styles.relatedCard}
                >
                  <span className={styles.relatedCategory}>{related.category}</span>
                  <span className={styles.relatedCardTitle}>{related.title}</span>
                  <span className={styles.relatedMeta}>{related.readTime} &bull; {related.date}</span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  )
}
