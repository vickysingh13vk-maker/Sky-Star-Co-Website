import { colors } from '../styles/colors.js'
import { services } from '../data/content.js'

export default function WhatWeDo() {
  return (
    <section id="what-we-do" style={{ background: colors.cream, padding: 'clamp(72px,9vw,140px) 0' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 clamp(20px,4vw,48px)' }}>
        <div
          data-split=""
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: 'clamp(32px,5vw,80px)',
            alignItems: 'start',
            paddingBottom: 'clamp(48px,6vw,88px)',
            borderBottom: `1px solid ${colors.border}`,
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
              From Requirement to Delivery
            </div>
            <h2
              style={{
                fontFamily: 'Helvetica,Arial,sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(32px,4.2vw,58px)',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
                margin: 0,
                textWrap: 'balance',
              }}
            >
              Sourcing is only the beginning.
            </h2>
          </div>
          <div style={{ maxWidth: '60ch' }}>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: colors.slate, margin: '0 0 18px' }}>
              Finding a supplier is one thing.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: colors.slate, margin: '0 0 18px', textWrap: 'pretty' }}>
              Knowing which supplier to work with, agreeing the product details, managing the order and
              arranging the shipment is another.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: colors.ink, fontWeight: 600, margin: '0 0 18px' }}>
              That is where Sky Star can help.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: colors.slate, margin: 0, textWrap: 'pretty' }}>
              We bring sourcing, trading support and freight coordination together, giving you a clearer and
              more straightforward way to manage international purchasing.
            </p>
          </div>
        </div>

        <div data-service-grid="" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          {services.map((service, i) => {
            const rightCol = i % 2 === 1
            const bottomRow = i >= services.length - 2
            return (
              <div
                key={service.title}
                style={{
                  padding: rightCol
                    ? 'clamp(34px,4vw,56px) 0 clamp(34px,4vw,56px) clamp(24px,3vw,56px)'
                    : 'clamp(34px,4vw,56px) clamp(24px,3vw,56px) clamp(34px,4vw,56px) 0',
                  borderBottom: bottomRow ? 'none' : `1px solid ${colors.border}`,
                  borderRight: rightCol ? 'none' : `1px solid ${colors.border}`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Material Symbols Outlined'",
                    fontSize: 36,
                    lineHeight: 1,
                    color: colors.blue,
                    marginBottom: 22,
                  }}
                >
                  {service.icon}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 20 }}>
                  <span
                    style={{
                      fontFamily: 'Helvetica,Arial,sans-serif',
                      fontWeight: 700,
                      fontSize: 13,
                      letterSpacing: '0.1em',
                      color: '#B0AA9E',
                    }}
                  >
                    {service.number}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'Helvetica,Arial,sans-serif',
                      fontWeight: 700,
                      fontSize: 'clamp(21px,2vw,27px)',
                      letterSpacing: '-0.01em',
                      margin: 0,
                    }}
                  >
                    {service.title}
                  </h3>
                </div>
                {service.lead && (
                  <p style={{ fontSize: 16.5, lineHeight: 1.7, color: colors.ink, fontWeight: 600, margin: '0 0 12px' }}>
                    {service.lead}
                  </p>
                )}
                <p
                  style={{
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: colors.slateMuted,
                    margin: service.body2 ? '0 0 12px' : 0,
                    maxWidth: '46ch',
                    textWrap: 'pretty',
                  }}
                >
                  {service.body}
                </p>
                {service.body2 && (
                  <p style={{ fontSize: 16, lineHeight: 1.7, color: colors.slateMuted, margin: 0, maxWidth: '46ch', textWrap: 'pretty' }}>
                    {service.body2}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        <div style={{ paddingTop: 'clamp(34px,4vw,56px)', borderTop: `1px solid ${colors.border}` }}>
          <a
            href="#contact"
            className="btn-primary-dark"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: 56,
              padding: '0 30px',
              fontFamily: 'Helvetica,Arial,sans-serif',
              fontSize: 14,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
            Request a Quote
          </a>
        </div>
      </div>
    </section>
  )
}
