'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { frameButton } from '@/services/app/_components'
import type { SentInquiry } from '@/services/app/state/inquiry'

const { form } = siteCopy

export function ContactSent({ sent, onReset }: { sent: SentInquiry; onReset(): void }) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    title.current?.scrollIntoView({ block: 'center' })
  }, [])
  const rows = [
    ...(sent.workTitle ? [[form.work.label, sent.workTitle]] : []),
    [form.services.name, sent.services.join(', ')],
    [form.budget.name, sent.budget],
    [form.timing.name, sent.timing],
    [form.company.label, sent.company],
    [form.name.label, sent.name],
    [form.phone.label, sent.phone],
    ...(sent.email ? [['이메일', sent.email]] : []),
    ...(sent.note ? [['프로젝트 이야기', sent.note]] : []),
    ...(sent.photoCount ? [[form.photos.name, `${sent.photoCount}장`]] : []),
  ]
  return (
    <div>
      <h2 ref={title} tabIndex={-1} className="type-title text-[clamp(30px,3.2vw,60px)]! outline-none">
        {sampleSite ? '이렇게 접수돼요.' : '문의를 보냈어요.'}
      </h2>
      <p className="type-body mt-[0.8em]">
        {sampleSite
          ? '견본 사이트라 실제로 접수되지 않았어요. 적은 내용은 이 브라우저에만 남아 있어요.'
          : '읽어 보고 적어 주신 연락처로 답할게요.'}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className="mt-3 text-[17px] font-bold text-destructive-strong">
          사진 {sent.failedPhotos}장은 올리지 못했어요. 연락드릴 때 알려 주세요.
        </p>
      ) : null}
      <dl className="mt-10 border-t-[1.5px] border-ink text-[17px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 border-b border-hair py-3.5">
            <dt className="shrink-0 text-mute">{label}</dt>
            <dd className="text-right font-bold break-words whitespace-pre-wrap">{value}</dd>
          </div>
        ))}
      </dl>
      <Button
        variant="plain"
        size="none"
        className={cn(frameButton({ tone: 'line' }), 'mt-10')}
        onClick={onReset}
      >
        다시 쓰기
      </Button>
    </div>
  )
}
