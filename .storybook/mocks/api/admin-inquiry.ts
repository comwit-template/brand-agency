import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import type { InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

const { choices, studio } = sampleData.content
const [first, second, third, fourth] = sampleData.works
/** 스토리에서 여는 첫 문의. */
export const FIRST_COMPANY = '소금집 준비 중'

// 연락처와 회사 이름은 모두 지어낸 자리표시다.
const row = (
  id: string,
  status: InquiryStatus,
  [company, name]: [string, string],
  [services, budget, timing]: [number[], number, number],
  [createdLabel, createdAtLabel]: [string, string],
  more: Partial<InquiryItem> = {},
): InquiryItem => ({
  id, status, company, name, createdLabel, createdAtLabel,
  services: services.map((at) => (studio.services[at] ?? studio.services[0]).title),
  budget: choices.budgets[budget] ?? choices.budgets[0],
  timing: choices.timings[timing] ?? choices.timings[0],
  phone: '010-0000-0000', email: 'name@example.com', note: '', workTitle: null, photos: [], ...more,
})
const samples = (): InquiryItem[] => [
  row('1', 'new', [FIRST_COMPANY, '김하늘'], [[0, 1, 2], 2, 1], ['12분 전', '2026. 12. 24. 10:18'], {
    workTitle: first.title,
    photos: first.photos.slice(0, 2).map((photo) => photo.image),
    note: '구운 소금을 파는 작은 가게를 준비하고 있어요. 병과 상자, 간판이 한 가게처럼 보였으면 좋겠어요.',
  }),
  row('2', 'new', ['미정', '이도윤'], [[0, 4], 4, 3], ['2시간 전', '2026. 12. 24. 08:31'], { email: '' }),
  row('3', 'new', ['들판식당', '박서진'], [[2, 3], 1, 0], ['어제', '2026. 12. 23. 19:02'], { workTitle: second.title }),
  row('4', 'talking', ['모서리책방', '최유나'], [[0, 2, 3], 2, 1], ['어제', '2026. 12. 23. 11:40'], {
    workTitle: third.title,
    photos: third.photos.slice(0, 1).map((photo) => photo.image),
  }),
  row('5', 'talking', ['고요한방', '정민재'], [[0, 1, 2, 3], 3, 2], ['3일 전', '2026. 12. 21. 15:27'], { workTitle: fourth.title }),
  row('6', 'done', ['오후공방', '강예린'], [[1], 0, 0], ['1주 전', '2026. 12. 16. 14:05']),
  row('7', 'done', ['바람자전거', '윤태호'], [[0, 4], 2, 1], ['2주 전', '2026. 12. 9. 09:52']),
]
let rows = samples()

export const inquiry = {
  findAll: fn<AdminInquiryAPI['findAll']>(),
  setStatus: fn<AdminInquiryAPI['setStatus']>(),
  remove: fn<AdminInquiryAPI['remove']>(),
} satisfies AdminInquiryAPI

export function resetInquiries(initial = samples()) {
  rows = initial
  const count = (status: InquiryStatus) => rows.filter((item) => item.status === status).length
  inquiry.findAll.mockReset().mockImplementation(async ({ status }, { page, limit }) => {
    const items = rows.filter((item) => !status || item.status === status)
    return {
      items: structuredClone(items), total: items.length, page, limit,
      totalPages: Math.ceil(items.length / limit),
      counts: { new: count('new'), talking: count('talking'), done: count('done') },
    }
  })
  inquiry.setStatus.mockReset().mockImplementation(async (id, status) => {
    rows = rows.map((item) => (item.id === id ? { ...item, status } : item))
  })
  inquiry.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
