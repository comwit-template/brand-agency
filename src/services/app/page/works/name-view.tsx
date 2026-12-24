'use client'

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from 'react'
import Link from 'next/link'
import { siteCopy, type WorkView } from '@/lib/site'
import styles from './works.module.css'

/** 이만큼 넘게 움직였으면 고르기가 아니라 훑기다. */
const SLIP = 10

/**
 * 이름으로 보기. 이름을 짚으면 그 작업의 사진이 옆에 걸린다.
 * 휴대폰에서는 이름 위로 손가락을 쓸면 지나는 줄마다 사진이 바뀌고, 톡 누르면 작업이 열린다.
 */
export function NameView({ works }: { works: WorkView[] }) {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLUListElement>(null)
  const from = useRef<{ x: number; y: number } | null>(null)
  const slipped = useRef(false)

  /** 이름 밖을 넘겨 화면이 움직일 때는 사진 바로 아래에 온 줄을 고른다. */
  useEffect(() => {
    const phone = matchMedia('(max-width: 800px)')
    function follow() {
      const box = list.current
      if (!phone.matches || from.current || !box) return
      const rows = [...box.children].map((row) => row.getBoundingClientRect())
      const stuck = box.previousElementSibling!.getBoundingClientRect().bottom
      if (rows[0].top >= stuck) return
      const passed = rows.findIndex((row) => row.bottom > stuck + 4)
      if (passed >= 0) setActive(passed)
    }
    window.addEventListener('scroll', follow, { passive: true })
    return () => window.removeEventListener('scroll', follow)
  }, [])

  function rowAt(event: PointerEvent) {
    const row = document.elementFromPoint(event.clientX, event.clientY)?.closest('li')
    return row && list.current ? [...list.current.children].indexOf(row) : -1
  }
  function press(event: PointerEvent) {
    slipped.current = false
    if (event.pointerType === 'mouse') return
    from.current = { x: event.clientX, y: event.clientY }
    const row = rowAt(event)
    if (row >= 0) setActive(row)
  }
  function pass(event: PointerEvent) {
    const start = from.current
    if (event.pointerType !== 'mouse' && !start) return
    if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > SLIP)
      slipped.current = true
    const row = rowAt(event)
    if (row >= 0) setActive(row)
  }
  const release = () => {
    from.current = null
  }
  function open(event: MouseEvent) {
    if (slipped.current) event.preventDefault()
    slipped.current = false
  }

  const shown = works[active] ?? works[0]
  return (
    <div className={styles.names}>
      <div className={styles.shown}>
        <div className={styles.frame}>
          {works.map(({ id, cover, coverTall }, index) => {
            const image = coverTall ?? cover
            return (
              <img
                key={id}
                src={image.url}
                alt=""
                width={image.width}
                height={image.height}
                data-on={index === active}
                draggable="false"
              />
            )
          })}
        </div>
        <p aria-live="polite">
          <strong>{shown.field}</strong>
          <span>{shown.summary}</span>
          {shown.fictional ? <small>{siteCopy.work.fictional}</small> : null}
        </p>
      </div>
      <ul
        ref={list}
        style={{ '--count': works.length } as CSSProperties}
        onPointerDown={press}
        onPointerMove={pass}
        onPointerUp={release}
        onPointerCancel={release}
      >
        {works.map((work, index) => (
          <li key={work.id} data-on={index === active}>
            <Link
              href={`/works/${work.id}`}
              draggable="false"
              onFocus={() => setActive(index)}
              onClick={open}
            >
              {work.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
