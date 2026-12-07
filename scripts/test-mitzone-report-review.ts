import assert from 'node:assert/strict';
import test from 'node:test';
import {createReportReview, isSameOriginPost, parseCursor, REVIEW_COOKIE_OPTIONS} from '../src/server/mitzone/report-review';

const url = new URL('https://venkoi.com/mitzone/reports/session');
const config={origin:'https://beta.example.test',publishableKey:'sb_publishable_dummy'};
const jwt='test.jwt.signature';
const row={id:'851cb351-3c9a-4b05-8d83-0e51aa21ce85',created_at:'2026-12-07T00:01:00+00:00',reason:'safetyConcern',details:'FAKE ONLY',reporter_user_id:'5ce3c506-a435-4a16-98e5-17b336d9a0fa',reported_user_id:'3ceb6a5e-0a40-4f07-b645-1e56e01b9691'};

const backend=(allow:boolean, rows:unknown=[row])=>{
  const calls:{url:string,init?:RequestInit}[]=[];
  const mocked:typeof fetch=async(input, init)=>{
    calls.push({url:String(input),init});
    if(String(input).endsWith('grant_type=password')) return Response.json({access_token:jwt,refresh_token:'never-return-this',expires_in:3600});
    return Response.json(allow?rows:{message:'restricted'},{status:allow?200:403});
  };
  return {calls, ...createReportReview(config,mocked)};
};
test('only same-origin form posts; cookie protected and scoped',()=>{
  assert.equal(isSameOriginPost(url,'https://venkoi.com'),true);
  for(const origin of [null,'null','https://www.venkoi.com','https://example.org']) {
    assert.equal(isSameOriginPost(url,origin),false);
  }
  assert.deepEqual(REVIEW_COOKIE_OPTIONS,{path:'/mitzone/reports',httpOnly:true,secure:true,sameSite:'strict'});
});
test('ordinary authenticated Mitzone account does not get a review session',async()=>{
  const app=backend(false);
  assert.deepEqual(await app.signIn('test@example.test','fixture'), {status:'denied'});
  assert.equal(app.calls.length,2);
  assert.match(app.calls[1].url,/list_mitzone_reports$/);
});
test('reviewer session is short and excludes refresh tokens; every read uses the authorized backend',async()=>{
  const app=backend(true);
  assert.deepEqual(await app.signIn('staff@example.test','fixture'),{status:'ok',token:jwt,maxAge:900});
  assert.deepEqual(await app.getQueue(jwt),{status:'ok',reports:[row]});
  assert.equal(app.calls[2].init?.cache,'no-store');
  assert.equal(new Headers(app.calls[2].init?.headers).get('authorization'),'Bearer '+jwt);
});
test('bad, denied, or invalid report payloads fail closed',async()=>{
  const denied=backend(false);
  assert.deepEqual(await denied.getQueue('not-a-token'),{status:'denied'});
  assert.equal(denied.calls.length,0);
  assert.deepEqual(await denied.getQueue(jwt),{status:'denied'});
  assert.deepEqual(await backend(true,[{...row,details:{private:'bad'}}]).getQueue(jwt),{status:'unavailable'});
});
test('pagination cursor validates original timestamp and UUID',()=>{
  const pick={id:row.id,created_at:row.created_at};
  const code=(x:object)=>Buffer.from(JSON.stringify(x)).toString('base64url');
  assert.deepEqual(parseCursor(code(pick)),pick);
  assert.equal(parseCursor(code({...pick,id:'wrong'})),undefined);
});

import {confirmedDestination} from '../src/app/mitzone/reports/escalation-destinations';

test('external reporting requires explicit confirmation and allows only fixed official URLs',()=>{
  for (const input of ['', 'https://example.invalid/?id=private', '__proto__', 'constructor']) {
    assert.equal(confirmedDestination(input,true),null);
  }
  for (const option of ['us','other']) {
    assert.equal(confirmedDestination(option,false),null);
    const target=confirmedDestination(option,true);
    assert.ok(target);
    const url=new URL(target.href);
    assert.equal(url.protocol,'https:');
    assert.equal(url.search,'');
    assert.equal(url.hash,'');
    assert.equal(url.hostname,option==='us'?'report.cybertip.org':'www.inhope.org');
  }
});
