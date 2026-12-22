import { useState } from 'react'
import { colors } from '../styles/colors.js'
import { navLinks } from '../data/content.js'
import logoHeader from '../assets/images/logo-header.webp'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 80,
        background: 'rgba(246,244,240,0.92)',
        backdropFilter: 'blur(14px)',
        borderBottom: `1px solid ${colors.border}`,
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          padding: '0 clamp(20px,4vw,48px)',
          height: 96,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 12, color: colors.ink }}>
          <img
            src={logoHeader}
            alt="Sky Star: Trading & Sourcing"
            style={{ height: 'clamp(46px,5vw,62px)', width: 'auto', display: 'block' }}
          />
        </a>

        <nav
          data-nav-desktop=""
          style={{ display: 'flex', alignItems: 'center', gap: 'clamp(14px,2vw,30px)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              style={{ fontSize: 13.5, fontWeight: 500, letterSpacing: '0.01em' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a
            href="#contact"
            data-header-cta=""
            className="btn-primary-dark"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: 46,
              padding: '0 22px',
              fontFamily: 'Helvetica,Arial,sans-serif',
              fontSize: 14,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}
          >
            Request a Quote
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            data-burger=""
            style={{
              display: 'none',
              width: 46,
              height: 46,
              alignItems: 'center',
              justifyContent: 'center',
              background: 'transparent',
              border: `1px solid ${colors.borderInput}`,
              color: colors.ink,
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                display: 'block',
                width: 18,
                height: 9,
                borderTop: '1.5px solid currentColor',
                borderBottom: '1.5px solid currentColor',
              }}
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          style={{
            borderTop: `1px solid ${colors.border}`,
            background: colors.cream,
            padding: '14px clamp(20px,4vw,48px) 26px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              style={{
                padding: '14px 0',
                fontSize: 18,
                fontWeight: 600,
                color: colors.ink,
                borderBottom: i < navLinks.length - 1 ? '1px solid #E4E0D8' : 'none',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
