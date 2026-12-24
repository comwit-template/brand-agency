'use client'

import Link from 'next/link'
import type { WorkView } from '@/lib/site'
import { WallWord } from '@/services/app/_components'
import styles from './work-detail.module.css'

export function NextWork({ work }: { work: WorkView }) {
  const image = work.coverTall ?? work.cover
  return (
    <Link href={`/works/${work.id}`} className={styles.next}>
      <span className="type-heading">다음 작업</span>
      <WallWord text={work.title} fill={84} />
      <img
        src={image.thumb ?? image.url}
        alt=""
        width={image.width}
        height={image.height}
        loading="lazy"
      />
    </Link>
  )
}
