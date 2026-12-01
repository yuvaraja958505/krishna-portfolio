import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import CoachingPage from './pages/CoachingPage';
import ConsultingPage from './pages/ConsultingPage';
import MentoringPage from './pages/MentoringPage';
import InsightsPage from './pages/InsightsPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import { portfolioApi } from './services/api';
import { useAuth } from './context/AuthContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F0F1F2]">
        <div className="w-8 h-8 border-3 border-[#292D39] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
}

// Initial Verified Data (Guarantees zero blank screen while backend is connecting)
const initialSiteData = {
  profile: {
    id: 1,
    full_name: 'Dr. Krishnan Sampath',
    honorific_title: 'Prof. (Dr.)',
    professional_title: 'The Business Doctor for SME and Family Business',
    hero_kicker: "HELLO, I'M",
    short_bio: 'Indian Air Force veteran and IIM Calcutta alumnus with 40+ years of multi-domain leadership in corporate supply chain, commercial values up to ₹20,000 Crores, and strategic turnaround for scaling enterprises.',
    full_bio: 'Prof. (Dr.) Krishnan Sampath is an Indian Air Force veteran with over 40 years of multi-domain experience spanning 16 years in the IAF managing complex logistics, defense inventory, and critical strategic procurement, followed by 26 years across the Indian corporate spectrum managing commercial values up to ₹20,000 Crores in the construction, capital equipment, and industrial sectors.\n\nHe holds a Ph.D. in Construction Supply Chain, an MBA, M.Phil, M.A., and is an alumnus of IIM Calcutta (Senior Program) and Fellow of the Indian Institute of Materials Management (IIMM Fellow). Today, as founder of AVS Business Consultants, he is widely recognized as "The Business Doctor" empowering SMEs, family businesses, and boardrooms to resolve operational bottlenecks, realign resources, and scale sustainably.',
    portrait_url: '/assets/dr-krishnan-sampath.webp',
    phone: '',
    email: 'skrishphd@gmail.com',
    secondary_email: 'eandtcpl@gmail.com',
    address: 'AVS Business Consultants, Chennai, India',
    experience_years: '40+ Years',
    procurement_scale: '₹20,000+ Cr',
    credentials_summary: 'IAF Veteran & Ph.D | IIM-C Alumnus & IIMM Fellow',
    is_active: 1
  },
  settings: {
    site_title: 'Prof. (Dr.) Krishnan Sampath | The Business Doctor for SME and Family Business',
    logo_text: 'Dr. Krishnan Sampath',
    logo_tagline: 'The Business Doctor',
    contact_email: 'skrishphd@gmail.com',
    secondary_email: 'eandtcpl@gmail.com',
    contact_phone: '',
    contact_address: 'AVS Business Consultants, Chennai, India',
    cta_button_text: "Let's Connect",
    footer_copyright: '© 2026 Prof. (Dr.) Krishnan Sampath. All rights reserved.',
    footer_bio: 'Prof. (Dr.) Krishnan Sampath is an Indian Air Force veteran, IIM Calcutta alumnus, and IIMM Fellow guiding SMEs and family enterprises to strategic excellence.'
  },
  coaching: [
    {
      id: 1,
      title: 'CEO & Founder Strategic Coaching',
      category: 'Executive Coaching',
      description: 'High-impact 1-on-1 strategic guidance for founders and Managing Directors navigating dynamic market shifts, capital allocation, and executive decision-making.',
      duration: '3 to 6 Months',
      target_audience: 'Founders, Managing Directors, Promoters',
      key_deliverables: 'Clarity in decision-making, executive presence, capital strategy, organizational alignment',
      badge: 'High Impact'
    },
    {
      id: 2,
      title: 'Next-Gen Family Business Leadership',
      category: 'Family Business',
      description: 'Empowering second and third-generation successors to bridge generational gaps, assume leadership roles smoothly, and modernize family business operations.',
      duration: '6 Months Program',
      target_audience: 'Next-Gen Family Business Successors & Inheritors',
      key_deliverables: 'Succession readiness, leadership transition, governance frameworks, conflict mitigation',
      badge: 'Flagship'
    },
    {
      id: 3,
      title: 'Operational Discipline & CxO Performance',
      category: 'Leadership Performance',
      description: 'Tailored coaching for operational leaders and divisional heads to build rigorous execution habits, KPI tracking, and cross-functional synergy.',
      duration: '3 Months Immersion',
      target_audience: 'COOs, VP Operations, Supply Chain Directors',
      key_deliverables: 'Operational KPIs, supply chain resilience, team accountability, performance measurement',
      badge: 'Core Operational'
    }
  ],
  consulting: [
    {
      id: 1,
      title: 'Organizational Transformation & Resources Realignment',
      category: 'Business Transformation',
      description: 'Restructuring organizational workflows, cost centers, and departmental capacities to eliminate redundancies, enhance profitability, and optimize workforce performance.',
      methodology: 'Deep diagnostic audit, process re-engineering, structural realignment, milestones review',
      expected_outcomes: '20-35% efficiency gains, optimized overheads, streamlined reporting hierarchy',
      badge: 'Enterprise'
    },
    {
      id: 2,
      title: 'Strategic Sourcing & Supply Chain Optimization',
      category: 'Supply Chain Management',
      description: 'Drawing from 40+ years in defense and industrial procurement to revamp supplier networks, optimize procurement costs, and mitigate supply disruptions.',
      methodology: 'Total Cost of Ownership (TCO) analysis, responsive bidding, vendor matrix audit, risk hedging',
      expected_outcomes: 'Significant procurement savings, resilient vendor partnerships, shortened procurement cycles',
      badge: 'Core Expertise'
    },
    {
      id: 3,
      title: 'Executive Advisory & Board Governance',
      category: 'Board Governance',
      description: 'Providing strategic counsel to enterprise boards, structuring independent director oversight, and institutionalizing disciplined family governance.',
      methodology: 'Governance charters, board evaluations, committee structuring, strategic milestones audit',
      expected_outcomes: 'Enhanced governance integrity, clear succession pathway, aligned stakeholder vision',
      badge: 'Board Advisory'
    }
  ],
  mentoring: [
    {
      id: 1,
      title: 'SME Enterprise Mentorship Retainer',
      category: 'SME Growth',
      description: 'Ongoing executive sounding board and strategic guardianship for SME owners to address real-time business hurdles, market entry, and governance.',
      focus_areas: 'Business resilience, cash flow stewardship, market positioning, crisis resolution',
      session_format: 'Bi-weekly 90-min sessions + emergency on-call guidance',
      badge: 'Retainer'
    },
    {
      id: 2,
      title: 'Family Business Governance & Succession Mentoring',
      category: 'Family Business',
      description: 'Structured advisory for multi-generational family enterprises establishing family constitutions, council charters, and professionalized board oversight.',
      focus_areas: 'Family constitution, advisory boards, inter-generational harmony, wealth stewardship',
      session_format: 'Monthly council meetings + 1-on-1 successor dialogues',
      badge: 'Governance'
    },
    {
      id: 3,
      title: 'CxO Leadership & Executive Search Mentoring',
      category: 'Executive Advisory',
      description: 'Mentoring emerging C-suite executives and advising boards on CxO placement, competency mapping, and leadership onboarding.',
      focus_areas: 'Executive presence, cross-functional mastery, stakeholder management, strategic vision',
      session_format: 'Personalized developmental roadmap + milestone reviews',
      badge: 'Leadership'
    }
  ],
  services: [
    {
      id: 1,
      title: 'Business Consulting & Transformation',
      category: 'Consulting',
      short_description: 'Restructuring organizations, optimizing workflows, and aligning business units for peak profitability and resilience.',
      icon_name: 'TrendingUp',
      color_theme: 'purple'
    },
    {
      id: 2,
      title: 'Strategic Sourcing & Enterprise Leadership',
      category: 'Supply Chain & SCM',
      short_description: 'Empirical supply chain frameworks, vendor matrices, and executive advisory to scale enterprises sustainably.',
      icon_name: 'Briefcase',
      color_theme: 'blue'
    }
  ],
  keynotes: [
    {
      id: 1,
      title: 'Strategic Supply Chain Realignment & SCM Leadership',
      category: 'Keynote Address',
      duration: 'Executive Masterclass',
      event_date: 'National SCM Conclave',
      description: 'Addressing national industry leaders and enterprise founders on optimizing capital budgets, responsive vendor matrices, and mitigating supply disruption.',
      youtube_url: 'https://www.youtube.com',
      youtube_id: 'dQw4w9WgXcQ',
      channel_url: 'https://www.youtube.com',
      sort_order: 1,
      is_active: 1
    },
    {
      id: 2,
      title: 'The Business Doctor: Resolving Operational Logjams in SMEs',
      category: 'Panel Conclave',
      duration: '45 Mins',
      event_date: 'Enterprise Growth Summit',
      description: 'Distilling four decades of corporate and military execution into tactical roadmaps for family business succession and enterprise scaling.',
      youtube_url: 'https://www.youtube.com',
      youtube_id: 'dQw4w9WgXcQ',
      channel_url: 'https://www.youtube.com',
      sort_order: 2,
      is_active: 1
    },
    {
      id: 3,
      title: '16 Years in IAF to Executive Boardrooms: The Discipline Framework',
      category: 'Leadership Lecture',
      duration: '35 Mins',
      event_date: 'IIM Alumni Leadership Series',
      description: 'Translating combat-grade defense inventory discipline and critical procurement into boardroom governance and sustained enterprise profitability.',
      youtube_url: 'https://www.youtube.com',
      youtube_id: 'dQw4w9WgXcQ',
      channel_url: 'https://www.youtube.com',
      sort_order: 3,
      is_active: 1
    }
  ],
  achievements: [],
  testimonials: [],
  qualifications: [],
  experience: [],
  socialLinks: [
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/krishsam?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
    { platform: 'YouTube', url: 'https://youtube.com/@ithebusinessdoctor?si=ab4pmugp3ELi6Boy' },
    { platform: 'Email', url: 'mailto:skrishphd@gmail.com' },
    { platform: 'Website', url: 'https://drkrishnansampath.in/' }
  ]
};

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // Immediately initialized with full verified data (zero white screen)
  const [data, setData] = useState(initialSiteData);

  useEffect(() => {
    let isMounted = true;
    const fetchSiteData = async () => {
      try {
        const [
          profileRes,
          settingsRes,
          coachingRes,
          consultingRes,
          mentoringRes,
          servicesRes,
          achievementsRes,
          testimonialsRes,
          keynotesRes
        ] = await Promise.allSettled([
          portfolioApi.getProfile(),
          portfolioApi.getSettings(),
          portfolioApi.getCoaching(),
          portfolioApi.getConsulting(),
          portfolioApi.getMentoring(),
          portfolioApi.getServices(),
          portfolioApi.getAchievements(),
          portfolioApi.getTestimonials(),
          portfolioApi.getKeynotes()
        ]);

        if (!isMounted) return;

        setData(prev => ({
          ...prev,
          profile: profileRes.status === 'fulfilled' && profileRes.value?.success && profileRes.value.data ? profileRes.value.data : prev.profile,
          settings: settingsRes.status === 'fulfilled' && settingsRes.value?.success && settingsRes.value.data?.settings ? settingsRes.value.data.settings : prev.settings,
          socialLinks: settingsRes.status === 'fulfilled' && settingsRes.value?.success && settingsRes.value.data?.social_links ? settingsRes.value.data.social_links : prev.socialLinks,
          coaching: coachingRes.status === 'fulfilled' && coachingRes.value?.success && coachingRes.value.data?.length ? coachingRes.value.data : prev.coaching,
          consulting: consultingRes.status === 'fulfilled' && consultingRes.value?.success && consultingRes.value.data?.length ? consultingRes.value.data : prev.consulting,
          mentoring: mentoringRes.status === 'fulfilled' && mentoringRes.value?.success && mentoringRes.value.data?.length ? mentoringRes.value.data : prev.mentoring,
          services: servicesRes.status === 'fulfilled' && servicesRes.value?.success && servicesRes.value.data?.length ? servicesRes.value.data : prev.services,
          achievements: achievementsRes.status === 'fulfilled' && achievementsRes.value?.success && achievementsRes.value.data?.length ? achievementsRes.value.data : prev.achievements,
          testimonials: testimonialsRes.status === 'fulfilled' && testimonialsRes.value?.success && testimonialsRes.value.data?.length ? testimonialsRes.value.data : prev.testimonials,
          keynotes: keynotesRes.status === 'fulfilled' && keynotesRes.value?.success && keynotesRes.value.data?.length ? keynotesRes.value.data : prev.keynotes
        }));
      } catch (err) {
        // Fallback already active
      }
    };

    fetchSiteData();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />

      {/* Show Public Header only for non-admin pages */}
      {!isAdminRoute && (
        <Navbar
          settings={data.settings}
          profile={data.profile}
        />
      )}

      {/* Route Views */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage data={data} />} />
          <Route path="/coaching" element={<CoachingPage coaching={data.coaching} settings={data.settings} />} />
          <Route path="/consulting" element={<ConsultingPage consulting={data.consulting} services={data.services} />} />
          <Route path="/mentoring" element={<MentoringPage mentoring={data.mentoring} testimonials={data.testimonials} />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<ArticleDetailPage />} />
          <Route path="/contact" element={<ContactPage settings={data.settings} profile={data.profile} />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Show Public Footer only for non-admin pages */}
      {!isAdminRoute && (
        <Footer
          settings={data.settings}
          profile={data.profile}
          socialLinks={data.socialLinks}
        />
      )}
    </div>
  );
}
