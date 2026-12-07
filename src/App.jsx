import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contactus'
import Dashboard from './pages/Dashboard'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Google from './pages/Google'
import WebDevPage from './pages/WebDevPage'
import AiIntegrationPage from './pages/AIIntegration'
import UXDesign from './pages/UXDesign'
import DigitalMarketingPage from './pages/Digitalmarket'
import WorkPage from './pages/WorkPage'
import AIAutomationPage from './pages/AIAutomationPage'
import RapidPrototypingPage from './pages/RapidPrototypingPage'
import FullStackDevelopmentPage from './pages/FullStackDevelopmentPage'
import DataAnalyticsPage from './pages/DataAnalyticsPage'
import UIUXDesignPage from './pages/ui-ux-design-page'
import BrandIdentityPage from './pages/BrandIdentityPage'
import SEOMarketingPage from './pages/SEOMarketingPage'
import ContentCreationPage from './pages/ContentCreationPage'
import CyberSecurityPage from './pages/CyberSecurityPage'
import QualityAssurancePage from './pages/QualityAssurancePage'
import from '/public/google1ab7400cf65ca469.html'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ai-automation" element={<AIAutomationPage />} />
          <Route path="/rapid-prototyping" element={<RapidPrototypingPage />} />
          <Route path="/full-stack-development" element={<FullStackDevelopmentPage />} />
          <Route path="/data-analytics" element={<DataAnalyticsPage />} />
          <Route path="/ui-ux-design" element={<UIUXDesignPage />} />
          <Route path="/brand-identity" element={<BrandIdentityPage />} />
          <Route path="/seo-marketing" element={<SEOMarketingPage />} />
          <Route path="/content-creation" element={<ContentCreationPage />} />
          <Route path="/cyber-security" element={<CyberSecurityPage />} />
          <Route path="/quality-assurance" element={<QualityAssurancePage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/complaint" element={<Complaint />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/google" element={<Google />} />
          <Route path="/webdevpage" element={<WebDevPage />} />
          <Route path="/aiintegrationpage" element={<AiIntegrationPage />} />
          <Route path="/uxdesign" element={<UXDesign />} />
          <Route path="/digitalmarket" element={<DigitalMarketingPage />} />
          <Route path="/workpage" element={<WorkPage />} />
          <Route path="/google1ab7400cf65ca469.html" element={<google1ab7400cf65ca469.html />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
