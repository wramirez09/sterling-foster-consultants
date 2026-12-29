import { Link } from '@tanstack/react-router'
import { InnerFooter } from './Footer'

export function NotFound() {
  return (
    <>
      <main className="rts-coming-soon-area rts-section-gap d-flex align-items-center">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="page-not-found-main">
                <h1 className="title">404</h1>
                <h3 className="para">Page Not Found</h3>
                <p>Sorry, the page you are looking for has been moved or removed.</p>
                <Link to="/" className="rts-btn btn-primary">Go Back Home</Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <InnerFooter />
    </>
  )
}
