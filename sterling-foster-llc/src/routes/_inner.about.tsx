import { createFileRoute, Link } from '@tanstack/react-router'
import { Img } from '@/components/Img'
import { CountUp, Reveal } from '@/components/Reveal'
import {
  AboutShapes, CallAndSign, CheckList, EmailCta, IconPoint, PageBanner, SectionTitle, SupportAreas,
} from '@/components/sections'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/_inner/about')({
  head: () =>
    seo({
      title: 'About Us - Sterling Foster Consulting',
      description:
        "Learn about Sterling Foster Consulting's expertise in quality management systems, audit readiness, and manufacturing quality support. Helping regulated organizations achieve compliance and continual improvement.",
      path: '/about',
    }),
  component: AboutPage,
})

const approach = [
  { title: 'Assess', text: 'We review your current quality system, documentation, audit exposure, and recurring issues to identify the gaps that matter most.' },
  { title: 'Improve', text: 'We help strengthen procedures, records, accountability, and corrective action processes so improvements are practical and measurable.' },
  { title: 'Prepare', text: 'From internal audits to audit readiness support, we help your team show up organized, confident, and ready for review.' },
]

const expectations = [
  { title: 'Proactive Review', note: 'Find issues early and act with structure', text: 'Better visibility into risks, gaps, and quality system weaknesses before they create larger audit, customer, or production issues.' },
  { title: 'System Improvement', note: 'Build processes your team can maintain', text: 'Stronger documentation, better corrective action follow-through, and more confidence in day-to-day quality performance.' },
  { title: 'Operational Fit', note: 'Support designed for real manufacturing teams', text: 'Practical support that aligns with operations, not generic consulting advice that looks good only on paper.' },
]

function Experience({ className }: { className: string }) {
  return (
    <div className={`counter-about-area ${className}`}>
      <h2 className="counter title"><CountUp value={30} />+</h2>
      <span>Years of quality and manufacturing experience</span>
    </div>
  )
}

function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Sterling Foster Consulting"
        backdrop="About Us"
        title={<>Helping manufacturers and warehouses build <br />stronger quality systems.</>}
      />
      <div className="about-sterling-large-image">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="large-image-bottm-breadcrumb">
                <Img src="/images/about/16.webp" alt="Quality consultants reviewing work together" priority />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rts-about-area-two rts-section-gap">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <Experience className="counter-about-mobile-only" />
              <div className="left-thumbnail-about-area-two">
                <Img src="/images/about/04.webp" alt="Manufacturing quality consulting" />
                <div className="small-image">
                  <Img src="/images/about/05.webp" alt="Audit readiness and QMS support" />
                </div>
                <Experience className="counter-about-desktop-only" />
              </div>
            </div>
            <div className="col-lg-6 mt_sm--80 mt_md--80">
              <div className="about-inner-content-two">
                <SectionTitle
                  backdrop="About Us"
                  eyebrow="Who We Are"
                  title="Practical consulting for audit readiness, compliance, and continuous improvement"
                />
                <div className="about-between-wrapper">
                  <p className="disc">
                    Sterling Foster Consulting supports manufacturing companies, 3PL logistics
                    warehouses, educational school systems, and other office or work environments that
                    strive for systemic improvement. Using process-based continuous improvement
                    tools, including but not limited to AS/IATF/ISO 9001 auditing, documentation and
                    implementation assistance. Sterling Foster Consulting has had success with
                    business scale and scope expansions. They have implemented Lean systems such as
                    Kanban, 5S systems, and Value Stream Mapping to identify and reduce waste.
                  </p>
                  <p className="disc mt--15">
                    Our approach is straightforward and built for real production environments. We can
                    identify and help to correct the systemic gaps in your ISO Quality Management
                    System. We can identify risks and opportunities, strengthen operating and
                    verification processes, and/or train ISO 9001 Internal Auditors to the intent and
                    timeline for ISO 9001:2026 Standard.
                  </p>
                  <CheckList
                    items={[
                      'Internal audits and focused gap assessments',
                      'Documentation and documentation support',
                      'Corrective action and audit readiness guidance',
                    ]}
                  />
                </div>
                <CallAndSign>
                  <Link to="/contact" className="rts-btn btn-primary">Schedule a Consultation</Link>
                </CallAndSign>
              </div>
            </div>
          </div>
        </div>
        <AboutShapes />
      </div>

      <div className="rts-team-area rts-section-gapBottom pt--40">
        <div className="container">
          <div className="row">
            <SectionTitle className="center" backdrop="Approach" eyebrow="How We Work" title="Built for real manufacturing environments" />
          </div>
          <div className="row pt--50">
            {approach.map((step) => (
              <div className="col-lg-4 col-md-6 mb--30" key={step.title}>
                <div className="team-single-one-start">
                  <div className="single-details approach-card">
                    <h5 className="title">{step.title}</h5>
                    <p>{step.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="business-goal-area-2 rts-section-gapBottom">
        <div className="container pt--30">
          <div className="row">
            <div className="col-lg-6">
              <div className="consultancy-style-one">
                <SectionTitle
                  className="mb--40 left"
                  backdrop="Why Us"
                  eyebrow="A Practical Quality Partner"
                  title="Support that helps teams reduce risk and improve consistency"
                />
                <IconPoint
                  icon="/images/about/icons/01.svg"
                  title="Audit-Focused Support"
                  text="We help manufacturers prepare for ISO and customer audits with stronger documentation, clearer accountability, and focused action plans."
                />
                <IconPoint
                  icon="/images/about/icons/02.svg"
                  title="Quality System Improvement"
                  text="We work to improve the effectiveness of your QMS so procedures, records, and actual practices align more consistently."
                />
                <IconPoint
                  last
                  icon="/images/about/icons/01.svg"
                  title="Real-World Manufacturing Experience"
                  text="Our work is grounded in the realities of CNC machining, screw machining, Electro-Mechanical Assembly operations, and day-to-day production demands."
                />
                <Reveal className="button-wrapper mt--40">
                  <Link to="/contact" className="rts-btn btn-primary">Contact Us</Link>
                </Reveal>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="thumbnail-business-area-right-two">
                <div className="large-thumbnail">
                  <Img src="/images/about/manu.webp" alt="Machinery on a manufacturing floor" />
                </div>
                <div className="small-thumbnail images-r">
                  <Img src="/images/about/support.webp" alt="Quality systems consulting" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rts-client-review-area rts-section-gapBottom">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title-area-between-wrapper">
                <SectionTitle
                  className="mb--40 left"
                  backdrop="Value"
                  eyebrow="What Clients Can Expect"
                  title="Clear, useful support for quality improvement"
                />
              </div>
            </div>
          </div>
          <div className="row g-4">
            {expectations.map((item) => (
              <div className="col-lg-4" key={item.title}>
                <div className="testimonials-main-wrapper-two h-100">
                  <div className="right-content-testimonials">
                    <p className="disc">{item.text}</p>
                    <div className="name-desig">
                      <h6 className="title">{item.title}</h6>
                      <p>{item.note}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SupportAreas
        areas={['Internal Audits', 'Audit Readiness', 'Documentation', 'Corrective Action', 'Compliance Support', 'Manufacturing Quality']}
      />
      <EmailCta
        eyebrow="Let’s Talk"
        title="Need help preparing for an audit or improving your QMS?"
        message="Request consultation- about page"
        buttonLabel="Schedule a Consultation"
      />
    </>
  )
}
