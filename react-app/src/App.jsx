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
import NewPricingPage from './pages/NewPricingPage';
import NewDevelopmentPage from './pages/NewDevelopmentPage';
import NewHospitalityPage from './pages/NewHospitalityPage';
import NewHomePage from './pages/NewHomePage';
import NewContactPage from './pages/NewContactPage';
import NewBrandingPage from './pages/NewBrandingPage';
import NewSprintPage from './pages/NewSprintPage';
import NewSaaSBrandingPage from './pages/NewSaaSBrandingPage';
import NewQuotePage from './pages/NewQuotePage';
import NewServicesPage from './pages/NewServicesPage';
import NewStudioPage from './pages/NewStudioPage';
import NewPackagingPage from './pages/NewPackagingPage';
import NewVenturePage from './pages/NewVenturePage';
import NewSpatialPage from './pages/NewSpatialPage';
import NewThankYouPage from './pages/NewThankYouPage';
import NewErrorPage from './pages/NewErrorPage';
import NewWorkPage from './pages/NewWorkPage';
import VenturePartnershipPage from './pages/VenturePartnershipPage';
import V2VenturePartnershipPage from './pages/V2VenturePartnershipPage';
import V2PageShell from './components/V2PageShell';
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

            {/* ── COMPLETE V2 /new... DESIGN SYSTEM ROUTES (Never redirects to old UI) ── */}
            <Route path="/new" element={<Navigate to="/newhome" replace />} />
            <Route path="/newhome" element={<NewHomePage />} />
            <Route path="/newhome.html" element={<NewHomePage />} />
            <Route path="/new-home" element={<NewHomePage />} />

            <Route path="/newstudio" element={<NewStudioPage />} />
            <Route path="/newabout" element={<NewStudioPage />} />
            <Route path="/newstudio/*" element={<NewStudioPage />} />

            <Route path="/newwork" element={<NewWorkPage />} />
            <Route path="/newworks" element={<NewWorkPage />} />
            <Route path="/newwork/:projectId" element={<V2PageShell><WorkDetail /></V2PageShell>} />
            <Route path="/newworks/:projectId" element={<V2PageShell><WorkDetail /></V2PageShell>} />

            <Route path="/newspatial-work" element={<V2PageShell><SpatialWork /></V2PageShell>} />
            <Route path="/newspatial-works" element={<V2PageShell><SpatialWork /></V2PageShell>} />
            <Route path="/newinterior-work" element={<V2PageShell><SpatialWork /></V2PageShell>} />
            <Route path="/newinterior-works" element={<V2PageShell><SpatialWork /></V2PageShell>} />
            <Route path="/newspatial-portfolio" element={<V2PageShell><SpatialWork /></V2PageShell>} />

            <Route path="/newservices" element={<NewServicesPage />} />
            <Route path="/newservice" element={<NewServicesPage />} />

            <Route path="/newbranding" element={<NewBrandingPage />} />
            <Route path="/new-branding" element={<NewBrandingPage />} />
            <Route path="/newservices/branding" element={<NewBrandingPage />} />
            <Route path="/newservice/branding" element={<NewBrandingPage />} />

            <Route path="/newsprint" element={<NewSprintPage />} />
            <Route path="/new-sprint" element={<NewSprintPage />} />

            <Route path="/newpackaging" element={<NewPackagingPage />} />
            <Route path="/newpackaging-design" element={<NewPackagingPage />} />
            <Route path="/newservices/packaging" element={<NewPackagingPage />} />
            <Route path="/newservices/packaging-design" element={<NewPackagingPage />} />

            <Route path="/newdevelopment" element={<NewDevelopmentPage />} />
            <Route path="/newweb-development" element={<NewDevelopmentPage />} />
            <Route path="/newhighcode" element={<NewDevelopmentPage />} />
            <Route path="/newservices/development" element={<NewDevelopmentPage />} />
            <Route path="/newservices/web-development" element={<NewDevelopmentPage />} />

            <Route path="/newsaasbranding" element={<NewSaaSBrandingPage />} />
            <Route path="/new-saas-branding" element={<NewSaaSBrandingPage />} />
            <Route path="/newsaas" element={<NewSaaSBrandingPage />} />
            <Route path="/newsaas-branding" element={<NewSaaSBrandingPage />} />
            <Route path="/newui-ux" element={<NewSaaSBrandingPage />} />
            <Route path="/newui-ux-design" element={<NewSaaSBrandingPage />} />
            <Route path="/newservices/saas-branding" element={<NewSaaSBrandingPage />} />
            <Route path="/newservices/ui-ux" element={<NewSaaSBrandingPage />} />

            <Route path="/newhospitality" element={<NewHospitalityPage />} />
            <Route path="/newspatial" element={<NewSpatialPage />} />
            <Route path="/newspatial-branding" element={<NewSpatialPage />} />
            <Route path="/newbrand-environments" element={<NewSpatialPage />} />
            <Route path="/newservices/spatial-branding" element={<NewSpatialPage />} />
            <Route path="/newservices/spatial" element={<NewSpatialPage />} />

            <Route path="/newservices/:serviceId" element={<V2PageShell><ServiceDetail /></V2PageShell>} />
            <Route path="/newservice/:serviceId" element={<V2PageShell><ServiceDetail /></V2PageShell>} />

            <Route path="/newinsights" element={<V2PageShell><Insights /></V2PageShell>} />
            <Route path="/newblog" element={<V2PageShell><Insights /></V2PageShell>} />
            <Route path="/newinsights/:blogId" element={<V2PageShell><BlogDetail /></V2PageShell>} />
            <Route path="/newblog/:blogId" element={<V2PageShell><BlogDetail /></V2PageShell>} />

            <Route path="/newpricing" element={<NewPricingPage />} />
            <Route path="/newinvestment" element={<NewPricingPage />} />

            {/* Venture Partnership routes (Main theme + V2 theme) */}
            <Route path="/venture-partnership" element={<VenturePartnershipPage />} />
            <Route path="/venture-partnerships" element={<VenturePartnershipPage />} />
            <Route path="/v2venture-partnership" element={<V2VenturePartnershipPage />} />
            <Route path="/newventure-partnership" element={<NewVenturePage />} />

            <Route path="/newcontact" element={<NewContactPage />} />
            <Route path="/newcontact.html" element={<NewContactPage />} />
            <Route path="/new-contact" element={<NewContactPage />} />

            <Route path="/newquote" element={<NewQuotePage />} />
            <Route path="/newbrand-readiness" element={<NewQuotePage />} />
            <Route path="/newget-quote" element={<NewQuotePage />} />

            <Route path="/newthank-you" element={<NewThankYouPage />} />
            <Route path="/newerror" element={<NewErrorPage />} />
            <Route path="/new404" element={<NewErrorPage />} />
            <Route path="/newprivacy" element={<V2PageShell><PrivacyPolicy /></V2PageShell>} />
            <Route path="/newprivacy-policy" element={<V2PageShell><PrivacyPolicy /></V2PageShell>} />
            <Route path="/newterms" element={<V2PageShell><TermsOfService /></V2PageShell>} />
            <Route path="/newterms-of-service" element={<V2PageShell><TermsOfService /></V2PageShell>} />
            <Route path="/newterms-and-conditions" element={<V2PageShell><TermsOfService /></V2PageShell>} />
            <Route path="/newlegal/:legalId" element={<V2PageShell><LegalDetail /></V2PageShell>} />

            <Route path="/new/*" element={<NewErrorPage />} />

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
