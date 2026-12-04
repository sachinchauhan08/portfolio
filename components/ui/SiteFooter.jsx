import Link from 'next/link'
import profile from '@/lib/profile'
import styles from '@/styles/ui/SubpageChrome.module.css'

const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Articles' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms' },
  { href: '/disclaimer', label: 'Disclaimer' },
]

export default function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <span>&copy; {currentYear} {profile.name.full}. All rights reserved.</span>
        <nav className={styles.footerLinks} aria-label="Footer Navigation">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={styles.footerLink}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
