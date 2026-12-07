import { z } from 'zod';

export const REVIEW_PATH = '/mitzone/reports';
export const REVIEW_COOKIE = '__Secure-mitzone-beta-review';
export const REVIEW_COOKIE_OPTIONS = {
  path: REVIEW_PATH, httpOnly: true, secure: true, sameSite: 'strict',
} as const;

const TOKEN = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
const REPORT = z.object({
  id: z.uuid(), reporter_user_id: z.uuid(), reported_user_id: z.uuid(),
  reason: z.string().max(50), details: z.string().max(500).nullable(),
  created_at: z.iso.datetime({offset: true}),
});
export type Report = z.infer<typeof REPORT>;
type Config = {origin: string; publishableKey: string};
type Queue = {status: 'ok'; reports: Report[]} | {status: 'denied' | 'unavailable'};

export function isSameOriginPost(url: URL, origin: string | null) {
  return origin !== null && origin === url.origin;
}

function validToken(token: unknown): token is string {
  return typeof token === 'string' && token.length < 3500 && TOKEN.test(token);
}

export function createReportReview({origin, publishableKey}: Config, request: typeof fetch = fetch) {
  const call = (path: string, data: object, token?: string) =>
    request(new URL(path, origin), {
      method: 'POST', redirect: 'error', cache: 'no-store',
      headers: {'Content-Type': 'application/json', apikey: publishableKey,
        ...(token ? {Authorization: 'Bearer ' + token} : {})},
      body: JSON.stringify(data), signal: AbortSignal.timeout(8000),
    });

  const getQueue = async (token: string, before?: Pick<Report,'id'|'created_at'>, limit=25): Promise<Queue> => {
    if (!validToken(token)) return {status: 'denied'};
    try {
      const rsp = await call('/rest/v1/rpc/list_mitzone_reports', {
        p_limit: limit, p_before: before?.created_at ?? null, p_before_id: before?.id ?? null,
      }, token);
      if (rsp.status === 401 || rsp.status === 403) return {status: 'denied'};
      if (!rsp.ok) return {status: 'unavailable'};
      const parsed = z.array(REPORT).safeParse(await rsp.json());
      return parsed.success ? {status:'ok',reports:parsed.data} : {status:'unavailable'};
    } catch { return {status:'unavailable'}; }
  };

  const signIn = async (email: string, password: string) => {
    if (!z.email().safeParse(email).success || email.length > 254 || !password || password.length > 512) {
      return {status: 'denied'} as const;
    }
    try {
      const rsp = await call('/auth/v1/token?grant_type=password', {email, password});
      if ([400,401,403,422,429].includes(rsp.status)) return {status: 'denied'} as const;
      if (!rsp.ok) return {status:'unavailable'} as const;
      const result = await rsp.json();
      if (!validToken(result?.access_token) || !Number.isFinite(result?.expires_in) || result.expires_in < 1) {
        return {status: 'unavailable'} as const;
      }
      const queue = await getQueue(result.access_token, undefined, 1);
      if (queue.status !== 'ok') return {status:queue.status} as const;
      return {status:'ok', token:result.access_token as string, maxAge:Math.min(900,Math.floor(result.expires_in))} as const;
    } catch { return {status:'unavailable'} as const; }
  };
  return {getQueue,signIn};
}

export function parseCursor(raw?: string) {
  if (!raw || raw.length > 160 || !/^[A-Za-z0-9_-]+$/.test(raw)) return undefined;
  try {
    const rawCursor: unknown = JSON.parse(Buffer.from(raw,'base64url').toString('utf8'));
    const parsed = REPORT.pick({id:true,created_at:true}).safeParse(rawCursor);
    return parsed.success ? parsed.data : undefined;
  } catch { return undefined; }
}
