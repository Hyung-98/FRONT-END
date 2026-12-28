import { GET } from '../route'

const mockSingle = jest.fn()

jest.mock('@/lib/supabase/auth', () => ({
  getSupabaseClient: async () => ({
    auth: { getUser: async () => ({ data: { user: { id: 'user-1' } } }) },
    from: () => ({ select: () => ({ eq: () => ({ single: mockSingle }) }) }),
  }),
}))

describe('GET /api/user/profile/role', () => {
  it.each([
    ['프로필 있음', { data: { role: 'admin' }, error: null }],
    ['프로필 없음', { data: null, error: { message: 'No rows' } }],
  ])('사용자별 응답은 공유 캐시에 저장되지 않는다 (%s)', async (_name, result) => {
    mockSingle.mockResolvedValue(result)
    const res = await GET(new Request('http://localhost:3000/api/user/profile/role'))
    expect(res.status).toBe(200)
    expect(res.headers.get('Cache-Control')).toBe('private, no-store')
  })
})
