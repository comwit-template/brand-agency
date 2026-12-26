import type { ImageAsset } from '@/lib/image'
import type { SiteContent, WorkInput } from '@/lib/site'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 홈페이지이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 회사, 사람, 작업과 고객 브랜드는 모두 지어낸 예시이고 사진은 AI로 만들었다(docs/photos.md).
 */

/** `public/site/` 의 사진. 목록에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string, [width, height]: readonly [number, number]): ImageAsset => ({
  url: `/site/${name}.webp`,
  width,
  height,
  thumb: `/site/${name}-s.webp`,
})
const TALL = [1086, 1448] as const
const WIDE = [1448, 1086] as const
const CINEMA = [1672, 941] as const

export const content: SiteContent = {
  company: {
    name: 'NORTHROOM',
    phone: '010-0000-0000',
    email: 'hello@example.com',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    address: '서울특별시 ○○구 ○○로 00, 3층',
    hours: '평일 10:00 – 19:00',
  },
  hero: {
    title: 'NORTHROOM',
    body: '브랜드 이름을 짓고 로고부터 포장, 간판, 인쇄물까지 디자인합니다.',
  },
  studio: {
    title: '종이와 천에 직접 색을 맞춥니다.',
    body: '같은 파란색도 종이컵에 인쇄할 때와 천 가방에 찍을 때 다르게 보입니다. 노스룸은 북쪽 창가에서 소재별로 색을 비교하고, 실제 크기로 뽑은 시안을 나란히 놓고 로고와 글자의 크기를 조정합니다.',
    photo: photo('studio-room', CINEMA),
    photoTall: photo('studio-room-tall', TALL),
    photos: [
      { label: '벽에 붙인 시안', image: photo('studio-wall', TALL) },
      { label: '종이 고르기', image: photo('studio-table', WIDE) },
      { label: '북쪽 창', image: photo('studio-window', TALL) },
    ],
    services: [
      { title: '이름과 로고', body: '부르기 쉬운 이름을 찾고, 멀리서도 알아보는 로고를 그립니다.' },
      { title: '포장', body: '제품의 크기와 모양에 맞춰 상자, 봉투, 라벨을 디자인합니다.' },
      { title: '간판과 공간', body: '건물 외벽과 매장 안에서 간판이 보이는 거리에 맞춰 글자 크기와 위치를 정합니다.' },
      { title: '인쇄물', body: '메뉴판, 명함, 책자, 포스터의 종이와 인쇄 방법을 함께 고릅니다.' },
      { title: '웹사이트', body: '브랜드의 색과 서체를 바탕으로 PC와 휴대폰 화면을 디자인합니다.' },
    ],
    people: [],
  },
  choices: {
    budgets: ['500만 원 미만', '500 – 1,000만 원', '1,000 – 3,000만 원', '3,000만 원 초과', '미정'],
    timings: ['한 달 안에', '두세 달 안에', '반년 안에', '미정'],
  },
  contact: {
    title: '어떤 작업을 의뢰하시나요?',
    body: '필요한 디자인과 희망 일정을 알려주세요. 아직 예산이나 일정을 정하지 않았다면 ‘미정’을 선택해 주세요.',
  },
}

type Sample = Omit<WorkInput, 'fictional' | 'published' | 'cover' | 'coverTall' | 'drafts' | 'photos'> & {
  id: string
  cover: readonly [number, number]
  photos: [name: 'pack' | 'sign' | 'print', label: string, size: readonly [number, number]][]
}

/** 보이는 순서대로 적는다. 맨 앞 작업이 첫 화면에 걸린다. id 는 주소가 된다: /works/halfpour */
const samples: Sample[] = [
  {
    id: 'halfpour',
    title: 'Halfpour',
    field: '카페',
    summary: '파란 물결로 통일한 카페 컵과 원두 봉투',
    scope: ['이름과 로고', '포장', '간판', '인쇄물'],
    task: '컵과 원두 봉투, 간판에 각기 다른 디자인을 쓰던 카페입니다. 매장 밖에서도 같은 브랜드로 보이도록 공통 요소를 찾았습니다.',
    process: '커피를 반쯤 담은 컵에서 이름과 로고를 따왔습니다. 컵과 봉투의 아래쪽 절반을 파란색으로 채우고 물결의 높이와 기울기를 조정했습니다.',
    result: '컵과 원두 봉투를 나란히 놓으면 파란 물결이 이어집니다. 둥근 돌출 간판과 메뉴판, 포스터에도 같은 물결을 넣었습니다.',
    cover: TALL,
    photos: [
      ['pack', '컵과 원두 봉투', WIDE],
      ['sign', '모퉁이 간판', WIDE],
      ['print', '메뉴와 포스터', WIDE],
    ],
  },
  {
    id: 'granaro',
    title: 'Granaro',
    field: '식료품',
    summary: '낟알 무늬로 구분한 식료품 포장',
    scope: ['포장', '간판', '인쇄물'],
    task: '병과 캔, 종이봉투를 한 선반에 놓았을 때 같은 가게의 상품임을 알리면서 품목도 구분할 방법이 필요했습니다.',
    process: '낟알 모양의 기울기를 맞추고 토마토색, 올리브색, 크림색 중 두 가지를 골라 바탕과 무늬에 썼습니다.',
    result: '기름병과 통조림 캔, 곡물 봉투마다 색 조합을 달리했습니다. 포장지와 매장 차양에는 같은 무늬를 크게 넣었습니다.',
    cover: WIDE,
    photos: [
      ['print', '포장지', WIDE],
      ['pack', '통조림 캔 세 가지', TALL],
      ['sign', '가게 차양', TALL],
    ],
  },
  {
    id: 'papernoon',
    title: 'Papernoon',
    field: '서점',
    summary: '책장 모서리를 접은 듯한 서점 간판과 포장',
    scope: ['이름과 로고', '간판', '포장', '인쇄물'],
    task: '동네 서점의 간판부터 책갈피까지, 책 표지를 가리지 않으면서 서점을 알릴 작은 표식이 필요했습니다.',
    process: '읽던 페이지의 모서리를 접어 표시하는 습관에서 로고를 따왔습니다. 흰 종이를 접는 각도를 바꿔 가며 노란 삼각형의 크기를 정했습니다.',
    result: '건물과 가방의 모서리에 노란 삼각형을 하나씩 넣었습니다. 선물 포장과 책갈피에도 같은 각도로 노란색을 배치했습니다.',
    cover: TALL,
    photos: [
      ['sign', '건물 앞모습', WIDE],
      ['pack', '선물 포장과 가방', WIDE],
      ['print', '책갈피', TALL],
    ],
  },
  {
    id: 'loam',
    title: 'Loam',
    field: '호텔',
    summary: '흙빛 네 가지로 맞춘 호텔 간판과 객실 용품',
    scope: ['이름과 로고', '간판', '객실 용품', '인쇄물'],
    task: '이름이나 로고를 크게 넣지 않고도 호텔 입구에서 객실까지 같은 인상을 주는 디자인이 필요했습니다.',
    process: '흙과 점토에서 네 가지 색을 고르고, 종이를 손으로 찢어 지층처럼 겹쳤습니다. 색 순서는 고정하고 물건의 비율에 맞춰 각 층의 두께를 바꿨습니다.',
    result: '입구 간판과 객실의 담요, 세면용품 용기, 문고리 표지에 같은 순서로 네 가지 색을 넣었습니다.',
    cover: WIDE,
    photos: [
      ['pack', '세면용품 용기', WIDE],
      ['sign', '흙벽 간판', TALL],
      ['print', '문고리 표지', TALL],
    ],
  },
  {
    id: 'planke',
    title: 'Planke',
    field: '가구',
    summary: '가구 이음새를 확대한 배송 상자와 간판',
    scope: ['포장', '간판', '설명서'],
    task: '조립 가구를 받는 사람이 상자를 열기 전에도 가구의 조립 방식을 짐작할 수 있도록 포장에 제품의 특징을 담았습니다.',
    process: '나무가 맞물리는 부분을 초록색 도형으로 단순화했습니다. 상자 크기에 맞춰 도형의 폭과 간격을 조정했습니다.',
    result: '배송 상자와 작업장 외벽에 같은 이음새 무늬를 넣었습니다. 설명서에는 부품을 끼우는 순서를 그림으로 표시했습니다.',
    cover: WIDE,
    photos: [
      ['sign', '작업장 벽', WIDE],
      ['pack', '쌓아 둔 상자', TALL],
      ['print', '글 없는 설명서', TALL],
    ],
  },
  {
    id: 'slowlight',
    title: 'Slow Light',
    field: '전시',
    summary: '노을빛을 담은 전시 포스터와 입장권',
    scope: ['포스터', '현수막', '책자와 입장권'],
    task: '작품 사진을 먼저 공개하지 않고도 저녁 빛을 주제로 한 전시의 분위기를 전할 포스터가 필요했습니다.',
    process: '젖은 종이에 물감을 떨어뜨려 주황색과 보라색이 섞이는 과정을 기록했습니다. 번진 색을 원 안에 담아 해 질 녘의 빛을 표현했습니다.',
    result: '세 폭의 현수막과 네 장의 입장권을 나란히 놓으면 하나의 원이 보입니다. 포스터와 전시 책자에는 원 전체를 담았습니다.',
    cover: CINEMA,
    photos: [
      ['print', '책자와 입장권', WIDE],
      ['sign', '건물 현수막', TALL],
      ['pack', '포스터 통과 가방', TALL],
    ],
  },
  {
    id: 'muel',
    title: 'Muel',
    field: '화장품',
    summary: '조약돌 모양의 화장품 용기와 패키지',
    scope: ['이름과 로고', '용기', '포장', '매장'],
    task: '무향 기초 화장품의 부드러운 인상을 용기의 형태와 색으로 표현하는 작업입니다.',
    process: '조약돌의 윤곽을 따라 그려 좌우가 조금씩 다른 곡선을 병과 뚜껑에 적용했습니다. 색은 옅은 장미색과 짙은 자주색으로 정했습니다.',
    result: '용기의 곡선을 상자의 창과 매장 간판에 반복했습니다. 안내 책자에는 같은 윤곽을 자주색으로 인쇄했습니다.',
    cover: TALL,
    photos: [
      ['pack', '상자와 크림', WIDE],
      ['sign', '매장 벽', WIDE],
      ['print', '안내 책자', TALL],
    ],
  },
  {
    id: 'tonewell',
    title: 'Tonewell',
    field: '악기',
    summary: '기타 울림구멍에서 따온 포장과 포스터',
    scope: ['포장', '간판', '포스터'],
    task: '수제 기타 공방의 작은 기타 줄 포장부터 큰 공연 포스터까지 두루 쓸 수 있는 무늬가 필요했습니다.',
    process: '기타의 울림구멍을 중심으로 반지름이 다른 원을 그렸습니다. 검은 선 사이에 주홍색 선을 한 줄 넣었습니다.',
    result: '악기 상자와 기타 줄 포장, 공연 포스터마다 원의 다른 부분을 잘라 썼습니다. 공방 유리창에는 곡선을 따라 바깥이 보이도록 선만 붙였습니다.',
    cover: TALL,
    photos: [
      ['pack', '기타 줄 포장', WIDE],
      ['sign', '공방 창문', TALL],
      ['print', '공연 포스터', WIDE],
    ],
  },
]

export const works: (WorkInput & { id: string })[] = samples.map(({ id, cover, photos, ...work }) => ({
  ...work,
  id,
  cover: photo(`${id}-cover`, cover),
  coverTall: cover === TALL ? null : photo(`${id}-cover-tall`, TALL),
  drafts: [{ label: '책상 위의 시안', image: photo(`${id}-draft`, TALL) }],
  photos: photos.map(([name, label, size]) => ({ label, image: photo(`${id}-${name}`, size) })),
  fictional: true,
  published: true,
}))
