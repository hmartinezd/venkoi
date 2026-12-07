import {NextResponse, type NextRequest} from 'next/server';
import {betaReview} from '@/server/mitzone/report-review-beta';
import {isSameOriginPost, REVIEW_COOKIE, REVIEW_COOKIE_OPTIONS, REVIEW_PATH,parseCursor} from '@/server/mitzone/report-review';

export async function POST(req: NextRequest) {
  if (!isSameOriginPost(req.nextUrl, req.headers.get('Origin'))) {
    return new Response('Forbidden', {status:403,headers:{'Cache-Control':'private, no-store'}});
  }
  const type = req.headers.get('Content-Type') ?? '';
  if (!type.startsWith('application/x-www-form-urlencoded') || Number(req.headers.get('Content-Length') ?? '0') > 8192) {
    return new Response('Invalid request', {status:400,headers:{'Cache-Control':'private, no-store'}});
  }
  const form = await req.formData().catch(() => null);
  const action = form?.get('action');
  const destination = new URL(REVIEW_PATH, req.nextUrl.origin);
  const redirect = () => NextResponse.redirect(destination,{status:303,headers:{'Cache-Control':'private, no-store'}});
  if (action === 'logout') {
    const result = redirect();
    for (const name of [REVIEW_COOKIE, REVIEW_COOKIE + '-cursor']) {
      result.cookies.set(name,'',{...REVIEW_COOKIE_OPTIONS,maxAge:0});
    }
    return result;
  }
  if (action === 'page') {
    const cursor = form?.get('cursor');
    if (typeof cursor === 'string' && (cursor === '' || parseCursor(cursor))) {
      const result = redirect();
      result.cookies.set(REVIEW_COOKIE+'-cursor',cursor,{...REVIEW_COOKIE_OPTIONS,maxAge:cursor ? 900 : 0});
      return result;
    }
  }
  const email = form?.get('email');
  const password = form?.get('password');
  if (action !== 'login' || typeof email !== 'string' || typeof password !== 'string') {
    return new Response('Invalid request', {status:400,headers:{'Cache-Control':'private, no-store'}});
  }
  const signedIn = await betaReview.signIn(email.trim(),password);
  if (signedIn.status !== 'ok') destination.searchParams.set('status',signedIn.status);
  const result = redirect();
  result.cookies.set(REVIEW_COOKIE+'-cursor','',{...REVIEW_COOKIE_OPTIONS,maxAge:0});
  result.cookies.set(REVIEW_COOKIE,signedIn.status==='ok' ? signedIn.token : '', {
    ...REVIEW_COOKIE_OPTIONS, maxAge:signedIn.status==='ok' ? signedIn.maxAge : 0,
  });
  return result;
}
