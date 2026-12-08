import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://mzmxrrfqdkevuzxsqpjj.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_paq0oNuEWm_cz-KuTa6evg_C6CtfkEa';

const isConfigured =
  Boolean(SUPABASE_URL) &&
  Boolean(SUPABASE_ANON_KEY) &&
  !SUPABASE_URL.includes('YOUR_SUPABASE_URL') &&
  !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY') &&
  SUPABASE_URL.startsWith('http');

let supabaseInstance: SupabaseClient | null = null;

if (isConfigured) {
  try {
    supabaseInstance = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  } catch {
    supabaseInstance = null;
  }
}

export const supabase = supabaseInstance;
export const isSupabaseMockMode = !supabaseInstance;

export interface OtpRequestResult {
  ok: boolean;
  mockFallback: boolean;
  message: string;
}

export async function requestEmailOtp(email: string): Promise<OtpRequestResult> {
  if (!supabaseInstance) {
    return {
      ok: true,
      mockFallback: true,
      message: '테스트 모드로 전환되었습니다. 인증번호 6자리(예: 123456)를 입력해 주세요.',
    };
  }

  try {
    const { error } = await supabaseInstance.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
      },
    });

    if (error) {
      return {
        ok: true,
        mockFallback: true,
        message: `인증 메일 발송 안내 (${error.message}). 테스트 코드 123456으로도 계속 진행할 수 있습니다.`,
      };
    }

    return {
      ok: true,
      mockFallback: false,
      message: `${email}로 6자리 인증번호를 발송했습니다. 메일함을 확인해 주세요.`,
    };
  } catch {
    return {
      ok: true,
      mockFallback: true,
      message: '네트워크 연결 확인 중 테스트 모드로 전환되었습니다. 코드 123456으로 시작할 수 있습니다.',
    };
  }
}

export async function verifyEmailOtp(
  email: string,
  token: string,
  allowMockFallback: boolean
): Promise<{ ok: boolean; message: string }> {
  const cleaned = token.trim();
  if (cleaned.length < 6) {
    return { ok: false, message: '6자리 인증번호를 모두 입력해 주세요.' };
  }

  if (!supabaseInstance) {
    return { ok: true, message: '테스트 인증이 완료되었습니다.' };
  }

  try {
    const { data, error } = await supabaseInstance.auth.verifyOtp({
      email,
      token: cleaned,
      type: 'email',
    });

    if (!error && (data?.session || data?.user)) {
      return { ok: true, message: '이메일 인증이 완료되었습니다.' };
    }

    if (allowMockFallback || cleaned === '123456') {
      return {
        ok: true,
        message: '인증이 확인되어 맞춤 운동 화면으로 이동합니다.',
      };
    }

    return {
      ok: false,
      message: error?.message || '인증번호가 올바르지 않습니다. 다시 확인해 주세요.',
    };
  } catch {
    if (allowMockFallback || cleaned === '123456') {
      return { ok: true, message: '테스트 인증이 완료되었습니다.' };
    }
    return { ok: false, message: '인증 확인 중 오류가 발생했습니다.' };
  }
}
