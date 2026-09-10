import { colors } from '../styles/colors.js'

export default function About() {
  return (
    <section id="about" style={{ background: colors.sand, padding: 'clamp(72px,9vw,140px) 0' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 clamp(20px,4vw,48px)' }}>
        <div
          data-split=""
          style={{ display: 'grid', gridTemplateColumns: '0.92fr 1.08fr', alignItems: 'stretch', border: `1px solid ${colors.borderSand}` }}
        >
          <div
            style={{
              background: colors.ink,
              color: colors.cream,
              padding: 'clamp(32px,4vw,64px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 'clamp(40px,5vw,72px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(to right,rgba(147,164,190,0.10) 1px,transparent 1px)',
                backgroundSize: '25% 100%',
              }}
            />
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 30 }}>
                <span style={{ width: 36, height: 1, background: colors.blue }} />
                <span
                  style={{
                    fontFamily: 'Helvetica,Arial,sans-serif',
                    fontSize: 11.5,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: colors.blueSoft,
                  }}
                >
                  About Sky Star
                </span>
              </div>
              <h2
                style={{
                  fontFamily: 'Helvetica,Arial,sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(32px,4.4vw,64px)',
                  lineHeight: 0.98,
                  letterSpacing: '-0.035em',
                  margin: 0,
                }}
              >
                We are not a manufacturer.
                <br />
                <span style={{ color: colors.blueMuted }}>We help you find the right one.</span>
              </h2>
            </div>
            <div style={{ position: 'relative' }}>
              <p style={{ fontSize: 16.5, lineHeight: 1.75, color: '#C3CBD8', margin: '0 0 20px', maxWidth: '40ch' }}>
                In both cases, the process starts with the same thing:
              </p>
              <div style={{ borderTop: `1px solid ${colors.blue}`, paddingTop: 20 }}>
                <div
                  style={{
                    fontFamily: 'Helvetica,Arial,sans-serif',
                    fontSize: 10.5,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: colors.blueSoft,
                    marginBottom: 14,
                  }}
                >
                  The starting point
                </div>
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'Helvetica,Arial,sans-serif',
                    fontWeight: 700,
                    fontSize: 'clamp(30px,3.6vw,54px)',
                    lineHeight: 0.96,
                    letterSpacing: '-0.03em',
                    textTransform: 'uppercase',
                  }}
                >
                  Your requirement.
                </span>
              </div>
            </div>
          </div>

          <div style={{ background: colors.cream, padding: 'clamp(32px,4vw,64px)' }}>
            <div data-split="" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 0 }}>
              <div>
                <p style={{ fontSize: 17, lineHeight: 1.75, color: colors.slate, margin: '0 0 18px' }}>
                  Sky Star is a Hong Kong–registered trading and sourcing company.
                </p>
                <p style={{ fontSize: 17, lineHeight: 1.75, color: colors.slate, margin: '0 0 28px', textWrap: 'pretty' }}>
                  We work with businesses that want a more straightforward way to source products from Asia
                  without managing every part of the process alone.
                </p>
                <blockquote style={{ margin: '0 0 28px', padding: '0 0 0 22px', borderLeft: `2px solid ${colors.ink}` }}>
                  <p
                    style={{
                      fontFamily: 'Helvetica,Arial,sans-serif',
                      fontWeight: 700,
                      fontSize: 'clamp(22px,2.4vw,30px)',
                      lineHeight: 1.2,
                      letterSpacing: '-0.02em',
                      color: colors.ink,
                      margin: 0,
                    }}
                  >
                    We do not own factories.
                  </p>
                </blockquote>
                <p style={{ fontSize: 17, lineHeight: 1.75, color: colors.slate, margin: '0 0 32px', textWrap: 'pretty' }}>
                  We work with manufacturers and suppliers across selected product categories and assess each
                  requirement individually.
                </p>
              </div>
              <div>
                <div
                  style={{
                    display: 'grid',
                    gap: 14,
                    padding: '28px 0',
                    borderTop: `1px solid ${colors.borderSand}`,
                    borderBottom: `1px solid ${colors.borderSand}`,
                    marginBottom: 28,
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 14, alignItems: 'start' }}>
                    <span style={{ width: 7, height: 7, marginTop: 10, background: colors.blue }} />
                    <p style={{ fontSize: 17, lineHeight: 1.75, color: colors.slate, margin: 0 }}>
                      Sometimes a buyer knows exactly what they need.
                    </p>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 14, alignItems: 'start' }}>
                    <span style={{ width: 7, height: 7, marginTop: 10, background: colors.gold }} />
                    <p style={{ fontSize: 17, lineHeight: 1.75, color: colors.slate, margin: 0, textWrap: 'pretty' }}>
                      Sometimes they need help finding the right product, supplier or sourcing approach.
                    </p>
                  </div>
                </div>
                <p style={{ fontSize: 17, lineHeight: 1.75, color: colors.slate, margin: '0 0 32px', textWrap: 'pretty' }}>
                  Tell us what you need, where it needs to go and what matters to you. We will review the
                  details and confirm how we can help.
                </p>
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
                  Discuss Your Requirement
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
