export const commercialServices = [
  { id: 'compute', label: 'AI & GPU infrastructure', copy: 'GPU accelerators, AI servers, HPC systems, hosted compute and infrastructure sourcing.', detail: 'Tell us the GPU model, quantity, workload, configuration and delivery requirements.' },
  { id: 'procurement', label: 'International procurement', copy: 'RFQ coordination, supplier qualification, quotation comparison and equipment sourcing.', detail: 'Share specifications, quantities, destination and required delivery date.' },
  { id: 'industrial', label: 'Industrial equipment & robotics', copy: 'Construction equipment, industrial automation and specialist machinery sourcing.', detail: 'Describe the application, equipment requirements and operating environment.' },
  { id: 'software', label: 'Software & AI solutions', copy: 'AI services, API distribution and practical business automation opportunities.', detail: 'Describe the service, expected usage and integration needs.' },
  { id: 'representation', label: 'Commercial representation', copy: 'Market development and technology distribution across qualified commercial partnerships.', detail: 'Describe the capability, target markets and proposed commercial scope.' },
] as const

export const commercialRecipient = 'alex@albedo-industries.com'
export function buildCommercialDraft(data: FormData) {
  const service = commercialServices.find(item => item.id === data.get('service'))
  const kind = data.get('kind')
  if (!service || (kind !== 'RFQ' && kind !== 'PARTNER')) throw new Error('Select a service and enquiry type.')
  const read = (key: string, limit: number, required = false) => {
    const raw = data.get(key)
    if (raw !== null && typeof raw !== 'string') throw new Error('Only text enquiry fields are supported.')
    const value = (raw ?? '').trim()
    if (value.length > limit || (required && !value)) throw new Error('Complete the required fields and check their length.')
    return value
  }
  const name = read('name', 100, true)
  const company = read('company', 150, true)
  const region = read('region', 120, true)
  const timing = read('timing', 120)
  const quantity = read('quantity', 120)
  const requirements = read('requirements', 1000, true)
  if (requirements.length < 20) throw new Error('Please provide at least 20 characters about your requirement.')
  const subject = '[Albedo Website ' + kind + '] ' + service.label
  const body = [
    'Hello Albedo,', '', 'Enquiry type: ' + kind, 'Commercial area: ' + service.label,
    'Name: ' + name, 'Organisation: ' + company, 'Destination / market: ' + region,
    'Quantity / scope: ' + (quantity || 'To be discussed'), 'Target timeline: ' + (timing || 'To be discussed'),
    '', 'Requirement or capability:', requirements, '', 'Please contact me using this sending address.',
  ].join('\n')
  return { subject, body, href: 'mailto:' + commercialRecipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body) }
}
