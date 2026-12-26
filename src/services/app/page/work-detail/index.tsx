'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { firstWorks, siteCopy, type WorkView } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { Cover, frameButton, PhotoRows, WallWord } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import { NextWork } from './next-work'
import styles from './work-detail.module.css'

const { work: words } = siteCopy

export default function WorkDetail() {
  const { id } = useParams<{ id?: string }>()
  const work = useWork((state) => ({
    detail: state.detail.suspend(id ?? keepPreviousKey),
    list: state.list.load(firstWorks),
  }))
  const item = work.detail.data
  if (!item) return id == null && !work.detail.isSuccess ? null : <WorkNotFound />
  const { items } = work.list.data
  const at = items.findIndex(({ id }) => id === item.id)
  const next = items.length > 1 ? items[(at + 1) % items.length] : undefined
  return (
    <article key={item.id}>
      <Opening item={item} />
      <Story item={item} />
      {next ? <NextWork work={next} /> : null}
    </article>
  )
}

/** 홈의 벽처럼 이름을 크게 쓰고 대표 사진을 그 앞에 건다. */
function Opening({ item }: { item: WorkView }) {
  const wide = item.cover.width > item.cover.height
  return (
    <header className={styles.opening} data-wide={wide}>
      <WallWord as="h1" text={item.title} fill={90} className={styles.name} />
      <Cover
        image={item.cover}
        tall={item.coverTall}
        alt={`${item.title} 대표 사진`}
        sizes={wide ? '72vw' : '46vw'}
        first
      />
      <div className={styles.about}>
        <p className="type-heading">{item.summary}</p>
        <dl>
          <div>
            <dt>업종</dt>
            <dd>{item.field}</dd>
          </div>
          <div>
            <dt>작업 범위</dt>
            <dd>{item.scope.join(', ')}</dd>
          </div>
        </dl>
        {item.fictional ? <p className={styles.note}>{words.fictionalNote}</p> : null}
        <Link href={`/contact?work=${item.id}`} className={frameButton({ tone: 'line' })}>
          이 작업을 참고해 문의
        </Link>
      </div>
    </header>
  )
}

function Story({ item }: { item: WorkView }) {
  return (
    <div className={styles.story}>
      <section>
        <h2 className="type-title">{words.task}</h2>
        <p className="type-body">{item.task}</p>
      </section>
      <section>
        <h2 className="type-title">{words.process}</h2>
        <p className="type-body">{item.process}</p>
        {item.drafts.length ? (
          <div className={styles.drafts}>
            {item.drafts.map(({ label, image }) => (
              <figure key={image.url}>
                <img
                  src={image.url}
                  alt={`${item.title} ${label}`}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </section>
      <section>
        <h2 className="type-title">{words.result}</h2>
        <p className="type-body">{item.result}</p>
        <Link href={`/contact?work=${item.id}`} className={frameButton({ tone: 'line' })}>
          이 작업을 참고해 문의
        </Link>
        <div className={styles.photos}>
          <PhotoRows
            items={item.photos.map(({ label, image }) => ({
              key: image.url,
              image,
              node: (
                <figure>
                  <img
                    src={image.url}
                    alt={`${item.title} ${label}`}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                  />
                  <figcaption>{label}</figcaption>
                </figure>
              ),
            }))}
          />
        </div>
      </section>
    </div>
  )
}

function WorkNotFound() {
  return (
    <div className={styles.missing}>
      <h1 className="type-title">작업을 찾을 수 없습니다.</h1>
      <Link href="/works" className={frameButton({ tone: 'line' })}>
        {siteCopy.label.works} 보기
      </Link>
    </div>
  )
}

export function WorkDetailSkeleton() {
  return <div className={styles.missing} aria-hidden="true" />
}
