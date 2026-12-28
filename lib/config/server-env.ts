/**
 * 서버 전용 환경 변수
 *
 * 로드 시점에 검증하므로 누락 시 빌드가 실패한다.
 * 브라우저에는 서비스 롤 키가 없어 로드 즉시 예외가 발생하므로,
 * 클라이언트 컴포넌트에서 (간접적으로도) import하면 안 된다. 클라이언트는 `./env`를 사용한다.
 */

interface ServerEnvConfig {
  supabaseUrl: string
  supabaseAnonKey: string
  supabaseServiceRoleKey: string
}

function getServerEnv(): ServerEnvConfig {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  // 서비스 롤 키는 RLS를 우회하므로 NEXT_PUBLIC_ 변수(브라우저에 노출됨)로 받지 않는다.
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl) {
    throw new Error('Missing required environment variable: SUPABASE_URL')
  }

  if (!supabaseAnonKey) {
    throw new Error('Missing required environment variable: SUPABASE_ANON_KEY')
  }

  if (!supabaseServiceRoleKey) {
    throw new Error('Missing required environment variable: SUPABASE_SERVICE_ROLE_KEY')
  }

  return {
    supabaseUrl,
    supabaseAnonKey,
    supabaseServiceRoleKey,
  }
}

export const serverEnv = getServerEnv()
