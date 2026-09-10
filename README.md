# Sky Star Co Website

The Sky Star marketing site, built as a React application (Vite + React 18).

## Getting started

```bash
npm install
npm run dev      # start the local dev server
npm run build    # production build -> dist/
npm run preview  # preview the production build locally
npm run lint      # lint the source
```

## Project structure

```
index.html              Vite entry HTML (title, fonts, meta description)
src/
  main.jsx              React root
  App.jsx                Page layout — composes every section below
  index.css              Global reset, hover/focus states, responsive rules
  components/            One component per page section
    Header.jsx            Sticky nav + mobile menu (useState)
    Hero.jsx
    TrustBar.jsx
    WhatWeDo.jsx
    WhatWeSource.jsx
    Brands.jsx
    HowItWorks.jsx
    WhySkyStar.jsx
    About.jsx
    FAQ.jsx                Accordion (useState)
    Contact.jsx             Enquiry form (useState) — see note below
    Footer.jsx
  data/content.js         Site copy & structured content (nav links, FAQ
                           items, process steps, etc.), kept separate from
                           markup
  styles/colors.js        Shared color tokens
  assets/images/          Site imagery, imported directly by components
```

## Known placeholders

The Contact section and footer intentionally show `[TBC: ...]` placeholders
for the business email, phone/WhatsApp number, registered address, legal
company name and registration number — these are real business details
only the site owner can supply. Fill them in in `src/data/content.js`
(`contactDetails`) and `src/components/Footer.jsx` once available. The
"Chat on WhatsApp" buttons currently link to `#contact`; swap them for a
real `https://wa.me/<number>` link once the WhatsApp number is set.

The enquiry form in `Contact.jsx` is front-end only — submitting it shows a
"Requirement Received" confirmation locally but does not send the data
anywhere yet. Wire `handleSubmit` up to a real API endpoint or form service
before launch.

## Design source

The original Claude Design canvas source (`.dc.html`) this site was built
from is kept in [`design-canvas/`](./design-canvas) for reference — it is
not part of the deployed site.
