'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { toast } from '@/lib/components/ui/toast'
import { TextField } from '@/lib/components/ui/text-field'
import { siteContentSchema, siteCopy, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection, PhotoPair, PhotoSteps } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { PeopleList } from './people-list'
import { ServiceList } from './service-list'

const COMPANY = [
  ['name', '회사 이름'],
  ['phone', '전화번호'],
  ['email', '이메일'],
  ['hours', '일하는 시간'],
  ['owner', '대표'],
  ['businessNumber', '사업자등록번호'],
  ['address', '주소'],
] as const
const OPTIONAL = ['email', 'hours']
const { form } = siteCopy
const lines = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean)

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  /** 적는 동안에는 글자 그대로 두고, 저장할 때 한 줄씩 나눈다. */
  const [budgets, setBudgets] = useState(content.choices.budgets.join('\n'))
  const [timings, setTimings] = useState(content.choices.timings.join('\n'))
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { company, hero, studio, contact } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends 'company' | 'hero' | 'studio' | 'contact'>(
    key: K,
    change: Partial<SiteContent[K]>,
  ) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse({
      ...draft,
      choices: { budgets: lines(budgets), timings: lines(timings) },
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="회사 정보와 화면" action={saveButton} />

      <AdminSection
        title="첫 화면"
        description="첫 화면에 걸리는 사진은 작업 목록 맨 위에 있는 작업의 대표 사진이에요."
      >
        <TextField label="벽을 가로지르는 큰 글자" required>
          <Input
            value={hero.title}
            maxLength={20}
            onChange={(event) => patch('hero', { title: event.target.value })}
          />
        </TextField>
        <TextField label="한 문장 소개" required>
          <Input
            value={hero.body}
            maxLength={80}
            onChange={(event) => patch('hero', { body: event.target.value })}
          />
        </TextField>
      </AdminSection>

      <AdminSection title="회사 정보">
        <div className="grid gap-4 sm:grid-cols-2">
          {COMPANY.map(([key, label]) => (
            <TextField
              key={key}
              label={label}
              required={!OPTIONAL.includes(key)}
              className={key === 'address' ? 'sm:col-span-2' : undefined}
            >
              <Input
                value={company[key]}
                onChange={(event) => patch('company', { [key]: event.target.value })}
              />
            </TextField>
          ))}
        </div>
      </AdminSection>

      <AdminSection title="스튜디오 소개">
        <TextField label="큰 글씨" required>
          <Input
            value={studio.title}
            maxLength={60}
            onChange={(event) => patch('studio', { title: event.target.value })}
          />
        </TextField>
        <TextField label="소개 글" required>
          <Textarea
            rows={5}
            value={studio.body}
            maxLength={500}
            onChange={(event) => patch('studio', { body: event.target.value })}
          />
        </TextField>
        <PhotoPair
          label="작업실 큰 사진"
          image={studio.photo}
          tall={studio.photoTall}
          onChange={({ image = studio.photo, tall = studio.photoTall }) =>
            patch('studio', { photo: image, photoTall: tall })
          }
        />
        <PhotoSteps
          steps={studio.photos}
          max={4}
          newLabel="작업실"
          onChange={(photos) => patch('studio', { photos })}
        />
      </AdminSection>

      <AdminSection title="하는 일" description="문의에서 고르는 답으로도 나와요.">
        <ServiceList
          services={studio.services}
          onChange={(services) => patch('studio', { services })}
        />
      </AdminSection>

      <AdminSection title="함께하는 사람">
        <PeopleList people={studio.people} onChange={(people) => patch('studio', { people })} />
      </AdminSection>

      <AdminSection
        title="문의에서 고르는 답"
        description="한 줄에 하나씩 적어 주세요. 이미 받은 문의는 바뀌지 않아요."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label={form.budget.name} required>
            <Textarea rows={5} value={budgets} onChange={(event) => setBudgets(event.target.value)} />
          </TextField>
          <TextField label={form.timing.name} required>
            <Textarea rows={5} value={timings} onChange={(event) => setTimings(event.target.value)} />
          </TextField>
        </div>
      </AdminSection>

      <AdminSection title="맨 아래 문의 안내">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="큰 글씨" required>
            <Input
              value={contact.title}
              maxLength={30}
              onChange={(event) => patch('contact', { title: event.target.value })}
            />
          </TextField>
          <TextField label="작은 글씨" required>
            <Input
              value={contact.body}
              maxLength={80}
              onChange={(event) => patch('contact', { body: event.target.value })}
            />
          </TextField>
        </div>
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
