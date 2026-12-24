import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import WorksPage from '../../../src/services/app/page/works'
import { work } from '../../mocks/api/app-work'

const [, second] = sampleData.works
const meta = {
  id: 'app-works',
  title: '사용자/작업',
  component: WorksPage,
  parameters: { nextjs: { navigation: { pathname: '/works' } } },
} satisfies Meta<typeof WorksPage>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '사진으로 보기' }
export const Names: Story = {
  name: '이름으로 보기',
  parameters: { nextjs: { navigation: { pathname: '/works', query: { view: 'name' } } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.hover(await canvas.findByRole('link', { name: second.title }))
    await expect(await canvas.findByText(second.summary)).toBeVisible()
  },
}
export const Loading: Story = {
  name: '불러오는 중',
  beforeEach: () => {
    work.findAll.mockImplementationOnce(() => new Promise(() => {}))
  },
}
export const Empty: Story = {
  name: '작업 없음',
  beforeEach: () => {
    work.findAll.mockResolvedValueOnce({ items: [], total: 0, page: 1, limit: 24, totalPages: 0 })
  },
}
