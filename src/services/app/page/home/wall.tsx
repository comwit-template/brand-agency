'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { firstWorks, HOME_WORKS, siteCopy, type WorkView } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Cover, frameButton, useContent, WallWord } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './home.module.css'

/**
 * 흰 벽에 이름을 크게 쓰고 그 앞에 작업을 건다. 내리는 동안 이름은 벽에 붙은 채 천천히 옆으로 흐르고,
 * 작업은 뒤로 갈수록 커져 마지막 한 장이 벽을 다 덮는다.
 */
export function Wall() {
  const { hero } = useContent()
  const work = useWork((state) => ({ list: state.list.suspend(firstWorks) }))
  const works = work.list.data.items.slice(0, HOME_WORKS)
  const wall = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: wall, offset: ['start start', 'end end'] })
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '-46%'])
  // 구간을 배열로 넘기면 브라우저의 스크롤 애니메이션으로 바뀌면서 구간 뒤에 다시 나타난다. 직접 셈한다.
  const fade = useTransform(() => Math.min(1, Math.max(0, 1.25 - scrollYProgress.get() * 25)))
  return (
    <section ref={wall} className={styles.wall}>
      <div className={styles.back}>
        <motion.div className={styles.word} style={still ? undefined : { x: drift }}>
          <WallWord as="h1" text={hero.title} fill={146} />
        </motion.div>
        <motion.p className={cn(styles.intro, 'type-body')} style={{ opacity: fade }}>
          {hero.body}
        </motion.p>
        <div className={styles.light} />
      </div>
      <div className={styles.front}>
        {works.map((item, index) => (
          <Hung key={item.id} work={item} index={index} last={index === HOME_WORKS - 1} />
        ))}
        {works.length ? (
          <div className={styles.more}>
            <Link href="/works" className={frameButton({ tone: 'line' })}>
              {siteCopy.label.works} 모두 보기
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  )
}

/** 벽에 건 작업 한 점과 그 옆의 이름표. */
function Hung({ work, index, last }: { work: WorkView; index: number; last: boolean }) {
  const wide = work.cover.width > work.cover.height
  return (
    <div className={styles.spot} data-step={index} data-last={last} data-wide={wide}>
      <Link href={`/works/${work.id}`} className={styles.hung}>
        <Cover
          image={work.cover}
          tall={work.coverTall}
          alt={`${work.title} ${work.field}`}
          sizes={last ? '100vw' : wide ? '76vw' : '40vw'}
          first={index === 0}
        />
        <span className={styles.label}>
          <strong>{work.title}</strong>
          <span>{work.summary}</span>
          {work.fictional ? <small>{siteCopy.work.fictional}</small> : null}
        </span>
      </Link>
    </div>
  )
}
