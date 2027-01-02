import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SmoothScroll from './components/SmoothScroll';
import WhatsAppButton from './components/WhatsAppButton';
import GlobalCTAInterceptor from './components/GlobalCTAInterceptor';
import useAnalytics from './hooks/useAnalytics';
import useSEO from './hooks/useSEO';
import usePWA from './hooks/usePWA';

const Home = lazy(() => import('./pages/Home'));
const Insights = lazy(() => import('./pages/Insights'));
const Services = lazy(() => import('./pages/Services'));
const Studio = lazy(() => import('./pages/Studio'));
const Work = lazy(() => import('./pages/Work'));
const WorkDetail = lazy(() => import('./pages/WorkDetail'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const BrandingPage = lazy(() => import('./pages/BrandingPage'));
const PackagingPage = lazy(() => import('./pages/PackagingPage'));
const DevelopmentPage = lazy(() => import('./pages/DevelopmentPage'));
const SaaSBrandingPage = lazy(() => import('./pages/SaaSBrandingPage'));
const SpatialBrandingPage = lazy(() => import('./pages/SpatialBrandingPage'));
const SpatialWork = lazy(() => import('./pages/SpatialWork'));
const Contact = lazy(() => import('./pages/Contact'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const LegalDetail = lazy(() => import('./pages/LegalDetail'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const Admin = lazy(() => import('./pages/Admin'));
const ThankYou = lazy(() => import('./pages/ThankYou'));
const BrandReadiness = lazy(() => import('./pages/BrandReadiness'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const NewPricingPage = lazy(() => import('./pages/NewPricingPage'));
const NewDevelopmentPage = lazy(() => import('./pages/NewDevelopmentPage'));
const NewHospitalityPage = lazy(() => import('./pages/NewHospitalityPage'));
const NewHomePage = lazy(() => import('./pages/NewHomePage'));
const NewContactPage = lazy(() => import('./pages/NewContactPage'));
const NewBrandingPage = lazy(() => import('./pages/NewBrandingPage'));
const NewSprintPage = lazy(() => import('./pages/NewSprintPage'));
const NewSaaSBrandingPage = lazy(() => import('./pages/NewSaaSBrandingPage'));
const NewQuotePage = lazy(() => import('./pages/NewQuotePage'));
const NewServicesPage = lazy(() => import('./pages/NewServicesPage'));
const NewStudioPage = lazy(() => import('./pages/NewStudioPage'));
const NewPackagingPage = lazy(() => import('./pages/NewPackagingPage'));
const NewVenturePage = lazy(() => import('./pages/NewVenturePage'));
const NewSpatialPage = lazy(() => import('./pages/NewSpatialPage'));
const NewThankYouPage = lazy(() => import('./pages/NewThankYouPage'));
const NewErrorPage = lazy(() => import('./pages/NewErrorPage'));
const NewWorkPage = lazy(() => import('./pages/NewWorkPage'));
const VenturePartnershipPage = lazy(() => import('./pages/VenturePartnershipPage'));
const V2VenturePartnershipPage = lazy(() => import('./pages/V2VenturePartnershipPage'));
const V2PageShell = lazy(() => import('./components/V2PageShell'));

function RouteFallback() {
  const isV2 = typeof window !== 'undefined' && (
    window.location.pathname.startsWith('/new') ||
    window.location.pathname.startsWith('/pricing') ||
    window.location.pathname.startsWith('/investment') ||
    window.location.pathname.startsWith('/v2')
  );
  return <div style={{ minHeight: '100vh', background: isV2 ? '#FCFAEF' : '#EFEBE2' }} aria-busy="true" />;
}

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
          <Suspense fallback={<RouteFallback />}>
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
          </Suspense>
          <WhatsAppButton />
        </div>
      </SmoothScroll>
    </Router>
  );
}
