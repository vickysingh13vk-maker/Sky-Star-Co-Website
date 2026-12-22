import { colors } from '../styles/colors.js'
import { otherRequirements } from '../data/content.js'
import catVape from '../assets/images/cat-image-vape.webp'
import catLed from '../assets/images/category-led.webp'
import catToys from '../assets/images/cat-image-toys.webp'
import catFurniture from '../assets/images/category-furniture.webp'

const categories = [
  {
    number: '01',
    image: catVape,
    title: 'Vape Products',
    body: 'Disposables, pod systems, devices and e-liquids sourced to your market’s specification: puff count, nicotine strength, flavour range and compliant labelling. Business-to-business supply only.',
  },
  {
    number: '02',
    image: catLed,
    title: 'LED Lighting',
    body: 'Panels, downlights, strip, floodlights and drivers, specified by wattage, colour temperature and certification for your destination market.',
  },
  {
    number: '03',
    image: catToys,
    title: 'Toys',
    body: 'Play, educational and novelty products sourced against your target age group, applicable safety standards and retail packaging requirements.',
  },
  {
    number: '04',
    image: catFurniture,
    title: 'Furniture',
    body: 'Home, office and contract furniture sourced by material, finish and dimension, with volume-based freight costed into the quote.',
  },
]

export default function WhatWeSource() {
  return (
    <section id="what-we-source" style={{ background: colors.sand, padding: 'clamp(72px,9vw,140px) 0' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 clamp(20px,4vw,48px)' }}>
        <div
          data-split=""
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: 'clamp(28px,5vw,80px)',
            alignItems: 'end',
            marginBottom: 'clamp(40px,5vw,72px)',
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
              Selected Sourcing Categories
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
              Tell us what you need.
              <br />
              <span style={{ color: '#8A8478' }}>Not what you see in a catalogue.</span>
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: colors.slate, margin: '0 0 14px', textWrap: 'pretty' }}>
              We work across selected product categories and assess each requirement individually.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: colors.ink, fontWeight: 600, margin: 0 }}>
              Our current sourcing focus includes:
            </p>
          </div>
        </div>

        <div
          data-cat-grid=""
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4,1fr)',
            gap: 'clamp(18px,2.2vw,26px)',
            marginBottom: 'clamp(16px,2vw,28px)',
          }}
        >
          {categories.map((cat) => (
            <article
              key={cat.title}
              className="card-cat"
              style={{
                background: colors.cream,
                border: `1px solid ${colors.borderSand}`,
                borderRadius: 6,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  background: 'linear-gradient(135deg,#0F1B31,#0B1526)',
                  height: 'clamp(132px,12vw,168px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '22px 24px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={cat.image}
                  alt={`${cat.title} category`}
                  loading="lazy"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: 16,
                    right: 18,
                    fontFamily: 'Helvetica,Arial,sans-serif',
                    fontSize: 11,
                    letterSpacing: '0.16em',
                    color: colors.cream,
                    zIndex: 1,
                    textShadow: '0 1px 4px rgba(0,0,0,0.6)',
                  }}
                >
                  {cat.number}
                </span>
              </div>
              <div style={{ padding: 'clamp(22px,2.4vw,30px)' }}>
                <h3
                  style={{
                    fontFamily: 'Helvetica,Arial,sans-serif',
                    fontWeight: 700,
                    fontSize: 20,
                    letterSpacing: '-0.01em',
                    margin: '0 0 12px',
                  }}
                >
                  {cat.title}
                </h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.65, color: colors.slateMuted, margin: 0, textWrap: 'pretty' }}>
                  {cat.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div
          data-split=""
          style={{
            border: `1px solid ${colors.borderSand}`,
            background: colors.cream,
            borderRadius: 6,
            padding: 'clamp(26px,3vw,44px)',
            display: 'grid',
            gridTemplateColumns: '0.8fr 1.2fr',
            gap: 'clamp(20px,3vw,44px)',
            alignItems: 'center',
            marginBottom: 'clamp(28px,3.5vw,52px)',
          }}
        >
          <div>
            <h3 style={{ fontFamily: 'Helvetica,Arial,sans-serif', fontWeight: 700, fontSize: 20, margin: '0 0 10px' }}>
              Other Requirements
            </h3>
            <p style={{ fontSize: 15.5, lineHeight: 1.65, color: colors.slateMuted, margin: 0, textWrap: 'pretty' }}>
              We can also assess additional sourcing requirements across selected categories, including:
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {otherRequirements.map((label) => (
              <span
                key={label}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  border: `1px solid ${colors.borderInput}`,
                  background: colors.white,
                  padding: '11px 18px 11px 14px',
                  borderRadius: 20,
                  fontFamily: 'Helvetica,Arial,sans-serif',
                  fontSize: 11.5,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: colors.slate,
                }}
              >
                <span style={{ fontFamily: "'Material Symbols Outlined'", fontSize: 15, color: colors.blue }}>add</span>
                {label}
              </span>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            padding: 'clamp(28px,3.2vw,40px)',
            background: colors.ink,
            borderRadius: 6,
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: 'Helvetica,Arial,sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(22px,2.4vw,30px)',
                letterSpacing: '-0.02em',
                margin: '0 0 8px',
                color: colors.cream,
              }}
            >
              Have a specific product in mind?
            </h3>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: colors.blueMuted, margin: 0, maxWidth: '56ch' }}>
              Send us the details. We will review the requirement and confirm whether we can support it.
            </p>
          </div>
          <a
            href="#contact"
            data-cta-requirement=""
            className="btn-accent-light"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              height: 56,
              padding: '0 30px',
              fontFamily: 'Helvetica,Arial,sans-serif',
              fontSize: 14,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}
          >
            Send Us Your Requirement
            <span style={{ fontFamily: "'Material Symbols Outlined'", fontSize: 18 }}>arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  )
}
