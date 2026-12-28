import { Link } from 'react-router-dom'
import ArrowUpRight from '../components/ArrowUpRight'
import DivisionSection from '../components/DivisionSection'
import CommercialEnquiry from '../components/CommercialEnquiry'
import { commercialServices } from '../data/commercial'

export default function Commercial() {
  return <article>
    <header className="bg-zinc-950 text-white"><div className="company-container py-20 md:py-28">
      <p className="company-eyebrow text-amber-200">Commercial solutions</p>
      <h1 className="company-hero-title max-w-4xl">Technology for real industrial demand.</h1>
      <p className="mt-7 max-w-2xl text-lg leading-relaxed text-zinc-300">International sourcing, technology solutions and industrial commercial partnerships. Start with a defined requirement; we evaluate the technical fit, available options and commercial scope.</p>
      <div className="company-actions mt-8"><Link to="/commercial#rfq" className="company-button company-button--light">Request a quotation <ArrowUpRight /></Link><Link to="/commercial#rfq" className="company-button company-button--outline-light">Become a commercial partner</Link></div>
    </div></header>
    <DivisionSection eyebrow="Commercial capabilities" title="Five areas of commercial work." intro="Options depend on verified availability, technical compatibility, applicable trade rules, warranty, delivery and agreed terms. We do not advertise unverified stock or manufacturer authorisations.">
      <div className="grid gap-8 md:grid-cols-2">{commercialServices.map(service => <article key={service.id} className="border-t-2 border-zinc-900 pt-6"><h3 className="text-2xl font-semibold">{service.label}</h3><p className="mt-4 leading-relaxed text-zinc-600">{service.copy}</p><p className="mt-3 text-sm text-zinc-600">{service.detail}</p></article>)}</div>
    </DivisionSection>
    <DivisionSection dark eyebrow="How we work" title="Requirements before commitments.">
      <div className="grid gap-8 md:grid-cols-3">{[['Define','Understand the requirement, destination and delivery conditions.'],['Validate','Evaluate suitable offers, specifications, commercial conditions and supporting evidence.'],['Agree','Confirm the scope, terms and responsibilities before any transaction.']].map(([title,copy]) => <article key={title} className="border-t border-zinc-600 pt-5"><h3 className="text-2xl font-semibold">{title}</h3><p className="mt-4 leading-relaxed text-zinc-300">{copy}</p></article>)}</div>
      <p className="mt-8 max-w-3xl text-sm text-zinc-300">We protect confidential counterparties and handle commercial information privately, subject to agreed terms and necessary authorised disclosures. No stock, price or delivery guarantee is made by this page.</p>
    </DivisionSection>
    <DivisionSection id="rfq" eyebrow="Customer and partner enquiries" title="Request a quotation or introduce a capability."><CommercialEnquiry /></DivisionSection>
    <DivisionSection eyebrow="Strategic development" title="Commercial work alongside our five divisions." intro="Project Atlas, Robotics, Orbital, Display and FastSoftware retain their separate development objectives and evidence gates."><Link to="/#divisions" className="company-text-link">Meet our divisions <ArrowUpRight /></Link></DivisionSection>
  </article>
}
