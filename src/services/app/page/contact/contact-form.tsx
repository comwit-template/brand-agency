'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { formatPhone, inquirySchema, siteCopy, type WorkView } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { frameButton, useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { Choices } from './choices'
import { FieldGroup } from './field-group'
import { PhotoPicker, type PickedPhoto } from './photo-picker'
import { PickedWork } from './picked-work'

const { form, consent } = siteCopy
/** 화면에 나오는 순서. 잘못 적은 첫 칸으로 옮겨 줄 때 쓴다. */
const ORDER = [
  'services',
  'budget',
  'timing',
  'company',
  'name',
  'phone',
  'email',
  'note',
  'agreed',
] as const
type Field = (typeof ORDER)[number]

const TEXT = [
  { name: 'company', autoComplete: 'organization', type: 'text', ...form.company },
  { name: 'name', autoComplete: 'name', type: 'text', ...form.name, placeholder: undefined },
  { name: 'phone', autoComplete: 'tel', type: 'tel', ...form.phone },
  { name: 'email', autoComplete: 'email', type: 'email', ...form.email },
] as const

const inputLook =
  'rounded-none border-0 border-b-[1.5px] border-ink bg-transparent px-0 text-[19px] shadow-none focus-visible:ring-0 focus-visible:border-b-[3px]'
/** 이름과 오류는 단추 묶음(FieldGroup)과 같은 크기로 맞춘다. */
const field =
  'gap-1! [&_label]:text-[19px] [&_label]:font-bold [&_p]:text-[15px] [&_p]:font-semibold'

const EMPTY = { budget: '', timing: '', company: '', name: '', phone: '', email: '', note: '' }

export function ContactForm({ from }: { from: WorkView | null }) {
  const { choices, studio } = useContent()
  const [work, setWork] = useState(from)
  const [services, setServices] = useState<string[]>([])
  const [answers, setAnswers] = useState(EMPTY)
  const [agreed, setAgreed] = useState(false)
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const inquiry = useInquiry((state) => ({
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  /** 답을 바꾸면 그 칸의 오류를 지운다. */
  const clear = (name: Field) => setErrors((current) => ({ ...current, [name]: undefined }))
  const answer = (name: keyof typeof EMPTY) => (value: string) => {
    setAnswers((current) => ({ ...current, [name]: value }))
    clear(name)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = inquirySchema.safeParse({
      ...answers,
      workId: work?.id ?? null,
      services,
      agreed,
    })
    if (parsed.success) {
      setErrors({})
      await inquiry.actions.send(
        parsed.data,
        photos.map((photo) => photo.file),
        work?.title ?? null,
      )
      return
    }
    const next: typeof errors = {}
    for (const issue of parsed.error.issues) next[issue.path[0] as Field] ??= issue.message
    setErrors(next)
    const first = ORDER.find((name) => next[name])
    const target = document.getElementById(`field-${first}`)
    target?.scrollIntoView({ block: 'center' })
    target
      ?.querySelector<HTMLElement>('input, textarea, button')
      ?.focus({ preventScroll: true })
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-14">
      {work ? <PickedWork work={work} onRemove={() => setWork(null)} /> : null}

      <FieldGroup
        name="services"
        label={form.services.label}
        hint={form.services.hint}
        error={errors.services}
      >
        <Choices
          options={studio.services.map(({ title }) => title)}
          picked={services}
          onPick={(name) => {
            setServices((current) =>
              current.includes(name) ? current.filter((one) => one !== name) : [...current, name],
            )
            clear('services')
          }}
        />
      </FieldGroup>

      <FieldGroup name="budget" label={form.budget.label} error={errors.budget}>
        <Choices options={choices.budgets} picked={[answers.budget]} onPick={answer('budget')} />
      </FieldGroup>

      <FieldGroup name="timing" label={form.timing.label} error={errors.timing}>
        <Choices options={choices.timings} picked={[answers.timing]} onPick={answer('timing')} />
      </FieldGroup>

      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {TEXT.map(({ name, label, placeholder, autoComplete, type }) => (
          <div key={name} id={`field-${name}`}>
            <TextField label={label} error={errors[name]} className={field}>
              <Input
                type={type}
                className={cn(inputLook, 'h-13')}
                value={answers[name]}
                placeholder={placeholder}
                autoComplete={autoComplete}
                onChange={({ target: { value } }) =>
                  answer(name)(name === 'phone' ? formatPhone(value) : value)
                }
              />
            </TextField>
          </div>
        ))}
      </div>

      <div id="field-note">
        <TextField label={form.note.label} error={errors.note} className={field}>
          <Textarea
            className={cn(inputLook, 'min-h-32 py-3')}
            value={answers.note}
            maxLength={1000}
            placeholder={form.note.placeholder}
            onChange={(event) => answer('note')(event.target.value)}
          />
        </TextField>
      </div>

      <FieldGroup name="photos" label={form.photos.label} hint={form.photos.hint}>
        <PhotoPicker photos={photos} onChange={setPhotos} />
      </FieldGroup>

      <div id="field-agreed">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[18px] font-bold">
          <Checkbox
            checked={agreed}
            onCheckedChange={(checked) => {
              setAgreed(checked === true)
              clear('agreed')
            }}
            className="size-6 rounded-none border-ink bg-white"
          />
          {sampleSite ? '미리보기 안내를 확인했습니다' : consent.label}
        </label>
        {errors.agreed ? (
          <p role="alert" className="mt-1 text-[15px] font-semibold text-destructive-strong">
            {sampleSite ? '미리보기 안내를 확인해 주세요.' : errors.agreed}
          </p>
        ) : null}
        {sampleSite ? (
          <p className="mt-2 text-[15px] text-mute">
            실제로 접수되지 않습니다. 작성 내용은 이 브라우저에만 저장하며 사진은 전송하지 않습니다.
          </p>
        ) : (
          <>
            <dl className="mt-3 grid gap-1 text-[15px] leading-relaxed text-mute">
              {consent.rows.map(([label, value]) => (
                <div key={label} className="flex gap-3">
                  <dt className="w-[5.6em] shrink-0 font-bold">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[15px] text-mute">{consent.note}</p>
          </>
        )}
      </div>

      <div>
        {inquiry.error ? (
          <p role="alert" className="mb-3 text-[16px] font-bold text-destructive-strong">
            {inquiry.error}
          </p>
        ) : null}
        <Button
          type="submit"
          variant="plain"
          size="none"
          disabled={inquiry.isSending}
          className={cn(frameButton(), 'h-16 w-full text-[19px]')}
        >
          {sampleSite
            ? inquiry.isSending ? '확인 중…' : form.preview
            : inquiry.isSending ? '보내는 중…' : form.submit}
        </Button>
      </div>
    </form>
  )
}
