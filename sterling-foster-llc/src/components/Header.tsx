import { Link, useRouterState } from '@tanstack/react-router'
import { useCallback, useEffect, useRef, useState } from 'react'
import { contact, summary } from '@/data/site'
import { services } from '@/data/services'
import { Icon } from './Icon'
import { Img } from './Img'

const exact = { exact: true }

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sticky, setSticky] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const onService = pathname === '/service' || services.some((s) => pathname === `/${s.slug}`)

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 150)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`header-two header--sticky${sticky ? ' sticky' : ''}`}>
        <div className="header-top">
          <div className="content">
            <div className="left-header-top">
              <p className="top-details">
                Need help preparing for an ISO audit or improving your QMS?{' '}
                <Link to="/contact">
                  Contact Sterling <Icon name="arrow-right" />
                </Link>
              </p>
            </div>
            <div className="right-header-top">
              <div className="working-time">
                <Icon name="clock" />
                <span>Available Monday - Friday</span>
              </div>
            </div>
          </div>
        </div>
        <div className="main-header">
          <div className="content">
            <div className="header-left">
              <Link to="/" className="thumbnail">
                <Img src="/images/logo/sf_logo.webp" alt="Sterling Foster Consulting home" loading="eager" />
              </Link>
              <nav className="nav-area" aria-label="Main">
                <ul>
                  <li className="main-nav">
                    <Link to="/" activeOptions={exact}>Home</Link>
                  </li>
                  <li className={`main-nav has-dropdown mega-menu${onService ? ' active' : ''}`}>
                    <Link to="/service" className={onService ? 'active' : undefined}>Services</Link>
                    <div className="rts-mega-menu service-mega-menu-style">
                      <div className="wrapper">
                        <div className="container">
                          <ul className="mega-menu-item parent-nav mega-menu-grid">
                            {services.map((service) => (
                              <li key={service.slug}>
                                <Link to="/$slug" params={{ slug: service.slug }}>
                                  <div className="single-service-menu">
                                    <div className="icon">
                                      <Img src={service.menu.icon} alt="" />
                                    </div>
                                    <div className="info">
                                      <h5 className="title">{service.title}</h5>
                                      <p className="details">{service.menu.text}</p>
                                    </div>
                                  </div>
                                </Link>
                              </li>
                            ))}
                            <li>
                              <Link to="/contact" className="free-consultation">
                                <div className="single-service-menu">
                                  <div className="info">
                                    <h5 className="title">Schedule a Consultation</h5>
                                    <p className="details">
                                      Discuss your Quality, Documentation, improvement, corrective
                                      action, or manufacturing quality needs.
                                    </p>
                                  </div>
                                </div>
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="main-nav">
                    <Link to="/contact">Contact</Link>
                  </li>
                  <li>
                    <Link to="/about">About</Link>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="header-right">
              <div className="call-area">
                <div className="icon">
                  <Icon name="phone-call" />
                </div>
                <div className="number-area">
                  <span>Call Sterling Foster Consulting</span>
                  <a href={contact.phoneHref}>
                    <h6 className="call">{contact.phone}</h6>
                  </a>
                </div>
              </div>
              <Link to="/contact" className="rts-btn btn-primary">Schedule a Consultation</Link>
              <button
                type="button"
                id="menu-btn"
                className="menu menu-btn rts-btn btn-primary btn-white ml--20"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="side-bar"
                onClick={() => setMenuOpen(true)}
              >
                <Img className="menu-dark" src="/images/icons/menu.webp" alt="" loading="eager" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <SideBar open={menuOpen} onClose={closeMenu} />
    </>
  )
}

function SideBar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.getElementById('menu-btn')?.focus({ preventScroll: true })
    }
  }, [open, onClose])

  return (
    <>
      {/* inert keeps the off-screen panel out of the tab order while closed. */}
      <div id="side-bar" className={`side-bar header-two${open ? ' show' : ''}`} inert={!open}>
        <button
          ref={closeButton}
          type="button"
          className="close-icon-menu"
          aria-label="Close menu"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>
        <div className="rts-sidebar-menu-desktop">
          <Link to="/" className="logo-1" onClick={onClose}>
            <Img className="logo" src="/images/logo/sf_logo.webp" alt="Sterling Foster Consulting home" />
          </Link>
          <div className="body d-none d-xl-block">
            <p className="disc">{summary}</p>
            <div className="get-in-touch">
              <div className="h6 title">Get In Touch</div>
              <div className="wrapper">
                <div className="single">
                  <Icon name="phone" />
                  <a href={contact.phoneHref}>{contact.phone}</a>
                </div>
                <div className="single">
                  <Icon name="mail" />
                  <a href={contact.emailHref}>{contact.email}</a>
                </div>
                <div className="single">
                  <Icon name="pin" />
                  <a href={contact.mapHref} target="_blank" rel="noreferrer">
                    {contact.addressLines.join(' ')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mobile-menu d-block d-xl-none">
          <nav className="nav-main mainmenu-nav mt--30" aria-label="Mobile">
            <ul className="mainmenu metismenu">
              <li>
                <Link to="/" className="main" activeOptions={exact} onClick={onClose}>Home</Link>
              </li>
              <li>
                <Link to="/about" className="main" onClick={onClose}>About</Link>
              </li>
              <li className={`has-droupdown${servicesOpen ? ' mm-active' : ''}`}>
                <button
                  type="button"
                  className="main submenu-toggle"
                  aria-expanded={servicesOpen}
                  aria-controls="mobile-services"
                  onClick={() => setServicesOpen((value) => !value)}
                >
                  Services
                </button>
                <ul id="mobile-services" className="submenu" hidden={!servicesOpen}>
                  <li>
                    <Link to="/service" className="mobile-menu-link" onClick={onClose}>
                      All Services
                    </Link>
                  </li>
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to="/$slug"
                        params={{ slug: service.slug }}
                        className="mobile-menu-link"
                        onClick={onClose}
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <Link to="/contact" className="main" onClick={onClose}>Contact</Link>
              </li>
            </ul>
          </nav>
          <div className="mobile-contact-info">
            <p className="description">{summary}</p>
            <div className="contact-item">
              <Icon name="phone" /> <a href={contact.phoneHref}>{contact.phone}</a>
            </div>
            <div className="contact-item">
              <Icon name="mail" /> <a href={contact.emailHref}>{contact.email}</a>
            </div>
          </div>
        </div>
      </div>
      <div id="anywhere-home" className={open ? 'bgshow' : undefined} onClick={onClose} />
    </>
  )
}
