import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import type { Swiper as SwiperInstance } from 'swiper'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'
import { services } from '@/data/services'
import { Icon } from './Icon'
import { Img } from './Img'

const heroSlides = [
  {
    background: '',
    eyebrow: 'Welcome to Sterling Foster Consulting',
    title: 'ISO 9001 & Quality Management Consulting That Improves Performance',
    text: 'Practical consulting for all industries, business operations, and school districts that seek ISO 9001 Certification, improved performance to customer-specific KPI metrics, or improved systemic performances and customer satisfaction.',
    action: { to: '/contact', label: 'Schedule a Consultation' },
    // The first slide holds; the rest cycle quickly.
    delay: 120_000,
  },
  {
    background: 'two',
    eyebrow: 'Experienced Quality Leadership',
    title: 'Prepare for Audits with Greater Confidence',
    text: 'Sterling Foster helps organizations strengthen documentation, improve audit programs, close system gaps, and prepare for internal, customer, and certification audits.',
    action: { to: '/service', label: 'Explore Services' },
    delay: 3000,
  },
  {
    background: 'three',
    eyebrow: 'Results-Driven Quality Support',
    title: 'Reduce Cost of Poor Quality and Strengthen Your QMS',
    text: 'With over 30 years of quality management experience, Sterling provides practical support that improves process effectiveness, customer satisfaction, and continual improvement.',
    action: { to: '/contact', label: 'Contact Sterling' },
    delay: 3000,
  },
] as const

const shapes = ['shape-one', 'shape-two', 'shape-three', 'shape-four']

export function HeroCarousel() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null)

  return (
    <div className="banner-swiper-two">
      <Swiper
        className="mySwiper-banner-two"
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={0}
        loop
        autoplay={{ disableOnInteraction: false, pauseOnMouseEnter: true }}
        onSwiper={setSwiper}
      >
        {heroSlides.map((slide, index) => {
          const Title = index === 0 ? 'h1' : 'h2'
          return (
            <SwiperSlide key={slide.title} data-swiper-autoplay={slide.delay}>
              <div className={`rts-banner-area-two ${slide.background} rts-section-gap bg_image`}>
                <div className="container">
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="banner-inner-two-content">
                        <p className="pre-title">{slide.eyebrow}</p>
                        <Title className="title">{slide.title}</Title>
                        <p className="disc">{slide.text}</p>
                        <Link to={slide.action.to} className="rts-btn btn-primary btn-white">
                          {slide.action.label}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="shape-area-start">
                  {shapes.map((shape, i) => (
                    <div className={`shape ${shape}`} key={shape}>
                      <Img src={`/images/banner/shape/0${i + 1}.webp`} alt="" />
                    </div>
                  ))}
                </div>
              </div>
            </SwiperSlide>
          )
        })}
        <button type="button" className="swiper-button-next" aria-label="Next slide" onClick={() => swiper?.slideNext()}>
          <Icon name="chevron-right" />
        </button>
        <button type="button" className="swiper-button-prev" aria-label="Previous slide" onClick={() => swiper?.slidePrev()}>
          <Icon name="chevron-left" />
        </button>
      </Swiper>
    </div>
  )
}

export function ServicesCarousel() {
  return (
    <div className="service-style-swiper-wrapper-two">
      <Swiper
        className="mySwiper-service-1"
        modules={[Pagination]}
        slidesPerView={1}
        spaceBetween={30}
        loop
        speed={1000}
        pagination={{ clickable: true }}
        breakpoints={{
          767: { slidesPerView: 2 },
          1300: { slidesPerView: 3, centeredSlides: true },
        }}
      >
        {services.map((service) => (
          <SwiperSlide key={service.slug}>
            <div className="single-service-signle-wrapper">
              <div className="icons"><Img src={service.card.icon} alt="" /></div>
              <div className="information">
                <h5 className="title">{service.title}</h5>
                <p className="disc">{service.card.text}</p>
                <Link to="/$slug" params={{ slug: service.slug }} className="arrow-right" aria-label={`Read more about ${service.title}`}>
                  <Icon name="arrow-right" />
                  <span>Read More</span>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

const credentials = [
  {
    text: 'Sterling Foster brings over 30 years of Quality Management experience and has held leadership roles across aerospace, automotive, medical device, manufacturing, and warehouse environments.',
    role: <>Founder | <b>Senior Quality Consultant</b></>,
  },
  {
    text: 'His background includes ISO 9001:2015 based audits, Lean / Six Sigma initiatives, and support for PPAP, APQP, Aerospace pFMEA, and Medical Device IQ, OQ, and PQ readiness tools.',
    role: <>Quality Systems & <b>Audit Consultant</b></>,
  },
  {
    text: 'Sterling helps clients improve quality, reduce inspection time, strengthen corrective action, improve customer satisfaction, and lower the cost of poor quality.',
    role: <b>Sterling Foster Consulting</b>,
  },
]

const pad = (value: number) => String(value).padStart(2, '0')

export function CredentialsCarousel() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null)
  const [active, setActive] = useState(0)

  return (
    <div className="rts-client-review-area rts-section-gapBottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="title-area-between-wrapper">
              <div className="title-style-two mb--40 left">
                <span className="bg-content" aria-hidden="true">Expertise</span>
                <span className="pre">Trusted Experience</span>
                <h2 className="title">Built on Decades of Quality Leadership</h2>
              </div>
              <div className="pagination-wrapper">
                <div className="slide-count" aria-live="polite">
                  <b>{pad(active + 1)}</b> /{' '}
                  {pad(credentials.length)}
                </div>
                <button type="button" className="swiper-button-next" aria-label="Next" onClick={() => swiper?.slideNext()}>
                  <Icon name="arrow-right" />
                </button>
                <button type="button" className="swiper-button-prev" aria-label="Previous" onClick={() => swiper?.slidePrev()}>
                  <Icon name="arrow-left" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="testimonials-wrapper-swiper-demo-2">
              <Swiper
                className="mySwiper-testimonials-dmeo-2"
                loop
                speed={1000}
                onSwiper={setSwiper}
                onSlideChange={(instance) => setActive(instance.realIndex)}
              >
                {credentials.map((credential) => (
                  <SwiperSlide key={credential.text}>
                    <div className="testimonials-main-wrapper-two">
                      <div className="left-thumbnail">
                        <Img className="logo-mobile-scale" src="/images/logo/sf_logo_white.svg" alt="" />
                      </div>
                      <div className="right-content-testimonials">
                        <p className="disc">{credential.text}</p>
                        <div className="name-desig">
                          <h6 className="title">Sterling Foster</h6>
                          <p>{credential.role}</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
