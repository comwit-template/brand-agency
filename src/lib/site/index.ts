import { z } from 'zod'

export { siteCopy } from './copy'

/** 고객 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 쓸 수 있어요.`)
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 쓸 수 있어요.`)
const link = z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.')

export const photoSchema = z.object({
  url: link,
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: link.optional(),
})
const named = z.object({ label: line(20), image: photoSchema })

/** 하나만 고르는 답들. 같은 답이 두 번 있으면 어느 것을 눌렀는지 알 수 없다. */
const unique = (list: string[]) => new Set(list).size === list.length
const options = z
  .array(line(16))
  .min(1, '고를 답을 하나 이상 적어 주세요.')
  .max(10, '답은 10개까지 넣을 수 있어요.')
  .refine(unique, '같은 답이 두 번 있어요.')

export const siteContentSchema = z.object({
  company: z.object({
    name: line(20),
    phone: line(20).regex(/^[0-9-]+$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
    email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.')]),
    owner: line(20),
    businessNumber: line(20),
    address: line(100),
    /** 비우면 화면에 나오지 않는다. */
    hours: optional(40),
  }),
  hero: z.object({
    /** 벽을 가로질러 화면 밖까지 나가는 글자. */
    title: line(20),
    /** 그 아래 한 문장. */
    body: line(80),
  }),
  studio: z.object({
    title: line(60),
    body: line(500),
    photo: photoSchema,
    /** 휴대폰에서 대신 쓰는 세로 사진. 없으면 위의 사진을 그대로 쓴다. */
    photoTall: photoSchema.nullable(),
    photos: z.array(named).max(4),
    /** 하는 일. 문의에서 고르는 답으로도 쓴다. */
    services: z
      .array(z.object({ title: line(16), body: line(120) }))
      .min(1, '하는 일을 하나 이상 적어 주세요.')
      .max(8)
      .refine((list) => unique(list.map(({ title }) => title)), '같은 이름의 일이 두 번 있어요.'),
    people: z.array(z.object({ name: line(20), role: line(24), image: photoSchema })).max(12),
  }),
  /** 문의에서 하나만 고르는 답. */
  choices: z.object({ budgets: options, timings: options }),
  contact: z.object({ title: line(30), body: line(80) }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const workId = z.string().regex(/^[a-z0-9-]{1,40}$/)
export const workSchema = z.object({
  title: line(24),
  /** 카페, 서점 같은 분야. */
  field: line(12),
  summary: line(80),
  /** 만든 것. 이름과 로고, 포장, 간판 */
  scope: z.array(line(16)).min(1, '만든 것을 하나 이상 적어 주세요.').max(8),
  /** 상세의 세 묶음. */
  task: line(500),
  process: line(500),
  result: line(500),
  /** 홈과 목록에 걸리는 대표 사진. */
  cover: photoSchema,
  /** 대표 사진이 가로일 때 휴대폰에서 대신 쓰는 세로 사진. 없으면 대표 사진을 그대로 쓴다. */
  coverTall: photoSchema.nullable(),
  /** 과정에 함께 두는 사진. */
  drafts: z.array(named).max(4),
  /** 결과물 사진. */
  photos: z.array(named).min(1, '결과물 사진을 한 장은 넣어 주세요.').max(12),
  /** 실제 고객이 아닌 지어낸 견본이면 화면에 그렇게 적는다. */
  fictional: z.boolean(),
  published: z.boolean(),
})
export type WorkInput = z.infer<typeof workSchema>
export type WorkView = WorkInput & { id: string }

/** 홈, 목록, 상세의 다음 작업이 같은 목록을 쓴다. */
export const WORKS_PER_PAGE = 24
/** 홈에서 차례로 커지는 작업 수. */
export const HOME_WORKS = 6
export const firstWorks = { page: 1, limit: WORKS_PER_PAGE }

export const PHOTO_LIMIT = 5
export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 숫자만 남기고 전화번호 모양으로 만든다. */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  const head = digits.startsWith('02') ? 2 : 3
  if (digits.length <= head) return digits
  const middle = digits.length - head > 7 ? 4 : 3
  return [digits.slice(0, head), digits.slice(head, head + middle), digits.slice(head + middle)]
    .filter(Boolean)
    .join('-')
}

/** 고를 수 있는 답인지는 서버가 저장된 내용과 다시 비교한다. */
export const inquirySchema = z.object({
  /** 보고 마음에 들어 한 작업. */
  workId: workId.nullable(),
  services: z.array(z.string().trim().min(1).max(16)).min(1, '작업 범위를 하나 이상 선택해 주세요.').max(8),
  budget: z.string().trim().min(1, '예상 예산을 선택해 주세요.').max(16),
  timing: z.string().trim().min(1, '희망 일정을 선택해 주세요.').max(16),
  company: z
    .string()
    .trim()
    .min(1, '회사나 브랜드 이름을 적어 주세요.')
    .max(40, '40자까지 쓸 수 있어요.'),
  name: z.string().trim().min(1, '이름을 적어 주세요.').max(20, '20자까지 쓸 수 있어요.'),
  phone: z
    .string()
    .transform(formatPhone)
    .pipe(z.string().regex(/^0\d{1,2}-\d{3,4}-\d{4}$/, '연락받을 번호를 확인해 주세요.')),
  email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.').max(100)]),
  note: optional(1000),
  agreed: z.literal(true, '개인정보 수집과 이용에 동의해 주세요.'),
})
export type InquiryInput = z.infer<typeof inquirySchema>

export const inquiryStatuses = { new: '새 문의', talking: '상담 중', done: '완료' } as const
export type InquiryStatus = keyof typeof inquiryStatuses
