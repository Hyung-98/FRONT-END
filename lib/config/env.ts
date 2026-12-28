/**
 * 클라이언트/서버 공용 환경 변수
 *
 * 브라우저 번들에 포함되므로 비밀 값을 참조하면 안 된다. 서버 전용 값은 `./server-env`를 사용한다.
 */

interface ClientEnvConfig {
  supabaseUrl: string
  supabaseAnonKey: string
  nextPublicSiteUrl?: string
}

export function getClientEnvConfig(): ClientEnvConfig {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY
  const nextPublicSiteUrl = process.env.NEXT_PUBLIC_SITE_URL

  if (!supabaseUrl) {
    throw new Error(
      'Missing required environment variable: NEXT_PUBLIC_SUPABASE_URL or SUPABASE_URL'
    )
  }

  if (!supabaseAnonKey) {
    throw new Error(
      'Missing required environment variable: NEXT_PUBLIC_SUPABASE_ANON_KEY or SUPABASE_ANON_KEY'
    )
  }

  return {
    supabaseUrl,
    supabaseAnonKey,
    nextPublicSiteUrl,
  }
}
