import '@testing-library/jest-dom'
import { theme } from '@/styles/theme'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import UserSettingsPage from '../page'

const mockRouter = { push: jest.fn(), replace: jest.fn() }

jest.mock('next/navigation', () => ({ useRouter: () => mockRouter }))
jest.mock('@/components/CenteredLayout', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))
jest.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    auth: { getUser: () => Promise.resolve({ data: { user: { id: 'user-1' } } }) },
  }),
}))

const mockFetch = jest.fn()
const originalFetch = global.fetch

async function submitWith(patchResult: object) {
  mockFetch
    .mockResolvedValueOnce({ json: async () => ({ success: true, data: { display_name: 'kim' } }) })
    .mockResolvedValueOnce({ json: async () => patchResult })
  render(
    <ThemeProvider theme={theme}>
      <UserSettingsPage />
    </ThemeProvider>
  )
  fireEvent.click(await screen.findByRole('button', { name: '저장' }))
}

describe('UserSettingsPage 저장', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockFetch.mockReset()
    global.fetch = mockFetch
  })
  afterAll(() => {
    global.fetch = originalFetch
  })

  it('실패하면 에러를 보여주고 페이지를 떠나지 않는다', async () => {
    await submitWith({ success: false, error: '저장 실패' })
    expect(await screen.findByText('저장 실패')).toBeInTheDocument()
    expect(mockRouter.push).not.toHaveBeenCalled()
  })

  it('성공하면 홈으로 이동한다', async () => {
    await submitWith({ success: true })
    await waitFor(() => expect(mockRouter.push).toHaveBeenCalledWith('/'))
  })
})
