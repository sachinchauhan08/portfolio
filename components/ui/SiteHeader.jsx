'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiArrowLeft } from 'react-icons/fi'
import ThemeToggle from '@/components/ui/ThemeToggle'
import profile from '@/lib/profile'
import styles from '@/styles/ui/SubpageChrome.module.css'

const NAV_LINKS = [
  { href: '/', label: 'Portfolio' },
  { href: '/blog', label: 'Articles' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function SiteHeader({ backHref = '/', backLabel = 'Back to Portfolio' }) {
  const pathname = usePathname()

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brandLink}>
          {profile.name.full}
        </Link>

        <nav className={styles.nav} aria-label="Site Navigation">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          <Link href={backHref} className={styles.backBtn}>
            <FiArrowLeft size={14} />
            <span>{backLabel}</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
