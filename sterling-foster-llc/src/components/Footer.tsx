import { Link } from '@tanstack/react-router'
import { contact, SITE_NAME, summary } from '@/data/site'
import { EmailForm } from './EmailForm'
import { Icon } from './Icon'
import { Img } from './Img'

function Address() {
  return (
    <>
      {contact.addressLines[0]}{' '}
      <br />
      {contact.addressLines[1]}
    </>
  )
}

function QuickLinks() {
  return (
    <div className="quick-link-inner">
      <ul className="links">
        <li><Link to="/"><Icon name="arrow-right" />Home</Link></li>
        <li><Link to="/about"><Icon name="arrow-right" />About</Link></li>
        <li><Link to="/service"><Icon name="arrow-right" />Services</Link></li>
        <li><Link to="/$slug" params={{ slug: 'internal-audits' }}><Icon name="arrow-right" />Internal Audits</Link></li>
        <li><Link to="/$slug" params={{ slug: 'documentation' }}><Icon name="arrow-right" />Documentation</Link></li>
      </ul>
      <ul className="links margin-left-70">
        <li><Link to="/$slug" params={{ slug: 'corrective-action' }}><Icon name="arrow-right" />Corrective Action</Link></li>
        <li><Link to="/$slug" params={{ slug: 'quality' }}><Icon name="arrow-right" />Quality</Link></li>
        <li><Link to="/$slug" params={{ slug: 'quality-support' }}><Icon name="arrow-right" />Quality Support</Link></li>
        <li><Link to="/contact"><Icon name="arrow-right" />Contact</Link></li>
      </ul>
    </div>
  )
}

function Copyright() {
  // The year is rendered at build time and corrected on hydration.
  return (
    <p>
      {SITE_NAME}, LLC © <span suppressHydrationWarning>{new Date().getFullYear()}</span>. All
      rights reserved.
    </p>
  )
}

export function InnerFooter() {
  return (
    <footer className="footer-8-area-bg bg_image pt--65">
      <div className="container pb--65">
        <div className="row">
          <div className="col-lg-3">
            <div className="footer-logo-area-left-8">
              <Link to="/" className="logo">
                <Img src="/images/logo/sf_logo_white.svg" alt="Sterling Foster Consulting home" />
              </Link>
              <p className="disc">{summary}</p>
            </div>
          </div>
          <div className="offset-lg-1 col-lg-4">
            <div className="footer-one-single-wized">
              <div className="wized-title">
                <h5 className="title">Quick Links</h5>
                <Img src="/images/footer/under-title.webp" alt="" />
              </div>
              <QuickLinks />
            </div>
          </div>
          <div className="offset-lg-1 col-lg-3">
            <div className="footer-one-single-wized">
              <div className="wized-title">
                <h5 className="title">Contact Us</h5>
                <Img src="/images/footer/under-title.webp" alt="" />
              </div>
              <div className="quick-link-inner d-block">
                <div className="signle-footer-contact-8">
                  <div className="icon"><Icon name="phone" /></div>
                  <div className="inner-content">
                    <h5 className="title">Call Sterling</h5>
                    <a href={contact.phoneHref}>{contact.phone}</a>
                  </div>
                </div>
                <div className="signle-footer-contact-8">
                  <div className="icon"><Icon name="mail" /></div>
                  <div className="inner-content">
                    <h5 className="title">Email</h5>
                    <a href={contact.emailHref}>{contact.email}</a>
                  </div>
                </div>
                <div className="signle-footer-contact-8">
                  <div className="icon"><Icon name="pin" /></div>
                  <div className="inner-content">
                    <h5 className="title">Office</h5>
                    <a href={contact.mapHref} target="_blank" rel="noreferrer"><Address /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="copyright-area-main-wrapper">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="copyright-8-wrapper"><Copyright /></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function HomeFooter() {
  return (
    <footer className="rts-footer-area footer-two mt-dec-footer-map bg-footer-two bg_image">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="map-area-main-wrapper">
              <div className="row">
                <div className="col-lg-7">
                  <div className="map-area-main-footer-two"><OfficeMap size={625} /></div>
                </div>
                <div className="col-lg-5">
                  <div className="map-information-2-footer">
                    <h5 className="title-main">Contact Sterling Foster Consulting</h5>
                    <Img className="line" src="/images/footer/02.svg" alt="" />
                    <div className="contact-information-main-wrapper">
                      <div className="signle-contact-information">
                        <div className="icon"><Icon name="phone" /></div>
                        <div className="information-wrapper">
                          <span>Call Sterling Foster Consulting</span>
                          <a href={contact.phoneHref}><h6 className="title">{contact.phone}</h6></a>
                        </div>
                      </div>
                      <div className="signle-contact-information">
                        <div className="icon"><Icon name="mail" /></div>
                        <div className="information-wrapper">
                          <span>Email</span>
                          <a href={contact.emailHref}><h6 className="title">{contact.email}</h6></a>
                        </div>
                      </div>
                      <div className="signle-contact-information">
                        <div className="icon"><Icon name="pin" /></div>
                        <div className="information-wrapper">
                          <span>Office</span>
                          <a href={contact.mapHref} target="_blank" rel="noreferrer">
                            <h6 className="title"><Address /></h6>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container bg-shape-f1">
        <div className="row pt--120 pt_sm--80 pb--80 pb_sm--40">
          <div className="col-xl-4 col-md-6 col-sm-12 col-12">
            <div className="footer-one-single-wized mid-bg">
              <div className="wized-title">
                <h5 className="title">Consultation Hours</h5>
                <Img src="/images/footer/01.svg" alt="" />
              </div>
              <div className="opening-time-inner">
                <div className="single-opening">
                  <p className="day">Monday - Friday</p>
                  <p className="time">Business Hours</p>
                </div>
                <div className="single-opening">
                  <p className="day">Consultations</p>
                  <p className="time">By Appointment</p>
                </div>
                <div className="single-opening mb--30 mb_sm--10">
                  <p className="day">Scheduling</p>
                  <p className="time">Call or Email</p>
                </div>
                <Link to="/contact" className="rts-btn btn-primary btn-white">Contact Sterling</Link>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-md-6 col-sm-12 col-12 pl--50 pl_sm--15">
            <div className="footer-one-single-wized">
              <div className="wized-title">
                <h5 className="title">Quick Links</h5>
                <Img src="/images/footer/01.svg" alt="" />
              </div>
              <QuickLinks />
            </div>
          </div>
          <div className="col-xl-4 col-md-6 col-sm-12 col-12">
            <div className="footer-one-single-wized margin-left-65">
              <div className="wized-title">
                <h5 className="title">Get Updates</h5>
                <Img src="/images/footer/01.svg" alt="" />
              </div>
              <div className="body">
                <div className="update-wrapper">
                  <p className="disc">
                    Sign up to receive practical insights on ISO audits, QMS improvement, corrective
                    action, and manufacturing quality support.
                  </p>
                  <EmailForm
                    className="email-footer-area"
                    message="Request consultation - home page"
                    buttonClassName=""
                    buttonLabel="Sign up for updates"
                    iconOnly
                  />
                  <div className="note-area">
                    <p>
                      <span>Note:</span> We respect your privacy and do not share your information.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="rts-copyright-area">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="text-center"><Copyright /></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function OfficeMap({ size }: { size: number }) {
  return (
    <iframe
      title="Map to the Sterling Foster Consulting office"
      src={contact.mapEmbed}
      width={size}
      height={size}
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  )
}
