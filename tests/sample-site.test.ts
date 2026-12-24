import { readFileSync } from 'node:fs'
import sharp from 'sharp'
import { expect, it } from 'vitest'
import { sampleData } from '@/lib/sample-site'
import { formatPhone, inquirySchema, siteContentSchema, workId, workSchema } from '@/lib/site'
import { SETUP_PROMPT } from '@/lib/setup-prompt'

const { content, works } = sampleData
const { studio } = content

it('견본은 관리자 입력 한도를 지키고, 사진 파일의 비율이 적어 둔 크기와 같다', async () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  const images = [
    studio.photo,
    studio.photoTall,
    ...[...studio.photos, ...studio.people].map(({ image }) => image),
  ]
  for (const { id, ...work } of works) {
    expect(workId.safeParse(id).success, id).toBe(true)
    expect(workSchema.parse(work)).toEqual(work)
    images.push(work.cover, work.coverTall)
    images.push(...[...work.drafts, ...work.photos].map(({ image }) => image))
  }
  for (const image of images) {
    if (!image) continue
    const { width, height } = await sharp(`public${image.url}`).metadata()
    expect({ width, height }, image.url).toEqual({ width: image.width, height: image.height })
    const small = await sharp(`public${image.thumb}`).metadata()
    expect(small.width! / small.height!, image.thumb).toBeCloseTo(width! / height!, 2)
  }
  expect(new Set(works.map((work) => work.id)).size).toBe(works.length)
})

it('가로로 넓은 큰 사진에는 휴대폰에서 쓸 세로 사진이 있다', () => {
  for (const { id, cover, coverTall } of works) {
    const phone = coverTall ?? cover
    expect(phone.height, id).toBeGreaterThan(phone.width)
  }
})

it('지어낸 작업에는 견본이라고 적는다', () => {
  // 견본 상호와 연락처를 그대로 쓰는 동안에는 작업도 견본이다. 실제 회사로 바꾸면 이 검사는 지나간다.
  if (content.company.name !== 'NORTHROOM') return
  expect(works.every((work) => work.fictional)).toBe(true)
  expect(content.company.phone).toBe('010-0000-0000')
  expect(content.company.businessNumber).toBe('000-00-00000')
})

it('관리자가 적은 답이 비거나 겹치면 저장하지 않는다', () => {
  const save = (change: Partial<typeof content.choices>) =>
    siteContentSchema.safeParse({ ...content, choices: { ...content.choices, ...change } }).success
  expect(save({})).toBe(true)
  expect(save({ budgets: [] })).toBe(false)
  expect(save({ timings: ['봄', '봄'] })).toBe(false)
  const [service] = studio.services
  const services = [service, service]
  expect(siteContentSchema.safeParse({ ...content, studio: { ...studio, services } }).success).toBe(
    false,
  )
})

it('세팅 프롬프트가 어디서나 줄까지 같고, 빈칸이 5~8줄이다', () => {
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
  const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':'))
  expect(blanks.length).toBeGreaterThanOrEqual(5)
  expect(blanks.length).toBeLessThanOrEqual(8)
  expect(readFileSync('README.md', 'utf8')).toContain(SETUP_PROMPT)
  const quoted = readFileSync('AGENTS.md', 'utf8').replaceAll(/^ *> ?/gm, '')
  expect(quoted).toContain(SETUP_PROMPT)
})

it('전화번호를 읽기 좋은 모양으로 바꾼다', () => {
  expect(formatPhone('01012345678')).toBe('010-1234-5678')
  expect(formatPhone('0212345678')).toBe('02-1234-5678')
  expect(formatPhone('021234567')).toBe('02-123-4567')
  expect(formatPhone('010-1234-56789')).toBe('010-1234-5678')
  expect(formatPhone('0101')).toBe('010-1')
  const parsed = inquirySchema.safeParse({
    workId: null,
    services: [studio.services[0].title],
    budget: content.choices.budgets[0],
    timing: content.choices.timings[0],
    company: '미정',
    name: '홍길동',
    phone: '01000000000',
    email: '',
    note: '',
    agreed: true,
  })
  expect(parsed.data?.phone).toBe('010-0000-0000')
})
