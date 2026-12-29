import { useId, useState } from 'react'

export function Faq({
  items,
  className = '',
}: {
  items: { question: string; answer: string }[]
  className?: string
}) {
  const id = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className={`accordion faq-wrapper-inner-page ${className}`}>
      {items.map((item, index) => {
        const open = index === openIndex
        return (
          <div className="accordion-item" key={item.question}>
            <h2 className="accordion-header">
              <button
                type="button"
                id={`${id}-q${index}`}
                className={`accordion-button${open ? '' : ' collapsed'}`}
                aria-expanded={open}
                aria-controls={`${id}-a${index}`}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                {String(index + 1).padStart(2, '0')}. {item.question}
              </button>
            </h2>
            <div id={`${id}-a${index}`} role="region" aria-labelledby={`${id}-q${index}`} hidden={!open}>
              <div className="accordion-body">{item.answer}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
