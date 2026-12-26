'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Pager } from '@/lib/components/ui/pager'
import { siteCopy, WORKS_PER_PAGE } from '@/lib/site'
import { useWork } from '@/services/app/state/work'
import { NameView } from './name-view'
import { PhotoView } from './photo-view'
import styles from './works.module.css'

const { views } = siteCopy.work

export default function WorksPage() {
  return (
    <Suspense fallback={<div className={styles.page} />}>
      <Works />
    </Suspense>
  )
}

/** 보는 방법은 주소에 남아 작업을 보고 돌아와도 그대로다. */
function Works() {
  const byName = useSearchParams().get('view') === 'name'
  const work = useWork((state) => ({
    list: state.list.suspend({ page: state.page, limit: WORKS_PER_PAGE }),
    actions: state.actions,
  }))
  const { items, page, totalPages } = work.list.data
  return (
    <div className={styles.page}>
      <h1 className="sr-only">{siteCopy.label.works}</h1>
      <nav className={styles.views} aria-label="보는 방법">
        <Link href="/works" replace scroll={false} aria-current={byName ? undefined : 'true'}>
          {views.photo}
        </Link>
        <Link href="/works?view=name" replace scroll={false} aria-current={byName ? 'true' : undefined}>
          {views.name}
        </Link>
      </nav>
      {items.length === 0 ? (
        <p className="type-heading">현재 공개한 작업이 없습니다.</p>
      ) : byName ? (
        <NameView works={items} />
      ) : (
        <PhotoView works={items} />
      )}
      <Pager className="mt-16" page={page} totalPages={totalPages} onChange={work.actions.setPage} />
    </div>
  )
}
