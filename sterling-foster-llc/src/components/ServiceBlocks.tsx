import { Link } from '@tanstack/react-router'
import type { ServiceBlock } from '@/data/service-pages'
import { Faq } from './Faq'
import { Icon } from './Icon'
import { Img } from './Img'

/** Renders the body of a service page from its content blocks. */
export function ServiceBlocks({ blocks }: { blocks: ServiceBlock[] }) {
  return blocks.map((block, index) => {
    switch (block.type) {
      case 'heading':
        return <h3 key={index} className={`title${index ? ' mt--50' : ''}`}>{block.text}</h3>
      case 'text':
        return (
          <p key={index} className={`disc${blocks[index + 1]?.type === 'list' ? ' mb-0' : ''}`}>
            {block.text}
          </p>
        )
      case 'list': {
        const List = block.ordered ? 'ol' : 'ul'
        return (
          <List key={index} className="ps-4 mb-5">
            {block.items.map((item) => <li key={item}>{item}</li>)}
          </List>
        )
      }
      case 'features':
        return (
          <div key={index} className="service-short-main-wrapper mb--30">
            {block.items.map((item) => (
              <div className="single-short-service" key={item.title}>
                <div className="icon"><Img src={item.icon} alt="" /></div>
                <div className="inner-content">
                  <h5 className="title-sm">{item.title}</h5>
                  <p className="disc">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        )
      case 'step':
        return (
          <div key={index} className="single-step-service-details">
            <div className="thumbnail"><Img {...block.image} /></div>
            <div className="inner"><h5 className="title-f">{block.title}</h5></div>
            <div className="feature">
              {block.points.map((point) => <p className="single" key={point}>{point}</p>)}
            </div>
          </div>
        )
      case 'faq':
        return <Faq key={index} items={block.items} className="mt--50" />
      case 'focusAreas':
        return (
          <div key={index} className="pricing-list-style-wrapper service-details-page mt--50">
            {block.items.map((area) => (
              <div className="single-list-pricing-area" key={area.title}>
                <div className="pricing-area">
                  <div className="head">
                    <span>Focus Area</span>
                    <h3 className="title">{area.title}</h3>
                  </div>
                </div>
                <div className="feature-button-wrapper">
                  <div className="feature-area-wrapper">
                    <div className="feature-row-wrapper">
                      {area.points.map((point) => (
                        <div className="signle" key={point}>
                          <Icon name="check" />
                          <p>{point}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link to="/contact" className="rts-btn btn-primary btn-white">Discuss This Area</Link>
                </div>
              </div>
            ))}
          </div>
        )
    }
  })
}
