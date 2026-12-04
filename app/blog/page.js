import Link from 'next/link'
import { FiArrowRight, FiBookOpen, FiClock } from 'react-icons/fi'
import SiteHeader from '@/components/ui/SiteHeader'
import SiteFooter from '@/components/ui/SiteFooter'
import AdBanner from '@/components/ui/AdBanner'
import profile from '@/lib/profile'
import { SITE_URL } from '@/lib/siteConfig'
import articles from '@/data/articles.json'
import styles from '@/styles/Blog.module.css'

export const metadata = {
  title: `Engineering Articles & Insights | ${profile.name.full}`,
  description: `Technical deep dives, tutorials, and architectural insights on Next.js, Node.js, UI engineering, and full-stack development by ${profile.name.full}.`,
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
}

export default function BlogIndexPage() {
  return (
    <div className={styles.container}>
      <SiteHeader backHref="/" backLabel="Portfolio" />

      <main className={styles.contentShell}>
        <span className={styles.badge}>
          <FiBookOpen size={12} /> Engineering Publications ({articles.length} Articles)
        </span>
        <h1 className={styles.title}>Articles & Insights</h1>
        <p className={styles.subtitle}>
          In-depth architectural guides, production code patterns, frontend performance recipes, and lessons learned building scalable modern digital experiences.
        </p>

        <div className={styles.grid}>
          {articles.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={styles.card}
            >
              <div className={styles.cardMeta}>
                <span className={styles.categoryTag}>{post.category}</span>
                <span>&bull;</span>
                <span className={styles.readTimeBadge}>
                  <FiClock size={12} /> {post.readTime}
                </span>
              </div>

              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.cardExcerpt}>{post.excerpt}</p>

              <div className={styles.cardFooter}>
                <div className={styles.tagList}>
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <span className={styles.readMore}>
                  Read <FiArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* AdSense Unit on Blog index */}
        <AdBanner />
      </main>

      <SiteFooter />
    </div>
  )
}
