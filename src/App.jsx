import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import GA4 from 'react-ga4';

import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import History from './pages/History';
import MissionVision from './pages/MissionVision';
import Leadership from './pages/Leadership';
import Programs from './pages/Programs';
import Events from './pages/Events';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import Donate from './pages/Donate';
import NotFound from './pages/NotFound';

// Admin imports
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import ProgramsAdmin from './pages/admin/Programs';
import EventsAdmin from './pages/admin/Events';
import Team from './pages/admin/Team';
import Messages from './pages/admin/Messages';
import Newsletter from './pages/admin/Newsletter';
import Settings from './pages/admin/Settings';
import BlogPosts from './pages/admin/BlogPosts';

import seoConfig from './data/seoConfig';

const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';

function App() {
  useEffect(() => {
    GA4.initialize(GA_MEASUREMENT_ID);
  }, []);

  return (
    <HelmetProvider>
      <Helmet>
        <title>{seoConfig.title}</title>
        <meta name="description" content={seoConfig.description} />
        <meta name="keywords" content={seoConfig.keywords} />
        <meta name="author" content={seoConfig.author} />
        <meta property="og:title" content={seoConfig.title} />
        <meta property="og:description" content={seoConfig.description} />
        <meta property="og:image" content={seoConfig.ogImage} />
        <meta property="og:url" content={seoConfig.siteUrl} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoConfig.title} />
        <meta name="twitter:description" content={seoConfig.description} />
        <meta name="twitter:image" content={seoConfig.ogImage} />
        <meta name="twitter:site" content={seoConfig.twitterHandle} />
        <meta name="theme-color" content={seoConfig.themeColor} />
        <link rel="canonical" href={seoConfig.siteUrl} />
      </Helmet>

      <Routes>
        {/* Admin Routes - Standalone */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminLayout><Dashboard /></AdminLayout>} />
        <Route path="/admin/programs" element={<ProgramsAdmin />} />
        <Route path="/admin/events" element={<EventsAdmin />} />
        <Route path="/admin/team" element={<Team />} />
        <Route path="/admin/messages" element={<Messages />} />
        <Route path="/admin/newsletter" element={<Newsletter />} />
        <Route path="/admin/settings" element={<Settings />} />
        <Route path="/admin/blog" element={<BlogPosts />} />
        
        {/* Main Site Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="about/history" element={<History />} />
          <Route path="about/mission" element={<MissionVision />} />
          <Route path="about/leadership" element={<Leadership />} />
          <Route path="programs" element={<Programs />} />
          <Route path="events" element={<Events />} />
          <Route path="resources" element={<Resources />} />
          <Route path="contact" element={<Contact />} />
          <Route path="donate" element={<Donate />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HelmetProvider>
  );
}

export default App;