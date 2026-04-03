import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Intro from './Intro.jsx'
import Nav from './nav.jsx'
import Features from './features.jsx'
import Portfolio from './portfolio.jsx'
import Portmain2 from './portmain2.jsx'
import Backmain from './backmain.jsx'
import Back from './back.jsx'
import Resume1 from './resume1.jsx'
import Testimonials from './testimonial.jsx'
import Popular from './popularclients.jsx'
import Pricing from './pricing.jsx'
import Contact from './contacts.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Nav />
    <Intro />
    <Features />
    <Portfolio/>
    <Portmain2 />
    <Backmain/>
    <Back/>
    <Resume1/>
    <Popular/>
   <Testimonials/>
   
   <Pricing/>
   <Contact/>
  </StrictMode>,
)
