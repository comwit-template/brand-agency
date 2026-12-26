/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 회사 정보, 작업, 문의에서 고르는 답처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  /** 메뉴 이름. 영어는 여기와 이름에만 쓴다. */
  nav: { works: 'Works', studio: 'Studio', contact: 'Contact' },
  /** 탭 이름과 관리자에 쓰는 우리말. */
  label: { works: '작업', studio: '스튜디오', contact: '프로젝트 문의' },
  work: {
    views: { photo: '사진', name: '이름' },
    task: '과제',
    process: '과정',
    result: '결과물',
    /** 지어낸 견본 작업에 붙는 말. 관리자에서 작업마다 끈다. */
    fictional: '가상 브랜드',
    fictionalNote: '가상 브랜드 프로젝트',
  },
  form: {
    services: { label: '작업 범위', name: '작업 범위', hint: '복수 선택 가능' },
    budget: { label: '예상 예산', name: '예상 예산' },
    timing: { label: '희망 일정', name: '희망 일정' },
    company: { label: '회사나 브랜드 이름', placeholder: '아직 없으면 “미정”이라고 적어 주세요' },
    name: { label: '이름' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
    email: { label: '이메일 (선택)', placeholder: 'name@example.com' },
    note: {
      label: '의뢰 내용 (선택)',
      placeholder: '브랜드 소개와 디자인에서 중요하게 생각하는 점을 적어주세요.',
    },
    photos: { label: '참고 사진 (선택)', name: '사진', hint: '최대 5장' },
    work: { label: '참고 작업' },
    submit: '문의 보내기',
    preview: '작성 내용 확인하기',
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 회사의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집과 이용에 동의합니다',
    rows: [
      ['수집 항목', '이름, 연락처, 이메일, 회사 이름, 적어 주신 글과 사진'],
      ['이용 목적', '프로젝트 상담과 답장'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의를 원하지 않으시면 전화로 문의해 주세요.',
  },
} as const
