import LoginSuccessAnimation from '@/components/LoginSuccessAnimation'
import { theme } from '@/styles/theme'
import { fireEvent, render } from '@testing-library/react'
import gsap from 'gsap'
import { ThemeProvider } from 'styled-components'

jest.mock('gsap', () => ({
  __esModule: true,
  default: {
    to: jest.fn(),
    timeline: jest.fn(() => {
      const tl = { to: jest.fn(), kill: jest.fn() }
      tl.to.mockReturnValue(tl)
      return tl
    }),
  },
}))

const ui = (onComplete: () => void) => (
  <ThemeProvider theme={theme}>
    <LoginSuccessAnimation message="로그인 성공!" onComplete={onComplete} />
  </ThemeProvider>
)

describe('LoginSuccessAnimation', () => {
  beforeEach(() => jest.clearAllMocks())

  it('부모 리렌더로 onComplete 참조가 바뀌어도 애니메이션을 재시작하지 않는다', () => {
    const { rerender } = render(ui(jest.fn()))
    rerender(ui(jest.fn()))
    expect(gsap.timeline).toHaveBeenCalledTimes(1)
  })

  it('ESC로 건너뛰면 최신 onComplete를 호출한다', () => {
    const first = jest.fn()
    const latest = jest.fn()
    const { rerender } = render(ui(first))
    rerender(ui(latest))
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(first).not.toHaveBeenCalled()
    expect(latest).toHaveBeenCalledTimes(1)
  })
})
