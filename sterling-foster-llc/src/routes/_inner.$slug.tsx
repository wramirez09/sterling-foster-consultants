import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { Icon } from '@/components/Icon'
import { Img } from '@/components/Img'
import { ClientLogos, EmailCta } from '@/components/sections'
import { ServiceBlocks } from '@/components/ServiceBlocks'
import type { ServicePage as ServicePageData } from '@/data/service-pages'
import { services } from '@/data/services'
import { seo } from '@/lib/seo'

/** Preloaded. Same files as the matching .banner-inner-* backgrounds in theme.css. */
const heroImages: Record<ServicePageData['hero']['variant'], string> = {
  audit: '/images/banner/audit.webp',
  documents: '/images/banner/auditR.webp',
  machining: '/images/banner/screw2.webp',
  quality: '/images/banner/auditR.webp',
}

export const Route = createFileRoute('/_inner/$slug')({
  loader: async ({ params }) => {
    // Imported here to keep the page copy out of the main bundle.
    const { getServicePage } = await import('@/data/service-pages')
    const service = getServicePage(params.slug)
    if (!service) throw notFound({ routeId: '__root__' })
    return service
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo({
          title: `${loaderData.heading} - Sterling Foster Consulting`,
          description: loaderData.description,
          path: `/${loaderData.slug}`,
          heroImage: heroImages[loaderData.hero.variant],
        })
      : { meta: [{ title: 'Page Not Found - Sterling Foster Consulting' }, { name: 'robots', content: 'noindex' }] },
  component: ServicePage,
})

const heroStyles: Record<ServicePageData['hero']['variant'], { background: string; panel: string }> = {
  audit: { background: 'banner-inner-service-audit', panel: 'hero-panel-light' },
  documents: { background: 'banner-inner-service-details-1 large-height', panel: '' },
  machining: { background: 'banner-inner-service-details-screw', panel: 'hero-panel-light' },
  quality: { background: 'banner-inner-service-details-1', panel: 'hero-panel-dark' },
}

function ServicePage() {
  const service = Route.useLoaderData()
  const { hero, sidebar } = service
  const style = heroStyles[hero.variant]

  return (
    <>
      <div className="breadcrumb-service-detals-one">
        <div className={sidebar ? 'container-1754' : 'container-full'}>
          <div className={`${style.background} bg_image`}>
            <div className="container">
              <div className="row">
                <div className={style.panel === 'hero-panel-light' ? 'col-lg-6' : 'col-lg-12'}>
                  <div className={`title-area-left ${style.panel}`}>
                    <span className="bg-title">{hero.eyebrow}</span>
                    <h1 className="title">{service.heading}</h1>
                    <p className="disc">{hero.text}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rts-service-details-area-main-bottom">
        <div className="container">
          <div className="row">
            <div className={sidebar ? 'col-xl-8' : 'col-lg-8 offset-lg-2'}>
              <div className={`service-details-left-area${sidebar ? '' : ' mt--0 rts-section-gapTop'}`}>
                {service.image && (
                  <div className="thumbnail"><Img {...service.image} loading="eager" /></div>
                )}
                <ServiceBlocks blocks={service.blocks} />
              </div>
            </div>
            {sidebar && <ServiceSidebar current={service.slug} sidebar={sidebar} />}
          </div>
        </div>
      </div>

      <ClientLogos />
      <EmailCta
        eyebrow="Request a Consultation"
        title={service.cta.title}
        message={service.cta.message}
        buttonLabel="Get Started"
      />
    </>
  )
}

function ServiceSidebar({ current, sidebar }: { current: string; sidebar: NonNullable<ServicePageData['sidebar']> }) {
  // The page being viewed is listed first.
  const ordered = [...services].sort((a, b) => Number(b.slug === current) - Number(a.slug === current))

  return (
    <aside className="col-xl-4 col-md-12 col-sm-12 col-12 mt_lg--60 pl--50 pl_lg--0 pl_md--0 pl-lg-controler pl_sm--0 mt-service-shorter">
      <div className="rts-single-wized Categories service">
        <div className="wized-header"><h5 className="title">Categories</h5></div>
        <div className="wized-body">
          {ordered.map((service) => (
            <ul className="single-categories" key={service.slug}>
              <li>
                <Link to="/$slug" params={{ slug: service.slug }}>
                  {service.title} <Icon name="arrow-right" />
                </Link>
              </li>
            </ul>
          ))}
        </div>
      </div>
      <div className="rts-single-wized download service">
        <div className="wized-header"><h5 className="title">Resources</h5></div>
        <div className="wized-body">
          {sidebar.resources.map((resource) => (
            <div className="single-download-area" key={resource.title}>
              <Img src={resource.icon} alt="" />
              <div className="mid">
                <h6 className="title">{resource.title}</h6>
                <span>{resource.action}</span>
              </div>
              <Link to="/contact" className="rts-btn btn-primary" aria-label={`${resource.action}: ${resource.title}`}>
                <Icon name="arrow-right" />
              </Link>
            </div>
          ))}
        </div>
      </div>
      <div className="rts-single-wized contact service">
        <div className="wized-header">
          <Link to="/"><Img src="/images/logo/sf_logo_white.svg" alt="Sterling Foster Consulting home" /></Link>
        </div>
        <div className="wized-body">
          <h5 className="title">{sidebar.prompt}</h5>
          <Link to="/contact" className="rts-btn btn-primary btn-white">Contact Us</Link>
        </div>
      </div>
    </aside>
  )
}
