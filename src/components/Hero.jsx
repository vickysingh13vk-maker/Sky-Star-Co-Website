import { colors } from '../styles/colors.js'
import heroFreight from '../assets/images/hero-freight.webp'
import whatsappIcon from '../assets/images/whatsapp-icon.webp'

// Mirrors the original design canvas's `heroMedia` enum prop ("photograph"
// vs "abstract"). Swap this constant to switch the hero background.
const HERO_MEDIA = 'photograph'

const tags = ['Vape Products', 'Product Sourcing', 'Trading Support', 'Air & Sea Freight', 'DDP Where Available']

export default function Hero() {
  return (
    <section
      id="top"
      style={{
        background: colors.ink,
        color: colors.cream,
        position: 'relative',
        overflow: 'hidden',
        minHeight: 'min(88vh,860px)',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <div data-hero-media="" style={{ position: 'absolute', inset: 0 }}>
        {HERO_MEDIA === 'photograph' && (
          <div style={{ position: 'absolute', inset: 0 }}>
            <img
              src={heroFreight}
              alt="Air, sea and road freight coordinated internationally"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '100% 50%',
                display: 'block',
                filter: 'saturate(0.72) contrast(1.04) brightness(0.66)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(100deg,#0B1526 0%,rgba(11,21,38,0.92) 32%,rgba(11,21,38,0.5) 68%,rgba(11,21,38,0.32) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(0deg,#0B1526 0%,rgba(11,21,38,0.18) 44%,rgba(11,21,38,0.55) 100%)',
              }}
            />
          </div>
        )}
        {HERO_MEDIA === 'abstract' && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
            <div
              style={{
                position: 'relative',
                width: 'min(52%,620px)',
                aspectRatio: '1',
                marginRight: 'clamp(20px,6vw,110px)',
              }}
            >
              <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(147,164,190,0.32)', borderRadius: '50%' }} />
              <div style={{ position: 'absolute', inset: '12%', border: '1px solid rgba(147,164,190,0.22)', borderRadius: '50%' }} />
              <div style={{ position: 'absolute', inset: '26%', border: '1px solid rgba(46,107,230,0.5)', borderRadius: '50%' }} />
              <div style={{ position: 'absolute', inset: '45%', borderRadius: '50%', background: colors.blue }} />
              <div
                style={{
                  position: 'absolute',
                  left: '-16%',
                  right: '-16%',
                  top: '50%',
                  height: 1,
                  background: 'rgba(147,164,190,0.28)',
                  transform: 'rotate(-18deg)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '-16%',
                  right: '-16%',
                  top: '50%',
                  height: 1,
                  background: 'rgba(199,154,46,0.45)',
                  transform: 'rotate(16deg)',
                }}
              />
            </div>
          </div>
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(to right,rgba(147,164,190,0.10) 1px,transparent 1px)',
            backgroundSize: 'calc(100%/12) 100%',
          }}
        />
      </div>

      <div
        data-hero-inner=""
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 1440,
          margin: '0 auto',
          padding: 'clamp(96px,13vw,180px) clamp(20px,4vw,48px) 0',
        }}
      >
        <div style={{ maxWidth: 'min(100%,880px)', paddingBottom: 'clamp(56px,7vw,104px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 34 }}>
            <span style={{ display: 'block', width: 44, height: 1, background: colors.blue }} />
            <span
              style={{
                fontFamily: 'Helvetica,Arial,sans-serif',
                fontSize: 11.5,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: colors.blueSoft,
              }}
            >
              Trading &amp; Sourcing from Hong Kong
            </span>
          </div>

          <h1
            style={{
              fontFamily: 'Helvetica',
              fontWeight: 700,
              fontSize: 'clamp(38px,5.2vw,74px)',
              lineHeight: 0.98,
              letterSpacing: '-0.03em',
              margin: '0 0 28px',
              textWrap: 'balance',
            }}
          >
            Tell us what you need.
            <br />
            <span style={{ color: colors.blueLight, fontFamily: 'Helvetica' }}>
              We&apos;ll help source it and get it moving.
            </span>
          </h1>

          <p
            style={{
              maxWidth: '52ch',
              fontSize: 'clamp(15.5px,1.2vw,18px)',
              lineHeight: 1.65,
              color: '#C3CBD8',
              margin: '0 0 16px',
              textWrap: 'pretty',
              fontFamily: 'Helvetica',
            }}
          >
            Sky Star helps businesses source products from Asia, including vape products, LED lighting, toys
            and furniture, and coordinate purchasing and arrange delivery to their destination.
          </p>
          <p
            style={{
              maxWidth: '52ch',
              fontSize: 'clamp(15.5px,1.2vw,18px)',
              lineHeight: 1.65,
              color: '#C3CBD8',
              margin: '0 0 40px',
              textWrap: 'pretty',
            }}
          >
            From your first requirement to the final shipment, you have one point of contact throughout the
            process.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 44 }}>
            <a
              href="#contact"
              className="btn-primary-blue"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 56,
                padding: '0 30px',
                fontFamily: 'Helvetica',
                fontSize: 14,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                fontWeight: 600,
              }}
            >
              Request a Quote
            </a>
            <a
              href="#contact"
              className="btn-outline"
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
              <img
                src={whatsappIcon}
                alt=""
                style={{ width: 20, height: 20, marginRight: 12, display: 'block', flex: 'none' }}
              />
              Chat on WhatsApp
            </a>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '10px 18px',
              paddingTop: 26,
              borderTop: '1px solid #1E2C43',
              fontFamily: 'Helvetica,Arial,sans-serif',
              fontSize: 11.5,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: colors.blueMuted,
            }}
          >
            {tags.map((tag, i) => (
              <span key={tag} style={{ display: 'contents' }}>
                <span>{tag}</span>
                {i < tags.length - 1 && (
                  <span
                    style={{
                      color: colors.blue,
                      fontSize: 40.5,
                      lineHeight: 0,
                      display: 'inline-block',
                      verticalAlign: 'middle',
                    }}
                  >
                    &middot;
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
