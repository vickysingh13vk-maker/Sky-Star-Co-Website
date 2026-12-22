import { colors } from '../styles/colors.js'
import { brandNotes } from '../data/content.js'
import brandLogo1 from '../assets/images/brand-logo-1.webp'
import brandLogo2 from '../assets/images/brand-logo-2.webp'
import brandLogo3 from '../assets/images/brand-logo-3.webp'
import brandLogo4 from '../assets/images/brand-logo-4.webp'

const brandLogos = [
  { name: 'Lost Mary', src: brandLogo1 },
  { name: 'Elfbar', src: brandLogo2 },
  { name: 'OXVA', src: brandLogo3 },
  { name: 'Geek Bar', src: brandLogo4 },
]

export default function Brands() {
  return (
    <section id="brands" style={{ background: colors.cream, padding: 'clamp(72px,9vw,140px) 0' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 clamp(20px,4vw,48px)' }}>
        <div
          data-split=""
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: 'clamp(28px,5vw,80px)',
            alignItems: 'start',
            marginBottom: 'clamp(36px,4.5vw,64px)',
            paddingBottom: 'clamp(28px,3.5vw,48px)',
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
              Brands We Work With
            </div>
            <h2
              style={{
                fontFamily: 'Helvetica,Arial,sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(32px,4.2vw,58px)',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
                margin: '0 0 22px',
                textWrap: 'balance',
              }}
            >
              Established lines,
              <br />
              <span style={{ color: colors.blue }}>sourced direct.</span>
            </h2>
            <div>
              <p style={{ fontSize: 17, lineHeight: 1.7, color: colors.slate, margin: '0 0 14px', textWrap: 'pretty' }}>
                We supply recognised vape brands alongside factory-direct lines in lighting, toys and
                furniture, working with manufacturers and authorised channels in mainland China and Hong Kong.
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.7, color: colors.ink, fontWeight: 600, margin: 0 }}>
                Looking for a specific brand? Ask us and we will confirm availability for your market.
              </p>
            </div>
          </div>
          <div
            data-brand-grid=""
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(12px,1.4vw,18px)', alignContent: 'start' }}
          >
            {brandLogos.map((logo) => (
              <div
                key={logo.name}
                style={{
                  border: `1px solid ${colors.borderSand}`,
                  background: colors.white,
                  aspectRatio: '1.7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 10,
                }}
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  style={{ width: '92%', height: '92%', objectFit: 'contain' }}
                />
              </div>
            ))}
          </div>
        </div>

        <div
          data-brandnote-grid=""
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3,1fr)',
            gap: 1,
            background: colors.border,
            border: `1px solid ${colors.border}`,
          }}
        >
          {brandNotes.map((note) => (
            <div key={note.title} style={{ background: colors.cream, padding: 'clamp(24px,2.6vw,34px)' }}>
              <div style={{ fontFamily: "'Material Symbols Outlined'", fontSize: 30, lineHeight: 1, color: colors.blue, marginBottom: 16 }}>
                {note.icon}
              </div>
              <h3 style={{ fontFamily: 'Helvetica,Arial,sans-serif', fontWeight: 700, fontSize: 18, margin: '0 0 10px' }}>
                {note.title}
              </h3>
              <p style={{ fontSize: 15.5, lineHeight: 1.65, color: colors.slateMuted, margin: 0, textWrap: 'pretty' }}>
                {note.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
