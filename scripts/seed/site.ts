import 'server-only'
import type { ImageAsset } from '../../src/lib/image'
import type { SiteContent } from '../../src/lib/site'
import { sampleData } from '../../src/lib/sample-site'
import { siteRepository, workRepository } from '../../src/server/repository'

const { content, works } = sampleData

/** 견본이 쓰는 사진. 키는 `/site/loam-cover.webp` 같은 화면 주소, 값은 파일 위치다. */
export function samplePhotos(): Record<string, string> {
  const images = [
    content.studio.photo,
    ...(content.studio.photoTall ? [content.studio.photoTall] : []),
    ...[...content.studio.photos, ...content.studio.people].map(({ image }) => image),
    ...works.flatMap((work) => [
      work.cover,
      ...(work.coverTall ? [work.coverTall] : []),
      ...[...work.drafts, ...work.photos].map(({ image }) => image),
    ]),
  ]
  return Object.fromEntries(images.map(({ url }) => [url, `public${url}`]))
}

/**
 * 견본 회사 정보, 화면, 작업을 DB로 옮긴다. 중간에 멈춰도 다시 실행하면 없는 것만 채운다.
 * 관리자가 고친 내용은 덮지 않고, 지운 작업을 되살리지 않는다.
 */
export async function seedSite(photos: Record<string, ImageAsset>) {
  const uploaded = <T extends { image: ImageAsset }>(item: T): T => ({
    ...item,
    image: photos[item.image.url],
  })

  let added = 0
  for (const [index, { id, ...work }] of works.entries()) {
    if (await workRepository.exists(id)) continue
    await workRepository.create(
      {
        ...work,
        cover: photos[work.cover.url],
        coverTall: work.coverTall && photos[work.coverTall.url],
        drafts: work.drafts.map(uploaded),
        photos: work.photos.map(uploaded),
      },
      id,
      index,
    )
    added += 1
  }

  const siteKept = (await siteRepository.find()) !== null
  if (!siteKept)
    await siteRepository.save({
      ...content,
      studio: {
        ...content.studio,
        photo: photos[content.studio.photo.url],
        photoTall: content.studio.photoTall && photos[content.studio.photoTall.url],
        photos: content.studio.photos.map(uploaded),
        people: content.studio.people.map(uploaded),
      },
    } satisfies SiteContent)
  return { added, siteKept }
}
