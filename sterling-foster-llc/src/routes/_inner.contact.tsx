import { createFileRoute } from '@tanstack/react-router'
import { ConsultationForm } from '@/components/ConsultationForm'
import { OfficeMap } from '@/components/Footer'
import { Icon } from '@/components/Icon'
import { ClientLogos, EmailCta, PageBanner } from '@/components/sections'
import { contact } from '@/data/site'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/_inner/contact')({
  head: () =>
    seo({
      title: 'Contact Us - Sterling Foster Consulting',
      description:
        'Contact Sterling Foster Consulting for quality management consulting services. Located in Buffalo Grove, IL. Call (847) 704-0221 or email sterling.foster@sterlingfoster.co for expert quality consulting support.',
      path: '/contact',
    }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact Sterling Foster Consulting"
        backdrop="Contact Us"
        title={<>Let’s talk about your audit <br />or quality improvement goals.</>}
      />
      <div className="rts-contact-area-in-page">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="contact-info-area-wrapper-p">
                <div className="single-contact-info">
                  <div className="icon"><Icon name="phone" /></div>
                  <div className="info-wrapper">
                    <span>Call Sterling Foster Consulting</span>
                    <a href={contact.phoneHref}>{contact.phone}</a>
                  </div>
                </div>
                <div className="single-contact-info">
                  <div className="icon"><Icon name="mail" /></div>
                  <div className="info-wrapper">
                    <span>Email Us</span>
                    <a href={contact.emailHref}>{contact.email}</a>
                  </div>
                </div>
                <div className="single-contact-info">
                  <div className="icon"><Icon name="pin" /></div>
                  <div className="info-wrapper">
                    <span>Our Location</span>
                    <a href={contact.mapHref} target="_blank" rel="noreferrer">
                      {contact.addressLines[0]} <br />{contact.addressLines[1]}
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="contact-form-p"><ConsultationForm page="contact page" /></div>
            </div>
          </div>
        </div>
      </div>
      <div className="google-map-area rts-section-gapTop">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="google-map"><OfficeMap size={600} /></div>
            </div>
          </div>
        </div>
      </div>
      <ClientLogos />
      <EmailCta
        eyebrow="Subscribe Newsletter"
        title="Stay Updated with the Latest News!"
        message="Request consultation - contact page"
        buttonLabel="Subscribe Now"
      />
    </>
  )
}
