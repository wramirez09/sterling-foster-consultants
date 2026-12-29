import type { ReactNode } from 'react'
import { clientLogos, contact } from '@/data/site'
import { EmailForm } from './EmailForm'
import { Icon } from './Icon'
import { Img } from './Img'
import { Reveal } from './Reveal'

/** Large outlined word behind a small eyebrow and heading. */
export function SectionTitle({
  backdrop,
  eyebrow,
  title,
  className = 'left',
}: {
  backdrop: string
  eyebrow: string
  title: string
  className?: string
}) {
  return (
    <Reveal className={`title-style-two ${className}`}>
      <span className="bg-content" aria-hidden="true">{backdrop}</span>
      <span className="pre">{eyebrow}</span>
      <h2 className="title">{title}</h2>
    </Reveal>
  )
}

export function PageBanner({
  eyebrow,
  backdrop,
  title,
  centered = false,
}: {
  eyebrow: string
  backdrop: string
  title: ReactNode
  centered?: boolean
}) {
  return (
    <div className={`rts-breadcrumb-area${centered ? ' small-h' : ''}`}>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className={`title-area-left${centered ? ' center' : ''}`}>
              <span className="pre">{eyebrow}</span>
              <span className="bg-title" aria-hidden="true">{backdrop}</span>
              <h1 className="title">{title}</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="shape-area">
        <Img className="one" src="/images/about/shape/01.webp" alt="" priority />
        <Img className="two" src="/images/about/shape/02.webp" alt="" priority />
        <Img className="three" src="/images/about/shape/03.webp" alt="" priority />
      </div>
    </div>
  )
}

export function AboutShapes() {
  return (
    <div className="shape-area">
      <Img className="one" src="/images/about/shape/01.svg" alt="" />
      <Img className="two" src="/images/about/shape/02.svg" alt="" />
    </div>
  )
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <div className="check-wrapper-area">
      {items.map((item) => (
        <div className="single-check" key={item}>
          <Icon name="check" />
          <p>{item}</p>
        </div>
      ))}
    </div>
  )
}

export function CallAndSign({ children }: { children: ReactNode }) {
  return (
    <div className="call-and-sign-area two">
      <div className="call-area">
        <div className="icon"><Icon name="phone-call" /></div>
        <div className="information">
          <span>Call Sterling Foster Consulting</span>
          <a href={contact.phoneHref}><h6 className="title">{contact.phone}</h6></a>
        </div>
      </div>
      <div className="sign-area">{children}</div>
    </div>
  )
}

export function IconPoint({ icon, title, text, last }: { icon: string; title: string; text: string; last?: boolean }) {
  return (
    <div className={`signle-consultancy${last ? '' : ' mb--30'}`}>
      <div className="icon"><Img src={icon} alt="" /></div>
      <div className="information">
        <h4 className="title">{title}</h4>
        <p className="disc">{text}</p>
      </div>
    </div>
  )
}

function Band({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  return (
    <div className={`rts-brand-area ${className}`}>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="brand-list-area-wrapper">
              <div className="left-paragraph"><p>{label}</p></div>
              <div className="right-brand-area-wrapper">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ClientLogos() {
  return (
    <Band label="Our Trusted Clients" className="rts-section-gap">
      {clientLogos.map((logo) => (
        <div className="single-image" key={logo.src}><Img {...logo} /></div>
      ))}
    </Band>
  )
}

export function SupportAreas({ areas }: { areas: string[] }) {
  return (
    <Band label="Core Areas of Support" className="rts-section-gapBottom">
      {areas.map((area) => (
        <div className="single-image" key={area}><span>{area}</span></div>
      ))}
    </Band>
  )
}

export function EmailCta({
  eyebrow,
  title,
  message,
  buttonLabel,
}: {
  eyebrow: string
  title: string
  message: string
  buttonLabel: string
}) {
  return (
    <div className="rts-cta-area-inner bg_image ptb--100">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="cta-inner-content-inner-page">
              <div className="left-side-content">
                <span>{eyebrow}</span>
                <h3 className="title">{title}</h3>
              </div>
              <EmailForm message={message} buttonLabel={buttonLabel} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
