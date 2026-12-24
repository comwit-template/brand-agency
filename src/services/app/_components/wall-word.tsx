'use client'

import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/** 자간까지 셈한 글자의 폭(em). Archivo 800 에서 쟀고, 한글은 네모 칸을 꽉 채운다. */
const WIDTHS = [
  [/[가-힣]/, 0.86],
  [/[MWmw]/, 0.87],
  [/[fijlrtI .,'-]/, 0.31],
  [/[A-Z&]/, 0.7],
] as const
const widthOf = (text: string) =>
  [...text].reduce(
    (sum, letter) => sum + (WIDTHS.find(([letters]) => letters.test(letter))?.[1] ?? 0.565),
    0,
  )

/** 벽을 채우는 큰 이름. `fill` 은 화면 폭에서 차지할 비율이고 100을 넘으면 화면 밖까지 나간다. */
export function WallWord({
  as: Tag = 'p',
  text,
  fill,
  className,
}: {
  as?: 'h1' | 'p'
  text: string
  fill: number
  className?: string
}) {
  return (
    <Tag
      className={cn('type-wall whitespace-nowrap', className)}
      style={{ '--word': `${(fill / widthOf(text)).toFixed(2)}vw` } as CSSProperties}
    >
      {text}
    </Tag>
  )
}
