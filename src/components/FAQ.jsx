import { useState } from 'react'
import { colors } from '../styles/colors.js'
import { faqItems } from '../data/content.js'

export default function FAQ() {
  // Mirrors the original: each question opens/closes independently, with
  // the first one expanded by default.
  const [open, setOpen] = useState(() => faqItems.map((_, i) => i === 0))

  const toggle = (i) => {
    setOpen((prev) => {
      const next = prev.slice()
      next[i] = !next[i]
      return next
    })
  }

  return (
    <section id="faq" style={{ background: colors.cream, padding: 'clamp(72px,9vw,140px) 0' }}>
      <div
        data-split=""
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          padding: '0 clamp(20px,4vw,48px)',
          display: 'grid',
          gridTemplateColumns: '0.6fr 1.4fr',
          gap: 'clamp(28px,5vw,80px)',
          alignItems: 'start',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'Helvetica,Arial,sans-serif',
              fontSize: 11.5,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: colors.blue,
              marginBottom: 22,
            }}
          >
            FAQ
          </div>
          <h2
            style={{
              fontFamily: 'Helvetica,Arial,sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(30px,3.4vw,44px)',
              lineHeight: 1.04,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            Questions we are usually asked.
          </h2>
        </div>

        <div>
          {faqItems.map((item, i) => {
            const isOpen = open[i]
            return (
              <div
                key={item.question}
                style={{
                  borderTop: `1px solid ${colors.border}`,
                  borderBottom: i === faqItems.length - 1 ? `1px solid ${colors.border}` : 'none',
                }}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="faq-toggle"
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 24,
                    padding: '26px 0',
                    background: 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Helvetica,Arial,sans-serif',
                      fontWeight: 600,
                      fontSize: 'clamp(17px,1.6vw,21px)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {item.question}
                  </span>
                  <span
                    style={{
                      flex: 'none',
                      width: 34,
                      height: 34,
                      border: `1px solid ${colors.borderInput}`,
                      display: 'grid',
                      placeItems: 'center',
                      fontFamily: 'Helvetica,Arial,sans-serif',
                      fontSize: 15,
                    }}
                  >
                    {isOpen ? '–' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <p
                    style={{
                      margin: 0,
                      padding: '0 clamp(0px,6vw,90px) 30px 0',
                      fontSize: 16.5,
                      lineHeight: 1.75,
                      color: colors.slateMuted,
                      maxWidth: '70ch',
                      textWrap: 'pretty',
                    }}
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
