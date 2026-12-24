import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/studio'

const meta = {
  id: 'app-studio',
  title: '사용자/스튜디오',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/studio' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
