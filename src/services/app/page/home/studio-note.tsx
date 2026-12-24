'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { Cover, frameButton, useContent } from '@/services/app/_components'
import styles from './home.module.css'

export function StudioNote() {
  const { studio } = useContent()
  return (
    <section className={styles.studio}>
      <Cover image={studio.photo} tall={studio.photoTall} alt={siteCopy.label.studio} />
      <div>
        <h2 className="type-title">{studio.title}</h2>
        <Link href="/studio" className={frameButton({ tone: 'line' })}>
          {siteCopy.label.studio} 보기
        </Link>
      </div>
    </section>
  )
}
