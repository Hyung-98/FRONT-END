import { getCommentTree } from '@/lib/supabase/comments'
import { GET } from '../route'

jest.mock('@/lib/supabase/comments', () => ({ getCommentTree: jest.fn() }))
jest.mock('@/lib/supabase/auth', () => ({
  getSupabaseClient: async () => ({
    auth: { getUser: async () => ({ data: { user: { id: 'user-1' } } }) },
    from: () => ({
      select: () => ({
        eq: () => ({ in: async () => ({ data: [{ comment_id: 'c1', reaction_type: 'like' }] }) }),
      }),
    }),
  }),
}))

const url =
  'http://localhost:3000/api/rest/comments/reactions?postId=11111111-1111-4111-8111-111111111111'

describe('GET /api/rest/comments/reactions', () => {
  it.each([
    ['반응 있음', [{ id: 'c1' }], { c1: 'like' }],
    ['댓글 없음', [], {}],
  ])('사용자별 응답은 공유 캐시에 저장되지 않는다 (%s)', async (_name, comments, expected) => {
    ;(getCommentTree as jest.Mock).mockResolvedValue(comments)
    const res = await GET(new Request(url))
    expect((await res.json()).data).toEqual(expected)
    expect(res.headers.get('Cache-Control')).toBe('private, no-store')
  })
})
