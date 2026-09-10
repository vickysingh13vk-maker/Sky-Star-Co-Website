import { colors } from '../styles/colors.js'
import { trustItems } from '../data/content.js'

export default function TrustBar() {
  return (
    <section style={{ background: colors.ink, color: colors.cream, borderTop: '1px solid #1E2C43' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 clamp(20px,4vw,48px)' }}>
        <div data-trust-grid="" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
          {trustItems.map((item, i) => (
            <div
              key={item.title}
              style={{
                padding:
                  i === 0
                    ? 'clamp(28px,3vw,44px) clamp(18px,2vw,34px) clamp(28px,3vw,44px) 0'
                    : i === trustItems.length - 1
                      ? 'clamp(28px,3vw,44px) 0 clamp(28px,3vw,44px) clamp(18px,2vw,34px)'
                      : 'clamp(28px,3vw,44px) clamp(18px,2vw,34px)',
                borderRight: i < trustItems.length - 1 ? '1px solid #1E2C43' : 'none',
              }}
            >
              <div style={{ width: 26, height: 1, background: colors.blue, marginBottom: 18 }} />
              <h3
                style={{
                  fontFamily: 'Helvetica,Arial,sans-serif',
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  margin: '0 0 10px',
                }}
              >
                {item.title}
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: colors.blueMuted }}>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
