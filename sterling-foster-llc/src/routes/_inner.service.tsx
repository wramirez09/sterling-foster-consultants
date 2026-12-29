import { createFileRoute, Link } from '@tanstack/react-router'
import { Faq } from '@/components/Faq'
import { Icon } from '@/components/Icon'
import { Img } from '@/components/Img'
import { Reveal } from '@/components/Reveal'
import { EmailCta, PageBanner, SupportAreas } from '@/components/sections'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/_inner/service')({
  head: () =>
    seo({
      title: 'Services - Sterling Foster Consulting',
      description:
        'Sterling Foster Consulting services include internal audits, Documentation, corrective action support, audit readiness preparation, and manufacturing quality consulting for regulated industries.',
      path: '/service',
    }),
  component: ServicesPage,
})

const cards = [
  { slug: 'internal-audits', title: 'Internal Audits', icon: '11', image: 'internal_aud', text: 'Planned and structured internal audits to evaluate compliance, identify gaps, and highlight opportunities for improvement.' },
  { slug: 'documentation', title: 'Documentation', icon: '12', image: '08', text: 'Practical support to strengthen quality management systems, improve documentation, and align procedures with operations.' },
  { slug: 'corrective-action', title: 'Corrective Action', icon: '13', image: 'correctAction2', imageFirst: true, text: 'Assistance with root cause analysis, corrective action plans, ownership, and follow-through on quality findings.' },
  { slug: 'quality', title: 'Audit Readiness', icon: '14', image: '11', imageFirst: true, text: 'Prepare for ISO and customer audits with stronger records, clearer responsibilities, and more organized systems.' },
  { slug: 'quality-support', title: 'Quality Support', icon: '11', image: '07', text: 'Ongoing consulting support for manufacturers who need practical help with quality issues, documentation, and process consistency.' },
]

const process = [
  { title: 'Assess the Current State', text: 'We review your quality system, documentation, open issues, and audit exposure to identify the most important gaps.' },
  { title: 'Prioritize Improvements', text: 'We help organize findings into practical actions that improve compliance, reduce risk, and support better consistency.' },
  { title: 'Support Execution', text: 'From audits to corrective action follow-up, we help your team implement improvements that can be maintained over time.' },
]

const faq = [
  { question: 'What types of services do you provide?', answer: 'We provide internal audits, Documentation, corrective action support, Quality services, and ongoing quality support for manufacturing teams.' },
  { question: 'Do you work with companies preparing for ISO or customer audits?', answer: 'Yes. We help teams prepare for upcoming audits by improving documentation, addressing open issues, organizing records, and strengthening internal processes.' },
  { question: 'Can you help improve our existing QMS rather than rebuild everything?', answer: 'Absolutely. Our focus is practical improvement. We help strengthen what is already in place, identify weak points, and improve the system in a manageable way.' },
  { question: 'Do you provide hands-on corrective action support?', answer: 'Yes. We help teams investigate root causes, define corrective actions, assign ownership, and improve follow-through so issues are addressed effectively.' },
  { question: 'Do you offer remote and on-site support?', answer: 'Yes. Depending on the project, support can be delivered remotely, on-site, or through a combination of both.' },
]

function ServicesPage() {
  return (
    <>
      <PageBanner centered eyebrow="Our Services" backdrop="Services" title="Quality consulting services built for manufacturing teams" />

      <div className="our-service-area-start rts-section-gapBottom">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="rts-service-main-wrapper-10">
                {cards.map((card) => {
                  const thumbnail = (
                    <div className="thumbnail">
                      <Img src={`/images/service/${card.image}.webp`} alt={`${card.title} service`} />
                    </div>
                  )
                  return (
                    <div className="signle-service-style-10" key={card.slug}>
                      {card.imageFirst && thumbnail}
                      <div className="content-area-wrapper">
                        <div className="icon"><Img src={`/images/service/icons/${card.icon}.svg`} alt="" /></div>
                        <h5 className="title">{card.title}</h5>
                        <p className="disc">{card.text}</p>
                        <Link to="/$slug" params={{ slug: card.slug }} className="arrow-right-btn" aria-label={`Learn more about ${card.title}`}>
                          Learn More <Icon name="arrow-right" />
                        </Link>
                      </div>
                      {!card.imageFirst && thumbnail}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="working-process-one bg-main rts-section-gap without-clip-radious">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="title-style-one">
                <span className="pre">How we work</span>
                <h2 className="title">A clear process to support quality improvement</h2>
              </div>
              <div className="working-process-main-wrapper mt--60">
                {process.map((step, index) => (
                  <Reveal className="single-working-process-one" key={step.title}>
                    <div className="left">
                      <div className="icon"><Img src={`/images/process/icon/0${index + 1}.svg`} alt="" /></div>
                    </div>
                    <div className="inner-content">
                      <div className="number-main"><span className="number">0{index + 1}</span></div>
                      <h5 className="title">{step.title}</h5>
                      <p className="disc">{step.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="col-lg-6">
              <Reveal effect="zoom" className="thumbnail-working-procss-one">
                <Img src="/images/process/03.webp" alt="Consultant reviewing plans with a client" />
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      <div className="rts-faq-area rts-section-gap">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title-style-five center">
                <span className="pre">FAQ</span>
                <h2 className="title">Frequently Asked Questions</h2>
              </div>
            </div>
          </div>
        </div>
        <div className="container-full mt--40">
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="thumbnail-faq-left">
                <Img src="/images/faq/02.webp" alt="Consultants working at a table" />
              </div>
            </div>
            <div className="col-lg-4"><Faq items={faq} /></div>
          </div>
        </div>
      </div>

      <SupportAreas
        areas={['Internal Audits', 'Documentation', 'Corrective Action', 'Audit Readiness', 'Compliance Support', 'Manufacturing Quality']}
      />
      <EmailCta
        eyebrow="Let’s Talk"
        title="Need help with audits, corrective action, or Documentation?"
        message="Request consultation - service page"
        buttonLabel="Schedule a Consultation"
      />
    </>
  )
}
