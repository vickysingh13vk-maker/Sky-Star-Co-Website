import { colors } from '../styles/colors.js'
import { navLinks } from '../data/content.js'
import logoFooter from '../assets/images/logo-footer.webp'

const legalLinks = ['Privacy Policy', 'Terms of Use', 'Cookie Policy']

// Distinct from the Contact section's placeholders — the footer uses its
// own (shorter) phrasing in the original design, e.g. "Phone / WhatsApp"
// rather than "Contact Number".
const footerContactDetails = {
  email: '[TBC: Business Email]',
  phone: '[TBC: Phone / WhatsApp]',
  address: '[TBC: Hong Kong Address]',
}

export default function Footer() {
  return (
    <footer style={{ background: colors.inkDeep, color: colors.cream, padding: 'clamp(56px,7vw,96px) 0 34px' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 clamp(20px,4vw,48px)' }}>
        <div
          data-footer-grid=""
          style={{
            display: 'grid',
            gridTemplateColumns: '1.6fr 0.7fr 1fr',
            gap: 'clamp(28px,5vw,72px)',
            paddingBottom: 'clamp(40px,5vw,72px)',
            borderBottom: '1px solid #1A2434',
          }}
        >
          <div>
            <img
              src={logoFooter}
              alt="Sky Star: Trading & Sourcing"
              style={{ height: 'clamp(58px,6vw,78px)', width: 'auto', display: 'block', marginBottom: 18 }}
            />
            <div
              style={{
                fontFamily: 'Helvetica,Arial,sans-serif',
                fontSize: 11,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: colors.blueSoft,
                marginBottom: 26,
              }}
            >
              Trading &amp; sourcing from requirement to delivery.
            </div>
            <p style={{ fontSize: 15.5, lineHeight: 1.7, color: colors.blueMuted, margin: 0, maxWidth: '48ch', textWrap: 'pretty' }}>
              Sky Star helps international businesses source products from Asia, coordinate purchasing and
              arrange delivery to their destination.
            </p>
          </div>

          <div>
            <div
              style={{
                fontFamily: 'Helvetica,Arial,sans-serif',
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: colors.blueMuted,
                marginBottom: 20,
              }}
            >
              Navigation
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="footer-link" style={{ fontSize: 15 }}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: 'Helvetica,Arial,sans-serif',
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: colors.blueMuted,
                marginBottom: 20,
              }}
            >
              Contact
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 15, color: colors.cream }}>
              <span>{footerContactDetails.email}</span>
              <span>{footerContactDetails.phone}</span>
              <span>{footerContactDetails.address}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 28px', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', fontSize: 13.5, color: colors.blueMuted }}>
            {legalLinks.map((label, i) => (
              <span key={label} style={{ display: 'contents' }}>
                <a href="#contact" className="footer-legal-link">
                  {label}
                </a>
                {i < legalLinks.length - 1 && <span>&middot;</span>}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, lineHeight: 1.6, color: '#6E7C90', textAlign: 'right' }}>
            <span>Sky Star [TBC: Legal Company Name]</span>
            <span>Hong Kong–registered trading and sourcing company</span>
            <span>Registration Number: [TBC]</span>
            <span>&copy; 2026 Sky Star. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
