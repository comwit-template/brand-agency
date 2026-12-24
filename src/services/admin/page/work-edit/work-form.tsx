'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { siteCopy, workSchema, type WorkInput, type WorkView } from '@/lib/site'
import { AdminSection, PhotoPair, PhotoSteps } from '@/services/admin/_components'
import { useAdminWork } from '@/services/admin/state/work'

type Draft = Omit<WorkInput, 'cover'> & { cover: WorkInput['cover'] | null }
const { fictional, fictionalNote, process, result, task } = siteCopy.work
const EMPTY: Draft = {
  title: '',
  field: '',
  summary: '',
  scope: [],
  task: '',
  process: '',
  result: '',
  cover: null,
  coverTall: null,
  drafts: [],
  photos: [],
  fictional: false,
  published: true,
}
const STORY = [
  ['task', task],
  ['process', process],
  ['result', result],
] as const
const switchRow = 'flex items-center justify-between gap-4 text-body-sm font-semibold'

export function WorkForm({ work }: { work: WorkView | null }) {
  const [draft, setDraft] = useState<Draft>(work ?? EMPTY)
  const [scope, setScope] = useState(work?.scope.join('\n') ?? '')
  const [error, setError] = useState<string | null>(null)
  const state = useAdminWork((s) => ({ isSaving: s.isSaving, actions: s.actions }))
  const patch = (change: Partial<Draft>) => setDraft((current) => ({ ...current, ...change }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.cover) return setError('대표 사진을 넣어 주세요.')
    const parsed = workSchema.safeParse({
      ...draft,
      scope: scope.split('\n').map((item) => item.trim()).filter(Boolean),
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (parsed.success) await state.actions.save(work?.id ?? null, parsed.data)
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminSection
        title="대표 사진"
        description="홈과 목록, 상세 맨 위에 걸려요. 가로 사진이면 휴대폰용 세로 사진도 넣어 주세요."
      >
        <PhotoPair
          label="대표 사진"
          image={draft.cover}
          tall={draft.coverTall}
          onChange={({ image = draft.cover, tall = draft.coverTall }) =>
            patch({ cover: image, coverTall: tall })
          }
        />
      </AdminSection>

      <AdminSection title="내용">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="이름" required>
            <Input
              value={draft.title}
              maxLength={24}
              onChange={(event) => patch({ title: event.target.value })}
            />
          </TextField>
          <TextField label="분야" required>
            <Input
              value={draft.field}
              maxLength={12}
              onChange={(event) => patch({ field: event.target.value })}
            />
          </TextField>
        </div>
        <TextField label="한 줄 소개" required>
          <Input
            value={draft.summary}
            maxLength={80}
            onChange={(event) => patch({ summary: event.target.value })}
          />
        </TextField>
        <TextField label="만든 것" helperText="한 줄에 하나씩 적어 주세요." required>
          <Textarea rows={4} value={scope} onChange={(event) => setScope(event.target.value)} />
        </TextField>
        {STORY.map(([key, label]) => (
          <TextField key={key} label={label} required>
            <Textarea
              rows={3}
              value={draft[key]}
              maxLength={500}
              onChange={(event) => patch({ [key]: event.target.value })}
            />
          </TextField>
        ))}
      </AdminSection>

      <AdminSection title={`${process} 사진`} description="스케치나 시안이에요. 없으면 비워 두세요.">
        <PhotoSteps
          steps={draft.drafts}
          max={4}
          newLabel="시안"
          onChange={(drafts) => patch({ drafts })}
        />
      </AdminSection>

      <AdminSection title={`${result} 사진`}>
        <PhotoSteps
          steps={draft.photos}
          max={12}
          newLabel={result}
          onChange={(photos) => patch({ photos })}
        />
      </AdminSection>

      <AdminSection title="보여 주기">
        <label className={switchRow}>
          <span>
            {fictional}이라고 적기
            <span className="mt-1 block font-normal text-muted-foreground">
              켜 두면 “{fictionalNote}”라고 보여요. 실제 작업이면 꺼 주세요.
            </span>
          </span>
          <Switch
            checked={draft.fictional}
            onCheckedChange={(checked) => patch({ fictional: checked })}
          />
        </label>
        <label className={`${switchRow} border-t border-border pt-4`}>
          홈페이지에 공개
          <Switch
            checked={draft.published}
            onCheckedChange={(published) => patch({ published })}
          />
        </label>
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-between">
        {work ? (
          <Button
            variant="ghost"
            className="text-destructive-strong"
            disabled={state.isSaving}
            onClick={() => state.actions.remove(work.id)}
          >
            지우기
          </Button>
        ) : null}
        <Button type="submit" size="lg" className="ml-auto" disabled={state.isSaving}>
          {state.isSaving ? '저장 중…' : work ? '저장' : '등록'}
        </Button>
      </div>
    </form>
  )
}
