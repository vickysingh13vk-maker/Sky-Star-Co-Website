import { useState } from 'react'
import { colors } from '../styles/colors.js'
import { contactDetails } from '../data/content.js'
import whatsappIcon from '../assets/images/whatsapp-icon.webp'

const FILE_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png', '.webp', '.doc', '.docx', '.xls', '.xlsx']
const MAX_FILE_MB = 10

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [fileName, setFileName] = useState('')
  const [fileError, setFileError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // NOTE: this is a front-end-only prototype — there is no backend wired
    // up yet, so nothing is actually sent anywhere. Hook this up to a real
    // endpoint (or a form service) before going live.
    setSent(true)
  }

  const handleReset = () => {
    setSent(false)
    setFileName('')
    setFileError('')
  }

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0]
    let error = ''
    if (file) {
      const name = file.name.toLowerCase()
      if (!FILE_EXTENSIONS.some((ext) => name.endsWith(ext))) {
        error = 'That file type is not supported. Please choose a PDF, image, Word or Excel file.'
      } else if (file.size > MAX_FILE_MB * 1024 * 1024) {
        error = `That file is too large. The maximum size is ${MAX_FILE_MB} MB.`
      }
    }
    // Clear a rejected file so it can't be submitted with the form.
    if (error) e.target.value = ''
    setFileError(error)
    setFileName(file && !error ? file.name : '')
  }

  return (
    <section id="contact" style={{ background: colors.ink, color: colors.cream, padding: 'clamp(72px,9vw,140px) 0' }}>
      <div
        data-split=""
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          padding: '0 clamp(20px,4vw,48px)',
          display: 'grid',
          gridTemplateColumns: '0.85fr 1.15fr',
          gap: 'clamp(40px,5vw,88px)',
          alignItems: 'start',
        }}
      >
        <div>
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
            Let&apos;s start with your requirement
          </div>
          <h2
            style={{
              fontFamily: 'Helvetica,Arial,sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(32px,3.8vw,54px)',
              lineHeight: 1.0,
              letterSpacing: '-0.035em',
              margin: '0 0 22px',
            }}
          >
            Tell us what you need.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: '#C3CBD8', margin: '0 0 12px', maxWidth: '46ch', textWrap: 'pretty' }}>
            Whether you have a specific product requirement, want to discuss sourcing options or need support
            with freight, send us the details.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: '#C3CBD8', margin: '0 0 12px', maxWidth: '46ch', textWrap: 'pretty' }}>
            Tell us what you are looking for, how much you need and where it needs to go.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: '#C3CBD8', margin: '0 0 28px', maxWidth: '46ch', textWrap: 'pretty' }}>
            We will review your enquiry and get back to you with the next steps.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '14px 20px',
              paddingTop: 22,
              borderTop: '1px solid #1E2C43',
              marginBottom: 26,
            }}
          >
            <p style={{ fontFamily: 'Helvetica,Arial,sans-serif', fontWeight: 600, fontSize: 17, margin: 0 }}>
              Prefer to speak with us directly?
            </p>
            <a
              href="#contact"
              className="btn-outline"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 48,
                padding: '0 22px',
                fontFamily: 'Helvetica,Arial,sans-serif',
                fontSize: 14,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                fontWeight: 600,
              }}
            >
              <img src={whatsappIcon} alt="" style={{ width: 20, height: 20, marginRight: 12, display: 'block', flex: 'none' }} />
              Chat With Us on WhatsApp
            </a>
          </div>

          <div style={{ paddingTop: 22, borderTop: '1px solid #1E2C43' }}>
            <div
              style={{
                fontFamily: 'Helvetica,Arial,sans-serif',
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: colors.blueSoft,
                marginBottom: 18,
              }}
            >
              Contact Details
            </div>
            <div data-contact-grid="" style={{ display: 'grid', gap: 1, background: '#1E2C43', borderTop: '1px solid #1E2C43', borderBottom: '1px solid #1E2C43' }}>
              {[
                { icon: 'mail', label: 'Email', value: contactDetails.email },
                { icon: 'call', label: 'Phone / WhatsApp', value: contactDetails.phone },
                { icon: 'location_on', label: 'Hong Kong Office', value: contactDetails.address },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{ display: 'grid', gridTemplateColumns: '44px 1fr', gap: 16, alignItems: 'center', background: colors.ink, padding: '16px 0' }}
                >
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      marginLeft: 4,
                      display: 'grid',
                      placeItems: 'center',
                      fontFamily: "'Material Symbols Outlined'",
                      fontSize: 24,
                      lineHeight: 1,
                      color: colors.blueLight,
                    }}
                  >
                    {row.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'Helvetica,Arial,sans-serif',
                        fontSize: 10.5,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: colors.blueMuted,
                        marginBottom: 4,
                      }}
                    >
                      {row.label}
                    </div>
                    <div style={{ fontSize: 15.5, lineHeight: 1.5, color: colors.cream }}>{row.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ background: colors.cream, color: colors.ink, padding: 'clamp(24px,2.8vw,40px)' }}>
          {sent ? (
            <div style={{ minHeight: 420, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div
                style={{
                  fontFamily: 'Helvetica,Arial,sans-serif',
                  fontSize: 11.5,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: colors.blue,
                  marginBottom: 18,
                }}
              >
                Requirement Received
              </div>
              <h3
                style={{
                  fontFamily: 'Helvetica,Arial,sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(26px,2.8vw,38px)',
                  lineHeight: 1.05,
                  letterSpacing: '-0.02em',
                  margin: '0 0 16px',
                }}
              >
                Thank you, we have your details.
              </h3>
              <p style={{ fontSize: 16.5, lineHeight: 1.7, color: colors.slateMuted, margin: '0 0 28px', maxWidth: '46ch' }}>
                We will review your enquiry and get back to you with the next steps.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="btn-outline-light"
                style={{
                  alignSelf: 'flex-start',
                  height: 52,
                  padding: '0 26px',
                  background: 'transparent',
                  fontFamily: 'Helvetica,Arial,sans-serif',
                  fontSize: 12,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div
                style={{
                  fontFamily: 'Helvetica,Arial,sans-serif',
                  fontSize: 11.5,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: colors.blue,
                  marginBottom: 8,
                }}
              >
                Send Us Your Requirement
              </div>
              <div
                style={{
                  fontFamily: 'Helvetica,Arial,sans-serif',
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: colors.taupe,
                  paddingBottom: 10,
                  borderBottom: `1px solid ${colors.border}`,
                  marginBottom: 18,
                }}
              >
                Your Details
              </div>

              <div data-form-row="" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <label style={{ display: 'block' }}>
                  <span style={{ display: 'block', fontSize: 13.5, fontWeight: 600, letterSpacing: '0.01em', marginBottom: 8 }}>
                    Full Name<span style={{ color: colors.blue }}>*</span>
                  </span>
                  <input type="text" required name="fullName" placeholder="Enter your full name" className="form-field" style={inputStyle} />
                </label>
                <label style={{ display: 'block' }}>
                  <span style={labelStyle}>
                    Company Name<span style={{ color: colors.blue }}>*</span>
                  </span>
                  <input type="text" required name="company" placeholder="Enter your company name" className="form-field" style={inputStyle} />
                </label>
                <label style={{ display: 'block' }}>
                  <span style={labelStyle}>
                    Business Email<span style={{ color: colors.blue }}>*</span>
                  </span>
                  <input type="email" required name="email" placeholder="Enter your business email address" className="form-field" style={inputStyle} />
                </label>
                <label style={{ display: 'block' }}>
                  <span style={labelStyle}>Phone / WhatsApp Number</span>
                  <input type="tel" name="phone" placeholder="Optional" className="form-field" style={inputStyle} />
                </label>
              </div>

              <div
                style={{
                  fontFamily: 'Helvetica,Arial,sans-serif',
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: colors.taupe,
                  paddingBottom: 10,
                  borderBottom: `1px solid ${colors.border}`,
                  margin: '24px 0 18px',
                }}
              >
                Your Requirement
              </div>

              <label style={{ display: 'block', marginBottom: 16 }}>
                <span style={labelStyle}>
                  What are you looking for?<span style={{ color: colors.blue }}>*</span>
                </span>
                <textarea
                  required
                  rows={2}
                  name="requirement"
                  placeholder="Tell us about the product or service you need"
                  className="form-field"
                  style={textareaStyle}
                />
              </label>

              <div data-form-row="" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <label style={{ display: 'block' }}>
                  <span style={labelStyle}>
                    Quantity Required<span style={{ color: colors.blue }}>*</span>
                  </span>
                  <input type="text" required name="quantity" placeholder="Enter the quantity required" className="form-field" style={inputStyle} />
                </label>
                <label style={{ display: 'block' }}>
                  <span style={labelStyle}>
                    Destination Country<span style={{ color: colors.blue }}>*</span>
                  </span>
                  <input
                    type="text"
                    required
                    name="destination"
                    placeholder="Where do the goods need to be delivered?"
                    className="form-field"
                    style={inputStyle}
                  />
                </label>
              </div>

              <label style={{ display: 'block', marginBottom: 16 }}>
                <span style={labelStyle}>Additional Information</span>
                <textarea
                  rows={2}
                  name="additionalInfo"
                  placeholder="Optional: add specifications, product links or any other useful details"
                  className="form-field"
                  style={textareaStyle}
                />
              </label>

              <div style={{ marginBottom: 18 }}>
                <span style={labelStyle}>Upload a File</span>
                <label
                  className="file-drop"
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    minHeight: 46,
                    padding: '6px 10px 6px 6px',
                    background: colors.white,
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      flex: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      height: 34,
                      padding: '0 14px',
                      background: colors.sand,
                      fontFamily: 'Helvetica,Arial,sans-serif',
                      fontSize: 10.5,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Choose File
                  </span>
                  <span style={{ fontSize: 13.5, lineHeight: 1.4, color: colors.slateMuted }}>
                    Optional: upload a product specification, image or reference document
                  </span>
                  <input
                    type="file"
                    name="file"
                    accept={FILE_EXTENSIONS.join(',')}
                    onChange={handleFileChange}
                    aria-describedby="file-hint"
                    className="visually-hidden"
                  />
                </label>
                <p
                  id="file-hint"
                  aria-live="polite"
                  style={{ margin: '8px 0 0', fontSize: 12.5, color: fileError ? '#B3261E' : colors.slateMuted }}
                >
                  {fileError || fileName || `PDF, image, Word or Excel file, up to ${MAX_FILE_MB} MB.`}
                </p>
              </div>

              <div
                data-form-row=""
                style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 20, alignItems: 'center', paddingTop: 18, borderTop: `1px solid ${colors.border}` }}
              >
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    style={{ width: 20, height: 20, marginTop: 1, accentColor: colors.blue, flex: 'none' }}
                  />
                  <span style={{ fontSize: 13.5, lineHeight: 1.55, color: colors.slate }}>
                    I agree to Sky Star contacting me about my enquiry and handling my information in
                    accordance with the{' '}
                    <a href="#contact" style={{ color: colors.blue, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
                <button
                  type="submit"
                  className="btn-primary-dark"
                  style={{
                    height: 56,
                    padding: '0 30px',
                    border: 'none',
                    fontFamily: 'Helvetica,Arial,sans-serif',
                    fontSize: 14,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Send My Requirement
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

const labelStyle = {
  display: 'block',
  fontSize: 12.5,
  fontWeight: 600,
  letterSpacing: '0.02em',
  marginBottom: 6,
}

const inputStyle = {
  width: '100%',
  height: 46,
  padding: '0 13px',
  background: colors.white,
  color: colors.ink,
  fontSize: 15.5,
}

const textareaStyle = {
  width: '100%',
  padding: 14,
  background: colors.white,
  color: colors.ink,
  fontSize: 15.5,
  lineHeight: 1.6,
  resize: 'vertical',
}
