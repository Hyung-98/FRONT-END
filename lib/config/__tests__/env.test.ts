const ORIGINAL_ENV = process.env

describe('환경 변수 모듈', () => {
  beforeEach(() => {
    jest.resetModules()
    // 브라우저 번들과 동일하게 NEXT_PUBLIC_* 값만 존재하는 상태
    process.env = {
      NODE_ENV: 'test',
      NEXT_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: 'anon',
    }
  })
  afterAll(() => {
    process.env = ORIGINAL_ENV
  })

  it('클라이언트 설정은 서비스 롤 키 없이도 로드된다', async () => {
    const { getClientEnvConfig } = await import('../env')
    expect(getClientEnvConfig().supabaseUrl).toBe('https://example.supabase.co')
  })

  it('서버 설정은 서비스 롤 키가 없으면 로드 시점에 실패한다', async () => {
    await expect(import('../server-env')).rejects.toThrow('SUPABASE_SERVICE_ROLE_KEY')
  })

  it('NEXT_PUBLIC_ 으로 노출된 서비스 롤 키는 사용하지 않는다', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY = 'leaked'
    await expect(import('../server-env')).rejects.toThrow('SUPABASE_SERVICE_ROLE_KEY')
  })
})
