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
    body: '브랜드의 이름과 포장, 간판, 인쇄물을 한 벌로 디자인합니다.',
  },
  studio: {
    title: '북쪽 창 아래에서 색을 봅니다.',
    body: '북쪽으로 난 창에는 해가 바로 들지 않아 하루 종일 빛이 고릅니다. 노스룸은 그 창 아래 긴 책상 하나를 두고 종이와 잉크, 천을 직접 만져 보며 일합니다. 화면에서 끝내지 않고, 손에 잡히는 크기로 뽑아 벽에 붙여 두고 며칠을 봅니다.',
    photo: photo('studio-room', CINEMA),
    photoTall: photo('studio-room-tall', TALL),
    photos: [
      { label: '벽에 붙인 시안', image: photo('studio-wall', TALL) },
      { label: '종이 고르기', image: photo('studio-table', WIDE) },
      { label: '북쪽 창', image: photo('studio-window', TALL) },
    ],
    services: [
      { title: '이름과 로고', body: '부르기 쉬운 이름을 찾고, 멀리서도 알아보는 로고를 그립니다.' },
      { title: '포장', body: '상자와 봉투, 라벨까지 손에 쥐었을 때의 느낌을 먼저 정합니다.' },
      { title: '간판과 공간', body: '거리에서 처음 보이는 모습과 문을 연 뒤의 모습을 이어 줍니다.' },
      { title: '인쇄물', body: '메뉴판, 명함, 책자, 포스터의 종이와 인쇄 방법을 함께 고릅니다.' },
      { title: '웹사이트', body: '인쇄물에서 정한 색과 글자를 화면에서도 똑같이 씁니다.' },
    ],
    people: [
      { name: '윤서경', role: '대표, 크리에이티브 디렉터', image: photo('people-one', TALL) },
      { name: '백도현', role: '브랜드 디자이너', image: photo('people-two', TALL) },
      { name: '한지유', role: '패키지 디자이너', image: photo('people-three', TALL) },
      { name: '오태석', role: '공간 디자이너', image: photo('people-four', TALL) },
      { name: '류건', role: '프로젝트 매니저', image: photo('people-five', TALL) },
    ],
  },
  choices: {
    budgets: ['500만 원 아래', '500 – 1,000만 원', '1,000 – 3,000만 원', '3,000만 원 위', '아직 몰라요'],
    timings: ['한 달 안에', '두세 달 안에', '반년 안에', '아직 몰라요'],
  },
  contact: {
    title: '어떤 브랜드를 만들고 계세요?',
    body: '이름이 아직 없어도 괜찮아요. 무엇을 파는 곳인지만 들려주세요.',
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
    summary: '무엇이든 절반만 채우는 카페',
    scope: ['이름과 로고', '포장', '간판', '인쇄물'],
    task: '커피를 천천히 내리는 작은 카페입니다. 컵과 봉투, 간판이 따로 만들어져 한 가게처럼 보이지 않는 것이 아쉬웠습니다.',
    process:
      '반쯤 내린 커피를 그대로 그림으로 옮겼습니다. 물감으로 물높이를 여러 번 바꿔 보다가, 모든 물건을 딱 절반까지만 채우기로 했습니다.',
    result:
      '컵을 나란히 놓으면 파란 물결이 한 줄로 이어집니다. 로고를 따로 넣지 않아도 멀리서 어느 가게 봉투인지 알아볼 수 있습니다.',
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
    summary: '낟알 무늬로 묶은 곡물과 기름',
    scope: ['포장', '간판', '인쇄물'],
    task: '콩과 곡물, 통조림, 기름을 함께 파는 식료품점입니다. 상품마다 크기와 재료가 달라 선반이 어수선했습니다.',
    process:
      '진짜 낟알을 책상에 늘어놓고 가장 고르게 보이는 기울기를 찾았습니다. 색은 토마토, 올리브, 크림 세 가지로 줄이고 상품마다 두 가지만 씁니다.',
    result:
      '병과 깡통, 종이봉투를 어떻게 섞어 놓아도 한 줄로 어울립니다. 새 상품이 늘면 색 두 개만 고르면 됩니다.',
    cover: WIDE,
    photos: [
      ['print', '포장지', WIDE],
      ['pack', '깡통 세 가지', TALL],
      ['sign', '가게 차양', TALL],
    ],
  },
  {
    id: 'papernoon',
    title: 'Papernoon',
    field: '서점',
    summary: '한쪽 귀퉁이를 접어 둔 서점',
    scope: ['이름과 로고', '간판', '포장', '인쇄물'],
    task: '점심에 문을 여는 동네 서점입니다. 책이 주인공인 가게라 눈에 띄되 책보다 앞서지 않는 표시가 필요했습니다.',
    process:
      '읽던 자리를 접어 두는 버릇에서 시작했습니다. 흰 종이의 귀퉁이를 여러 비율로 접어 보고, 뒷면에 노란색을 칠했습니다.',
    result:
      '건물 모서리, 가방, 책갈피에 같은 삼각형이 하나씩 있습니다. 나머지는 비워 두어 책 표지가 먼저 보입니다.',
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
    summary: '땅의 층을 쌓아 만든 작은 호텔',
    scope: ['이름과 로고', '간판', '객실 물건', '인쇄물'],
    task: '객실이 많지 않은 조용한 호텔입니다. 방 안에 글자가 적힌 물건을 두고 싶지 않다고 했습니다.',
    process:
      '흙과 점토를 접시에 덜어 색을 옮기고, 종이를 손으로 찢어 층을 쌓았습니다. 네 가지 색의 순서만 지키고 두께는 물건마다 다르게 했습니다.',
    result:
      '담요와 도자기 병, 문고리 걸이까지 같은 순서로 색이 쌓입니다. 글자가 없어도 이 호텔의 물건이라는 것을 알 수 있습니다.',
    cover: WIDE,
    photos: [
      ['pack', '세면대 병', WIDE],
      ['sign', '흙벽 간판', TALL],
      ['print', '문고리 걸이', TALL],
    ],
  },
  {
    id: 'planke',
    title: 'Planke',
    field: '가구',
    summary: '상자부터 맞물리는 조립 가구',
    scope: ['포장', '간판', '설명서'],
    task: '납작한 상자에 담아 보내는 조립 가구입니다. 배송 상자가 가장 큰 광고판인데 갈색 상자로만 나가고 있었습니다.',
    process:
      '나무를 맞물리는 이음새를 그대로 확대했습니다. 초록 종이를 세 가지 크기로 잘라 상자 모형에 붙이며 잘려도 알아보는 크기를 찾았습니다.',
    result:
      '창고에 상자를 쌓으면 무늬가 이어집니다. 설명서는 글 없이 그림만으로 만들어 어느 나라에서도 조립할 수 있습니다.',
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
    summary: '해가 지는 속도로 바뀌는 전시',
    scope: ['포스터', '현수막', '책자와 표'],
    task: '저녁 빛을 다루는 전시입니다. 작품 사진을 미리 보여 주지 않고 분위기만 알리고 싶다고 했습니다.',
    process:
      '젖은 종이에 물감을 떨어뜨려 번지는 모습을 시간마다 기록했습니다. 그중 주황에서 보라로 넘어가는 동그라미만 남겼습니다.',
    result:
      '현수막 석 장과 입장표 넉 장이 해 질 녘처럼 이어집니다. 전시장에 가까워질수록 해가 조금씩 내려갑니다.',
    cover: CINEMA,
    photos: [
      ['print', '책자와 입장표', WIDE],
      ['sign', '건물 현수막', TALL],
      ['pack', '포스터 통과 가방', TALL],
    ],
  },
  {
    id: 'muel',
    title: 'Muel',
    field: '화장품',
    summary: '물가의 조약돌을 닮은 병',
    scope: ['이름과 로고', '용기', '포장', '매장'],
    task: '향이 없는 기초 화장품입니다. 성분 이야기를 길게 적기보다 손에 쥐었을 때 순하다고 느끼게 하고 싶어 했습니다.',
    process:
      '강가에서 주운 조약돌을 종이에 대고 윤곽을 그렸습니다. 좌우가 조금 다른 모양이 손에 더 잘 잡혀 그대로 병과 뚜껑으로 옮겼습니다.',
    result:
      '병과 상자의 창, 매장 벽의 간판이 모두 같은 조약돌입니다. 색은 옅은 장미색과 짙은 자주색 두 가지만 씁니다.',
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
    summary: '소리가 퍼지는 모양의 현악기 공방',
    scope: ['포장', '간판', '포스터'],
    task: '기타를 손으로 만드는 공방입니다. 악기는 오래 쓰는 물건이라 유행을 타지 않는 모습을 바랐습니다.',
    process:
      '컴퍼스로 울림구멍의 원을 계속 넓혀 그렸습니다. 검은 선 사이에 주홍색 한 줄만 남겨 공방에서 만든 표시로 삼았습니다.',
    result:
      '악기 상자와 줄 상자, 거리의 포스터를 모으면 하나의 큰 원이 됩니다. 공방 창문에는 그 원의 한 귀퉁이만 붙였습니다.',
    cover: TALL,
    photos: [
      ['pack', '줄 상자', WIDE],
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
