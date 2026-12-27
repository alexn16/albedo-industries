import { useState, useSyncExternalStore, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { buildCommercialDraft, commercialRecipient, commercialServices } from '../data/commercial'

const subscribe = () => () => {}
const serverSnapshot = () => false
const clientSnapshot = () => true

export default function CommercialEnquiry() {
  const interactive = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot)
  const [draft, setDraft] = useState<ReturnType<typeof buildCommercialDraft> | null>(null)
  const [status, setStatus] = useState('')
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      setDraft(buildCommercialDraft(new FormData(event.currentTarget)))
      setStatus('Your email draft is ready. Nothing has been sent.')
    } catch (error) {
      setDraft(null)
      setStatus(error instanceof Error ? error.message : 'Please review your enquiry.')
    }
  }
  async function copy() {
    if (!draft) return
    try {
      await navigator.clipboard.writeText('To: ' + commercialRecipient + '\nSubject: ' + draft.subject + '\n\n' + draft.body)
      setStatus('Copied. Send through your preferred email application when ready.')
    } catch {
      setStatus('Copy is unavailable. Select the recipient, subject and message below manually.')
    }
  }
  return <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
    <div><h3 className="text-2xl font-semibold">Start with a defined requirement.</h3>
      <p className="mt-4 leading-relaxed text-zinc-600">Prepare a request for quotation or introduce a business capability. The draft stays on your device until you send it to Albedo from your own email service.</p>
      <p className="mt-4 text-sm leading-relaxed text-zinc-600">Do not include customer or supplier identities other than your own organisation, confidential files, payment information or restricted technical data. We can arrange an appropriate private exchange after initial review.</p>
      <a className="company-text-link mt-6 break-all" href={'mailto:' + commercialRecipient}>{commercialRecipient}</a>
      <p className="mt-5 text-sm text-zinc-600">Read the <Link to="/privacy" className="underline underline-offset-4">privacy notice</Link>. An enquiry is not an order, a quote, or a reservation.</p>
    </div>
    <form className="enquiry-form" onSubmit={prepare} onChange={() => { setDraft(null); setStatus('') }}>
      <noscript><p>JavaScript is required to compose a draft. You can email us directly at {commercialRecipient}.</p></noscript>
      <fieldset disabled={!interactive} className="grid min-w-0 gap-5 sm:grid-cols-2"><legend className="sr-only">Commercial enquiry</legend>
        <label>Enquiry type<select name="kind" required><option value="RFQ">Request a quotation</option><option value="PARTNER">Supplier or commercial partnership</option></select></label>
        <label>Commercial area<select name="service" required defaultValue=""><option value="" disabled>Select an area</option>{commercialServices.map(service => <option value={service.id} key={service.id}>{service.label}</option>)}</select></label>
        <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Organisation<input name="company" autoComplete="organization" required maxLength={150} /></label>
        <label>Destination or target market<input name="region" required maxLength={120} /></label>
        <label>Quantity or scope (optional)<input name="quantity" maxLength={120} /></label>
        <label className="sm:col-span-2">Target delivery date or timeline (optional)<input name="timing" maxLength={120} /></label>
        <label className="sm:col-span-2">Requirement or capability<textarea name="requirements" required minLength={20} maxLength={1000} rows={6} placeholder="Technical specifications, service, quantity, or commercial requirement." /></label>
        <div className="sm:col-span-2"><button type="submit" className="company-button">Prepare email draft <span aria-hidden="true">→</span></button><p className="mt-3 text-xs text-zinc-600">Nothing is submitted or sent automatically.</p></div>
        <p role="status" aria-live="polite" className="sm:col-span-2 text-sm">{status}</p>
        {draft && <div className="border border-zinc-300 bg-white p-5 sm:col-span-2"><p className="break-all text-sm">To: {commercialRecipient}</p><label className="mt-4">Subject<input readOnly value={draft.subject} /></label><label className="mt-4">Your draft<textarea readOnly rows={12} value={draft.body} /></label><div className="company-actions mt-5"><a href={draft.href} className="company-button">Open email app</a><button type="button" className="company-text-link" onClick={() => void copy()}>Copy email details</button></div></div>}
      </fieldset>
    </form>
  </div>
}
