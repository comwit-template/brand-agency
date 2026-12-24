'use client'

import Link from 'next/link'
import { siteCopy, type WorkView } from '@/lib/site'
import { Cover, PhotoRows } from '@/services/app/_components'
import styles from './works.module.css'

/** 큰 사진으로 보기. */
export function PhotoView({ works }: { works: WorkView[] }) {
  return (
    <PhotoRows
      items={works.map((work, index) => ({
        key: work.id,
        image: work.cover,
        node: (
          <Link href={`/works/${work.id}`} className={styles.photo}>
            <Cover
              image={work.cover}
              tall={work.coverTall}
              alt={work.title}
              sizes="60vw"
              first={index < 2}
            />
            <strong>{work.title}</strong>
            <span>
              {work.summary}
              {work.fictional ? <small>{siteCopy.work.fictional}</small> : null}
            </span>
          </Link>
        ),
      }))}
    />
  )
}
