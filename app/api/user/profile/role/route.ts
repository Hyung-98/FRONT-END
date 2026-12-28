import { getSupabaseClient } from '@/lib/supabase/auth'
import {
  PRIVATE_RESPONSE_HEADERS,
  createErrorResponse,
  createSuccessResponse,
  createUnauthorizedResponse,
} from '@/lib/utils/error-handler'

// 쿠키(세션) 기반 응답이므로 빌드 시 정적 렌더링을 시도하지 않음
export const dynamic = 'force-dynamic'

/**
 * 현재 사용자의 역할 조회
 * GET /api/user/profile/role
 */
export async function GET(request: Request) {
  try {
    const supabase = await getSupabaseClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return createUnauthorizedResponse('Authentication required')
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profileError || !profile) {
      // 프로필이 없으면 기본값 'user' 반환
      return createSuccessResponse(
        {
          role: 'user',
        },
        { headers: PRIVATE_RESPONSE_HEADERS }
      )
    }

    return createSuccessResponse(
      {
        role: profile.role || 'user',
      },
      { headers: PRIVATE_RESPONSE_HEADERS }
    )
  } catch (error: unknown) {
    return createErrorResponse(error, {
      defaultMessage: 'Failed to get user role',
    })
  }
}
