import assert from 'node:assert/strict'
import { buildCommercialDraft, commercialRecipient, commercialServices } from '../src/data/commercial.ts'
function sample() {
 const data = new FormData()
 for (const [k,v] of Object.entries({kind:'RFQ',service:'compute',name:'Test Person',company:'Test Organisation',region:'Europe',quantity:'2',timing:'Next month',requirements:'Synthetic requirement for a lab validation only.'})) data.set(k,v)
 return data
}
for (const service of commercialServices) {
 for (const kind of ['RFQ','PARTNER']) {
  const d=sample(); d.set('service',service.id); d.set('kind',kind)
  const result=buildCommercialDraft(d)
  const url=new URL(result.href)
  assert.equal(url.pathname,commercialRecipient)
  assert.equal(url.searchParams.get('subject'),result.subject)
  assert.equal(url.searchParams.get('body'),result.body)
  assert.equal(result.subject, '[Albedo Website '+kind+'] '+service.label)
  assert.ok(!result.subject.includes('Test Organisation'))
 }
}
for (const key of ['name','company','region','requirements']) {
 const d=sample(); d.set(key,'   '); assert.throws(()=>buildCommercialDraft(d))
}
const bad=sample(); bad.set('service','unknown'); assert.throws(()=>buildCommercialDraft(bad))
const unsafe=sample(); unsafe.set('requirements','A&bcc=other@example.com\n# test input only'); const r=buildCommercialDraft(unsafe); assert.equal(new URL(r.href).searchParams.has('bcc'),false)
const long=sample(); long.set('requirements','x'.repeat(1001)); assert.throws(()=>buildCommercialDraft(long))
console.log('Commercial draft contract passed (synthetic data; no email delivered).')
