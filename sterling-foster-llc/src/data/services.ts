export type ServiceSummary = {
  /** Also the URL: these match the paths of the previous static site. */
  slug: string
  title: string
  /** Header mega menu entry. */
  menu: { icon: string; text: string }
  /** Home page carousel card. */
  card: { icon: string; text: string }
}

/**
 * Loaded on every page by the header, so keep it small. The page copy lives in
 * service-pages.ts and is only fetched by the service route.
 */
export const services: ServiceSummary[] = [
  {
    slug: 'internal-audits',
    title: 'Internal Audits',
    menu: {
      icon: '/images/service/04.svg',
      text: 'Planned, objective internal audits for CNC machining, screw machining, and Electro-Mechanical Assembly operations.'
    },
    card: {
      icon: '/images/service/icons/01.svg',
      text: 'Planned, objective internal audits for CNC machining, screw machining, and Electro-Mechanical Assembly operations that evaluate conformity, process effectiveness, documentation, and follow-up actions.'
    }
  },
  {
    slug: 'documentation',
    title: 'Documentation',
    menu: {
      icon: '/images/service/05.svg',
      text: 'Improve documentation, process effectiveness, quality objectives, work instructions, and management review inputs.'
    },
    card: {
      icon: '/images/service/icons/02.svg',
      text: 'Improve process documentation, quality objectives, work instructions, management review inputs, and overall system effectiveness.'
    }
  },
  {
    slug: 'corrective-action',
    title: 'Corrective Action',
    menu: {
      icon: '/images/service/06.svg',
      text: 'Strengthen root cause investigation, containment, corrective action, and effectiveness review to prevent recurrence.'
    },
    card: {
      icon: '/images/service/icons/03.svg',
      text: 'Strengthen root cause investigation, containment, corrective action, and effectiveness review to prevent recurrence and reduce quality costs.'
    }
  },
  {
    slug: 'quality',
    title: 'Quality',
    menu: {
      icon: '/images/service/07.svg',
      text: 'Prepare for upcoming ISO or customer audits with focused gap review, documentation checks, and action planning.'
    },
    card: {
      icon: '/images/service/icons/01.svg',
      text: 'Prepare for upcoming ISO or customer audits with focused gap review, documentation checks, and prioritized action planning.'
    }
  },
  {
    slug: 'quality-support',
    title: 'Quality Support',
    menu: {
      icon: '/images/service/12.svg',
      text: 'Flexible support for production environments, process review, inspection readiness, and ongoing quality system needs.'
    },
    card: {
      icon: '/images/service/icons/02.svg',
      text: 'Flexible ongoing support for quality systems, process review, production environments, and off-site day-to-day quality engineering needs.'
    }
  }
]
