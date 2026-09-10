import { colors } from '../styles/colors.js'
import { whyItems } from '../data/content.js'

export default function WhySkyStar() {
  return (
    <section id="why-sky-star" style={{ background: colors.cream, padding: 'clamp(72px,9vw,140px) 0' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 clamp(20px,4vw,48px)' }}>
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
          Why Work With Us
        </div>
        <h2
          style={{
            fontFamily: 'Helvetica,Arial,sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(32px,4.2vw,58px)',
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
            margin: '0 0 clamp(44px,5vw,76px)',
            maxWidth: '18ch',
          }}
        >
          A simpler way to manage international sourcing.
        </h2>

        <div
          data-why-grid=""
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1, background: colors.border, border: `1px solid ${colors.border}` }}
        >
          {whyItems.map((item) => (
            <div
              key={item.number}
              style={{
                background: item.dark ? colors.ink : colors.cream,
                color: item.dark ? colors.cream : undefined,
                padding: 'clamp(30px,3.4vw,48px)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
                <span
                  style={{
                    fontFamily: 'Helvetica,Arial,sans-serif',
                    fontSize: 11,
                    letterSpacing: '0.18em',
                    color: item.dark ? colors.blueSoft : colors.blue,
                  }}
                >
                  {item.number}
                </span>
                <span style={{ flex: 1, height: 1, background: item.dark ? '#1E2C43' : colors.border }} />
              </div>
              <div
                style={{
                  fontFamily: "'Material Symbols Outlined'",
                  fontSize: 34,
                  lineHeight: 1,
                  color: item.dark ? colors.blueLight : colors.blue,
                  marginBottom: 20,
                }}
              >
                {item.icon}
              </div>
              <h3
                style={{
                  fontFamily: 'Helvetica,Arial,sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(19px,1.8vw,23px)',
                  letterSpacing: '-0.015em',
                  margin: '0 0 12px',
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: item.dark ? '#C3CBD8' : colors.slateMuted,
                  margin: 0,
                  textWrap: 'pretty',
                }}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
