import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import TrustBar from './components/TrustBar.jsx'
import WhatWeDo from './components/WhatWeDo.jsx'
import WhatWeSource from './components/WhatWeSource.jsx'
import Brands from './components/Brands.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import WhySkyStar from './components/WhySkyStar.jsx'
import About from './components/About.jsx'
import FAQ from './components/FAQ.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#F6F4F0' }}>
      <Header />
      <Hero />
      <TrustBar />
      <WhatWeDo />
      <WhatWeSource />
      <Brands />
      <HowItWorks />
      <WhySkyStar />
      <About />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}
