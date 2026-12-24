'use client'

import type { CSSProperties, ReactNode } from 'react'
import type { ImageAsset } from '@/lib/image'
import styles from './photo-rows.module.css'

type Item = { key: string; image: ImageAsset; node: ReactNode }
/** 한 줄에 놓은 사진의 가로 비율을 더해 이만큼 되면 다음 줄로 넘긴다. */
const FULL = 1.9
const ratio = ({ image }: Item) => image.width / image.height
const sum = (row: Item[]) => row.reduce((total, item) => total + ratio(item), 0)

function toRows(items: Item[]) {
  const rows: Item[][] = []
  for (const item of items) {
    const row = rows.at(-1)
    if (!row || sum(row) >= FULL) rows.push([item])
    else row.push(item)
  }
  // 세로 사진 한 장만 남으면 윗줄의 가로 사진과 짝을 짓거나 윗줄에 함께 놓는다.
  const [above, last] = rows.slice(-2)
  if (last && sum(last) < 1) {
    if (sum(above.slice(0, -1)) >= 1.3) last.unshift(above.pop()!)
    else above.push(...rows.pop()!)
  }
  return rows
}

/** 비율이 다른 사진을 자르지 않고 줄마다 높이를 맞춰 놓는다. 휴대폰에서는 한 장씩 이어진다. */
export function PhotoRows({ items }: { items: Item[] }) {
  return (
    <div className={styles.rows}>
      {toRows(items).map((row) => (
        <div
          key={row[0].key}
          className={styles.row}
          style={{ '--sum': sum(row) } as CSSProperties}
        >
          {row.map((item) => (
            <div key={item.key} style={{ flexGrow: ratio(item) }}>
              {item.node}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
