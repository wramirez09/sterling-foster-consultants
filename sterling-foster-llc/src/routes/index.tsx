import { createFileRoute, Link } from '@tanstack/react-router'
import { CredentialsCarousel, HeroCarousel, ServicesCarousel } from '@/components/carousels'
import { ConsultationForm } from '@/components/ConsultationForm'
import { EmailForm } from '@/components/EmailForm'
import { HomeFooter } from '@/components/Footer'
import { Img } from '@/components/Img'
import { CountUp, Reveal } from '@/components/Reveal'
import { AboutShapes, CallAndSign, CheckList, IconPoint, SectionTitle } from '@/components/sections'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      title: 'Sterling Foster Consulting | Quality Management Consulting for Manufacturers',
      description:
        'Sterling Foster Consulting – Expert quality management consulting for manufacturers and regulated organizations. Specializing in quality, documentation, corrective action, and manufacturing quality support.',
      path: '/',
      // Same file as .rts-banner-area-two in theme.css.
      heroImage: '/images/banner/slider-banner.webp',
    }),
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <main>
        <HeroCarousel />
        <About />
        <Services />
        <ConsultationBanner />
        <Approach />
        <QuickRequest />
        <CredentialsCarousel />
        <Consultation />
      </main>
      <HomeFooter />
    </>
  )
}

function About() {
  return (
    <div className="rts-about-area-two rts-section-gap">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="left-thumbnail-about-area-two">
              <Img src="/images/about/about_1.webp" alt="Quality technician on a manufacturing floor" />
              <div className="small-image">
                <Img src="/images/about/about_2.webp" alt="Industrial production equipment" />
              </div>
              <div className="counter-about-area">
                <h2 className="counter title"><CountUp value={30} />+</h2>
                <span>Years of Experience</span>
              </div>
            </div>
          </div>
          <div className="col-lg-6 mt_sm--80 mt_md--80">
            <div className="about-inner-content-two">
              <SectionTitle
                backdrop="About Sterling Foster"
                eyebrow="More About Sterling"
                title="Experienced Quality Leadership Focused on Real Operational Improvement"
              />
              <div className="about-between-wrapper">
                <p className="disc">
                  Sterling Foster is a results-driven quality professional with over 30 years of
                  Quality Management experience. He is a Certified Manager of Quality and
                  Organizational Excellence, an ISO 9001:2015 Lead Auditor, and an IATF 16949:2016
                  Lead Auditor. Sterling has held leadership positions in manufacturing and warehouse
                  environments, including Director of Quality, Quality Manager, and Quality Systems
                  Leader in aerospace, automotive, and medical device environments. He also brings
                  practical experience supporting CNC machining, screw machining, and
                  Electro-Mechanical Assembly manufacturing operations.
                </p>
                <CheckList
                  items={[
                    '30+ Years of Quality Management Experience',
                    'ISO 9001:2015 & IATF 16949 Lead Auditor',
                    'CNC Machining, Screw Machining & Electro-Mechanical Experience',
                  ]}
                />
              </div>
              <CallAndSign>
                <p className="m-0">Sterling Foster</p>
                <p className="m-0"><small>Founder | Senior Quality Consultant</small></p>
              </CallAndSign>
            </div>
          </div>
        </div>
      </div>
      <AboutShapes />
    </div>
  )
}

function Services() {
  return (
    <div className="rts-service-area pt--40 pb--60">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <SectionTitle
              className="center"
              backdrop="Services"
              eyebrow="Core Services"
              title="Quality Consulting Services Designed to Strengthen Your QMS"
            />
          </div>
        </div>
      </div>
      <div className="container-2 mt--30">
        <div className="row">
          <div className="col-lg-12">
            <div className="service-bg-style-one-wrapper">
              <div className="row">
                <div className="col-lg-12"><ServicesCarousel /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ConsultationBanner() {
  return (
    <div className="rts-call-to-action-area-two bg_image">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="cta-style-two-area">
              <h3 className="title">
                Let’s discuss how to strengthen your quality system
                <br /> and prepare for your next audit
              </h3>
              <Link to="/contact" className="rts-btn btn-primary btn-white">Schedule a Consultation</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Approach() {
  return (
    <div className="business-goal-area-2 rts-section-gap">
      <div className="container pt--30">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="consultancy-style-one">
              <SectionTitle
                className="mb--40 left"
                backdrop="Why Sterling"
                eyebrow="A Practical Consulting Approach"
                title="Focused Support Across the Areas That Matter Most"
              />
              <IconPoint
                icon="/images/about/icons/01.svg"
                title="Process Control for Precision Manufacturing"
                text="Support for process-driven environments such as CNC machining, screw machining, and electro-mechanical manufacturing, with focus on documented processes, work instructions, inspection readiness, and measurable performance."
              />
              <IconPoint
                last
                icon="/images/about/icons/02.svg"
                title="Quality, Corrective Action & Improvement"
                text="Improve readiness for audits by strengthening corrective action, management review, process performance tracking, and objective evidence across production and quality activities."
              />
              <Reveal className="button-wrapper mt--40">
                <Link to="/contact" className="rts-btn btn-primary">Contact Sterling</Link>
              </Reveal>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="thumbnail-business-area-right-two">
              <div className="large-thumbnail">
                <Img src="/images/about/about_4.webp" alt="Manufacturing environment" />
              </div>
              <div className="small-thumbnail images-r">
                <Img src="/images/about/about_3.webp" alt="Quality consulting discussion" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function QuickRequest() {
  return (
    <div className="rts-cta-area-one rts-section-gapBottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="cta-main-area-wrapper-one bg_image">
              <div className="left-areas">
                <span className="pre">Need Quality Support?</span>
                <h3 className="title">Request a Consultation</h3>
              </div>
              <div className="right-area">
                <EmailForm
                  className="inpur-area-main"
                  message="Request consultation"
                  buttonLabel="Get Started"
                  buttonClassName="rts-btn btn-primary"
                  placeholder="Your Email Address"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Consultation() {
  return (
    <div className="appoinment-area-start rts-section-gapBottom">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="appoinment-wrapper-one-start">
              <SectionTitle
                className="mb--40 left"
                backdrop="Consultation"
                eyebrow="Request a Consultation"
                title="Let’s Talk About Your Audit or Quality Improvement Goals"
              />
              <ConsultationForm page="home page" />
            </div>
          </div>
          <div className="col-lg-5">
            <div className="appoinment-thumbnail">
              <Img src="/images/about/about_5.webp" alt="Quality professional in a hard hat" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
