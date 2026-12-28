import IntroAnimation from '@/components/IntroAnimation'
import { render } from '@testing-library/react'
import gsap from 'gsap'

jest.mock('gsap', () => ({
  __esModule: true,
  default: {
    to: jest.fn(),
    killTweensOf: jest.fn(),
    delayedCall: jest.fn(() => ({ kill: jest.fn() })),
  },
}))

jest.mock('three', () => ({
  Scene: jest.fn(() => ({ add: jest.fn() })),
  PerspectiveCamera: jest.fn(() => ({
    position: { set: jest.fn() },
    updateProjectionMatrix: jest.fn(),
  })),
  WebGLRenderer: jest.fn(() => ({
    setSize: jest.fn(),
    setPixelRatio: jest.fn(),
    setClearColor: jest.fn(),
    render: jest.fn(),
    dispose: jest.fn(),
  })),
  BufferGeometry: jest.fn(() => {
    const attributes: Record<string, unknown> = {}
    return {
      attributes,
      setAttribute: (name: string, value: unknown) => {
        attributes[name] = value
      },
      dispose: jest.fn(),
    }
  }),
  BufferAttribute: jest.fn((array: Float32Array) => ({ array })),
  PointsMaterial: jest.fn(() => ({ dispose: jest.fn() })),
  Points: jest.fn(),
}))

describe('IntroAnimation', () => {
  it('언마운트 시 예약된 종료 콜백과 오버레이 트윈을 정리한다', () => {
    const { container, unmount } = render(<IntroAnimation onComplete={jest.fn()} />)
    const overlay = container.firstChild
    const delayed = (gsap.delayedCall as jest.Mock).mock.results[0].value

    unmount()

    expect(delayed.kill).toHaveBeenCalledTimes(1)
    expect(gsap.killTweensOf).toHaveBeenCalledWith(overlay)
  })
})
