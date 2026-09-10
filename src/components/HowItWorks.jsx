import { colors } from '../styles/colors.js'
import { steps } from '../data/content.js'

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ background: colors.ink, color: colors.cream, padding: 'clamp(72px,9vw,140px) 0' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 clamp(20px,4vw,48px)' }}>
        <div style={{ maxWidth: 840, marginBottom: 'clamp(48px,6vw,86px)' }}>
          <div
            style={{
              fontFamily: 'Helvetica,Arial,sans-serif',
              fontSize: 11.5,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: colors.blueSoft,
              marginBottom: 22,
            }}
          >
            Our Process
          </div>
          <h2
            style={{
              fontFamily: 'Helvetica,Arial,sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(32px,4.2vw,58px)',
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            A clear route from requirement to delivery.
          </h2>
        </div>

        <ol style={{ listStyle: 'none', margin: 0, padding: 0, position: 'relative' }}>
          {steps.map((step, i) => (
            <li
              key={step.number}
              data-step=""
              style={{
                display: 'grid',
                gridTemplateColumns: '132px 1fr',
                gap: 'clamp(20px,3vw,48px)',
                padding: 'clamp(26px,3vw,42px) 0',
                borderTop: '1px solid #1E2C43',
                borderBottom: i === steps.length - 1 ? '1px solid #1E2C43' : 'none',
                alignItems: 'start',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, position: 'relative' }}>
                <span
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    flex: 'none',
                    width: 11,
                    height: 11,
                    borderRadius: '50%',
                    background: colors.blue,
                    boxShadow: '0 0 0 6px #0B1526, 0 0 0 7px #1E2C43',
                  }}
                />
                <span
                  style={{
                    fontFamily: 'Helvetica,Arial,sans-serif',
                    fontWeight: 700,
                    fontSize: 'clamp(30px,3.4vw,46px)',
                    lineHeight: 1,
                    letterSpacing: '-0.04em',
                    color: step.accent ? colors.gold : colors.blue,
                  }}
                >
                  {step.number}
                </span>
              </div>
              <div data-step-body="" style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 'clamp(12px,3vw,48px)' }}>
                <h3
                  style={{
                    fontFamily: 'Helvetica,Arial,sans-serif',
                    fontWeight: 700,
                    fontSize: 'clamp(18px,1.7vw,23px)',
                    letterSpacing: '-0.01em',
                    margin: 0,
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: 16, lineHeight: 1.7, color: colors.blueMuted, margin: 0, textWrap: 'pretty' }}>
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div style={{ paddingTop: 'clamp(34px,4vw,56px)' }}>
          <a
            href="#contact"
            className="btn-primary-blue"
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
            Start Your Enquiry
          </a>
        </div>
      </div>
    </section>
  )
}
