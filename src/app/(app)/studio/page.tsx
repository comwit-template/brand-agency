import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import StudioPage from '@/services/app/page/studio'

export const metadata = buildMetadata({ title: siteCopy.label.studio, path: '/studio' })

export default function Page() {
  return <StudioPage />
}
