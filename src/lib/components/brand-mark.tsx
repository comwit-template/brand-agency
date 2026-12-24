/** 이름의 첫 글자. 색은 글자색을 따른다. 탭 아이콘과 공유 이미지도 이 모양을 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 32" aria-hidden="true" className={className}>
      <path fill="currentColor" d="M0 32V0h9.4l11.8 17.6V0H30v32h-9.3L8.8 14.2V32z" />
    </svg>
  )
}
