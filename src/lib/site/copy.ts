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
    fictional: '가상 견본',
    fictionalNote: '실제 고객이 아닌 가상의 브랜드로 만든 견본 작업이에요.',
  },
  form: {
    services: { label: '무엇이 필요하세요?', name: '필요한 일', hint: '여러 개 고를 수 있어요.' },
    budget: { label: '생각하시는 예산이 있나요?', name: '예산' },
    timing: { label: '언제 필요하세요?', name: '시기' },
    company: { label: '회사나 브랜드 이름', placeholder: '아직 없으면 “미정”이라고 적어 주세요' },
    name: { label: '이름' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
    email: { label: '이메일 (선택)', placeholder: 'name@example.com' },
    note: {
      label: '프로젝트 이야기 (선택)',
      placeholder: '무엇을 파는 곳인지, 지금 무엇이 아쉬운지 편하게 적어 주세요.',
    },
    photos: { label: '참고할 사진 (선택)', name: '사진', hint: '5장까지 올릴 수 있어요.' },
    work: { label: '보고 온 작업' },
    submit: '문의 보내기',
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 회사의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집과 이용에 동의합니다',
    rows: [
      ['모으는 정보', '이름, 연락처, 이메일, 회사 이름, 적어 주신 글과 사진'],
      ['쓰는 곳', '프로젝트 상담과 답장'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의하지 않으셔도 됩니다. 그때는 전화로 문의해 주세요.',
  },
} as const
