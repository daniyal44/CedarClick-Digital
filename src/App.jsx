import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

// NOTE: this is the legacy Vite app (src/). The live site is the Next.js
// app in pages/, which uses public/ and pages/_app.jsx for verification.
// Only pages that actually exist in src/pages are imported here - the rest
// of the old app's page files (Home, Privacy, Terms, WebDevPage, UXDesign,
// Digitalmarket, WorkPage, AIAutomationPage, FullStackDevelopmentPage,
// DataAnalyticsPage, BrandIdentityPage, SEOMarketingPage, ContentCreationPage,
// CyberSecurityPage, QualityAssurancePage, Complaint) are not in this repo.
import GoogleForm from './pages/Google'
import RapidPrototypingPage from './pages/RapidPrototypingPage'
import UIUXDesignPage from './pages/ui-ux-design-page'
import Userdata from './pages/Userdata'
import Billing from './pages/Billing'
import ConnectionManager from './pages/ConnectionManager'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<GoogleForm />} />
          <Route path="/google" element={<GoogleForm />} />
          <Route path="/rapid-prototyping" element={<RapidPrototypingPage />} />
          <Route path="/ui-ux-design" element={<UIUXDesignPage />} />
          <Route path="/userdata" element={<Userdata />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/connection-manager" element={<ConnectionManager />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
