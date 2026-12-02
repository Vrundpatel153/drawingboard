import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Insights from './pages/Insights';
import Services from './pages/Services';
import Studio from './pages/Studio';
import Work from './pages/Work';
import WorkDetail from './pages/WorkDetail';
import ServiceDetail from './pages/ServiceDetail';
import BrandingPage from './pages/BrandingPage';
import PackagingPage from './pages/PackagingPage';
import DevelopmentPage from './pages/DevelopmentPage';
import SaaSBrandingPage from './pages/SaaSBrandingPage';
import SpatialBrandingPage from './pages/SpatialBrandingPage';
import SpatialWork from './pages/SpatialWork';
import Contact from './pages/Contact';
import BlogDetail from './pages/BlogDetail';
import LegalDetail from './pages/LegalDetail';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Admin from './pages/Admin';
import ThankYou from './pages/ThankYou';
import BrandReadiness from './pages/BrandReadiness';
import PricingPage from './pages/PricingPage';
import NewHomePage from './pages/NewHomePage';
import NewContactPage from './pages/NewContactPage';
import NewBrandingPage from './pages/NewBrandingPage';
import NewSprintPage from './pages/NewSprintPage';
import SmoothScroll from './components/SmoothScroll';
import WhatsAppButton from './components/WhatsAppButton';
import GlobalCTAInterceptor from './components/GlobalCTAInterceptor';
import useAnalytics from './hooks/useAnalytics';
import useSEO from './hooks/useSEO';
import usePWA from './hooks/usePWA';

/* ── RouterAnalytics must live inside <Router> to access location context ── */
function RouterAnalytics() {
  useAnalytics(); // GA4 + GTM tracking on every route change
  useSEO();       // Default SEO for routes that don't call useSEO themselves
  return null;
}

export default function App() {
  // Register PWA / Service Worker
  usePWA();

  return (
    <Router>
      <RouterAnalytics />
      <GlobalCTAInterceptor />
      <SmoothScroll>
        <div id="main">
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Studio / About routes */}
            <Route path="/studio" element={<Studio />} />
            <Route path="/about" element={<Studio />} />
            <Route path="/studio/*" element={<Studio />} />

            {/* Work routes */}
            <Route path="/work" element={<Work />} />
            <Route path="/works" element={<Work />} />
            <Route path="/work/:projectId" element={<WorkDetail />} />
            <Route path="/works/:projectId" element={<WorkDetail />} />

            {/* Dedicated Spatial & Interior Work routes */}
            <Route path="/spatial-work" element={<SpatialWork />} />
            <Route path="/spatial-works" element={<SpatialWork />} />
            <Route path="/interior-work" element={<SpatialWork />} />
            <Route path="/interior-works" element={<SpatialWork />} />
            <Route path="/spatial-portfolio" element={<SpatialWork />} />

            {/* Services routes */}
            <Route path="/services" element={<Services />} />
            <Route path="/service" element={<Services />} />
            {/* Dedicated Branding page */}
            <Route path="/branding" element={<BrandingPage />} />
            <Route path="/services/branding" element={<BrandingPage />} />
            <Route path="/service/branding" element={<BrandingPage />} />
            {/* Dedicated Packaging page */}
            <Route path="/packaging" element={<PackagingPage />} />
            <Route path="/packaging-design" element={<PackagingPage />} />
            <Route path="/services/packaging-design" element={<PackagingPage />} />
            <Route path="/service/packaging-design" element={<PackagingPage />} />
            <Route path="/services/packaging" element={<PackagingPage />} />
            <Route path="/service/packaging" element={<PackagingPage />} />
            {/* Dedicated Development page */}
            <Route path="/web-development" element={<DevelopmentPage />} />
            <Route path="/development" element={<DevelopmentPage />} />
            <Route path="/services/development" element={<DevelopmentPage />} />
            <Route path="/service/development" element={<DevelopmentPage />} />
            <Route path="/services/web-development" element={<DevelopmentPage />} />
            <Route path="/service/web-development" element={<DevelopmentPage />} />
            {/* Dedicated SaaS Branding & UI/UX page */}
            <Route path="/saas-branding" element={<SaaSBrandingPage />} />
            <Route path="/services/saas-branding" element={<SaaSBrandingPage />} />
            <Route path="/service/saas-branding" element={<SaaSBrandingPage />} />
            <Route path="/services/design" element={<SaaSBrandingPage />} />
            <Route path="/service/design" element={<SaaSBrandingPage />} />
            <Route path="/services/ui-ux" element={<SaaSBrandingPage />} />
            <Route path="/service/ui-ux" element={<SaaSBrandingPage />} />
            <Route path="/services/ui-ux-design" element={<SaaSBrandingPage />} />
            <Route path="/service/ui-ux-design" element={<SaaSBrandingPage />} />
            <Route path="/ui-ux" element={<SaaSBrandingPage />} />
            <Route path="/ui-ux-design" element={<SaaSBrandingPage />} />
            {/* Dedicated Spatial Branding & Brand Environments page */}
            <Route path="/spatial-branding" element={<SpatialBrandingPage />} />
            <Route path="/services/spatial-branding" element={<SpatialBrandingPage />} />
            <Route path="/service/spatial-branding" element={<SpatialBrandingPage />} />
            <Route path="/spatial" element={<SpatialBrandingPage />} />
            <Route path="/services/spatial" element={<SpatialBrandingPage />} />
            <Route path="/brand-environments" element={<SpatialBrandingPage />} />
            <Route path="/services/brand-environments" element={<SpatialBrandingPage />} />
            <Route path="/photography" element={<Navigate to="/services/spatial-branding" replace />} />
            <Route path="/services/photography" element={<Navigate to="/services/spatial-branding" replace />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/service/:serviceId" element={<ServiceDetail />} />

            {/* Insights / Blog routes */}
            <Route path="/insights" element={<Insights />} />
            <Route path="/blog" element={<Insights />} />
            <Route path="/insights/:blogId" element={<BlogDetail />} />
            <Route path="/blog/:blogId" element={<BlogDetail />} />

            {/* Contact route */}
            <Route path="/contact" element={<Contact />} />

            {/* Pricing route */}
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/pricing.html" element={<PricingPage />} />
            <Route path="/investment" element={<PricingPage />} />

            {/* New Homepage V17 route */}
            <Route path="/newhome" element={<NewHomePage />} />
            <Route path="/newhome.html" element={<NewHomePage />} />
            <Route path="/new-home" element={<NewHomePage />} />

            {/* New Contact V17 route */}
            <Route path="/newcontact" element={<NewContactPage />} />
            <Route path="/newcontact.html" element={<NewContactPage />} />
            <Route path="/new-contact" element={<NewContactPage />} />

            {/* New Brand Identity & Sprint V2 routes */}
            <Route path="/newbranding" element={<NewBrandingPage />} />
            <Route path="/new-branding" element={<NewBrandingPage />} />
            <Route path="/newsprint" element={<NewSprintPage />} />
            <Route path="/new-sprint" element={<NewSprintPage />} />

            {/* Brand Readiness & Instant Quote routes */}
            <Route path="/brand-readiness" element={<BrandReadiness />} />
            <Route path="/brand-readiness.html" element={<BrandReadiness />} />
            <Route path="/get-quote" element={<BrandReadiness />} />
            <Route path="/quote" element={<BrandReadiness />} />

            {/* Thank You page */}
            <Route path="/thank-you" element={<ThankYou />} />

            {/* Legal routes */}
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/terms-and-conditions" element={<TermsOfService />} />
            <Route path="/legal/:legalId" element={<LegalDetail />} />

            {/* Secret Admin Route */}
            <Route path="/admin" element={<Admin />} />

            {/* Catch-all redirect to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <WhatsAppButton />
        </div>
      </SmoothScroll>
    </Router>
  );
}
