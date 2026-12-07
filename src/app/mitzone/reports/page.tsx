import type {Metadata} from 'next';
import {cookies} from 'next/headers';
import {betaReview} from '@/server/mitzone/report-review-beta';
import {parseCursor, REVIEW_COOKIE, REVIEW_PATH} from '@/server/mitzone/report-review';
import css from './reports.module.css';
import {Escalation} from './escalation';

export const dynamic = 'force-dynamic';
export const metadata:Metadata = {
  title: 'Private report review | Mitzone',
  robots: {index:false,follow:false,noarchive:true},
};
const action = REVIEW_PATH+'/session';
const reasons:Record<string,string> = {
  safetyConcern:'Safety concern', harassment:'Harassment', inappropriateContent:'Inappropriate content',
  fakeProfile:'Fake profile', spam:'Spam', other:'Other',
};

export default async function MitzoneReports({searchParams}:{searchParams:Promise<{status?:string}>}) {
  const jar=await cookies();
  const token=jar.get(REVIEW_COOKIE)?.value;
  const cursor=parseCursor(jar.get(REVIEW_COOKIE+'-cursor')?.value);
  const queue=token ? await betaReview.getQueue(token,cursor) : {status:'denied'} as const;
  const tail=queue.status==='ok' && queue.reports.length===25 ? queue.reports[24] : null;
  const nextCursor=tail ? Buffer.from(JSON.stringify({id:tail.id,created_at:tail.created_at})).toString('base64url') : null;
  const result=await searchParams;
  const error=queue.status==='unavailable'||result.status==='unavailable'
    ? 'The review queue is temporarily unavailable. Try again.'
    : result.status==='denied' || (token&&queue.status==='denied')
      ? 'Sign-in failed or this account is not authorized to review reports.' : '';
  return <>
    <h1>Private report review</h1>
    <p>Restricted to the designated Mitzone Beta reviewer.</p>
    {queue.status === 'ok' ? <>
      <form action={action} method="post"><button className={css.button} name="action" value="logout">Sign out</button></form>
      <h2>{cursor ? 'Older reports' : 'Recent reports'}</h2>
      {queue.reports.length === 0 ? <p>No reports on this page.</p> : <ul className={css.reports}>
        {queue.reports.map(report => <li key={report.id} className={css.case}>
          <strong>{reasons[report.reason] || 'Report'}</strong>
          <p><time dateTime={report.created_at}>{new Date(report.created_at).toISOString()}</time></p>
          {report.details ? <p className={css.details}>{report.details}</p> : <p>No details provided.</p>}
          <dl><dt>Case ID</dt><dd>{report.id}</dd>
          <dt>Reporting account</dt><dd>{report.reporter_user_id}</dd>
          <dt>Reported account</dt><dd>{report.reported_user_id}</dd></dl>
          <Escalation />
        </li>)}
      </ul>}
      <div className={css.actions}>
        {cursor ? <form action={action} method="post">
          <input type="hidden" name="cursor" value="" />
          <button className={css.button} name="action" value="page">Newest reports</button>
        </form>:null}
        {nextCursor ? <form action={action} method="post">
          <input type="hidden" name="cursor" value={nextCursor} />
          <button className={css.button} name="action" value="page">Older reports</button>
        </form>:null}
      </div>
      <p>Keep case information in this private queue. Do not copy case details into email.</p>
    </> : <>
      {error ? <p role="alert" className={css.error}>{error}</p> : null}
      <form action={action} method="post" className={css.login}>
        <label htmlFor="review-email">Mitzone email</label>
        <input id="review-email" name="email" type="email" autoComplete="username" maxLength={254} required />
        <label htmlFor="review-password">Password</label>
        <input id="review-password" name="password" type="password" autoComplete="current-password" maxLength={512} required />
        <button className={css.button} type="submit" name="action" value="login">Sign in</button>
      </form>
    </>}
  </>;
}
