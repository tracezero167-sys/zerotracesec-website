import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import ServicesPage from './pages/ServicesPage'
import IndustriesPage from './pages/IndustriesPage'
import CaseStudiesPage from './pages/CaseStudiesPage'
import ResearchPage from './pages/ResearchPage'
import Contact from './pages/Contact'
import LegalPage, {
  privacySections,
  termsSections,
  disclosureSections,
} from './pages/LegalPage'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="industries" element={<IndustriesPage />} />
          <Route path="case-studies" element={<CaseStudiesPage />} />
          <Route path="research" element={<ResearchPage />} />
          <Route path="contact" element={<Contact />} />
          <Route
            path="privacy"
            element={
              <LegalPage
                title="Privacy Policy"
                path="/privacy"
                description="ZeroTraceSec privacy policy outlining how we collect, use, and protect your personal information."
                sections={privacySections}
              />
            }
          />
          <Route
            path="terms"
            element={
              <LegalPage
                title="Terms & Conditions"
                path="/terms"
                description="Terms and conditions for using ZeroTraceSec website and services."
                sections={termsSections}
              />
            }
          />
          <Route
            path="responsible-disclosure"
            element={
              <LegalPage
                title="Responsible Disclosure Policy"
                path="/responsible-disclosure"
                description="ZeroTraceSec responsible disclosure policy for reporting security vulnerabilities."
                sections={disclosureSections}
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
