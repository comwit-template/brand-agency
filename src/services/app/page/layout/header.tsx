'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { siteCopy } from '@/lib/site'
import { Brand } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

const links = [
  ['/works', siteCopy.nav.works],
  ['/studio', siteCopy.nav.studio],
  ['/contact', siteCopy.nav.contact],
] as const

/** 넓은 화면에서는 위 오른쪽, 휴대폰에서는 아래에 메뉴가 있다. */
export function Header() {
  const pathname = usePathname()
  return (
    <header className={styles.header}>
      <Brand />
      <nav className={styles.nav} aria-label="주요 메뉴">
        {links.map(([href, name]) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname.startsWith(href) ? 'page' : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
    </header>
  )
}
