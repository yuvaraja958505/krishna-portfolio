import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi, portfolioApi } from '../../services/api';
import {
  ShieldCheck,
  LogOut,
  Globe,
  User,
  Briefcase,
  Compass,
  TrendingUp,
  HeartHandshake,
  Award,
  MessageSquare,
  BookOpen,
  Settings,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Download,
  RefreshCw,
  ExternalLink,
  Star,
  Layers,
  Database,
  Menu,
  Upload,
  Image as ImageIcon,
  Phone,
  Mail,
  MapPin,
  Video,
  Play
} from 'lucide-react';
import defaultPortrait from '../../assets/dr-krishnan-sampath.webp';
import { resolveMediaUrl } from '../../utils/mediaUrl';

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // Data states
  const [profile, setProfile] = useState({});
  const [services, setServices] = useState([]);
  const [coaching, setCoaching] = useState([]);
  const [consulting, setConsulting] = useState([]);
  const [mentoring, setMentoring] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [keynotes, setKeynotes] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [siteSettings, setSiteSettings] = useState({});

  // Status message
  const [alert, setAlert] = useState({ type: '', text: '' });

  const notify = (text, type = 'success') => {
    setAlert({ text, type });
    setTimeout(() => setAlert({ type: '', text: '' }), 4000);
  };

  // Load all dashboard data
  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      try {
        const [
          statsRes,
          profileRes,
          servicesRes,
          coachingRes,
          consultingRes,
          mentoringRes,
          achievementsRes,
          testimonialsRes,
          blogRes,
          messagesRes,
          settingsRes,
          keynotesRes
        ] = await Promise.all([
          adminApi.getDashboardStats(),
          portfolioApi.getProfile(),
          adminApi.getServices(),
          adminApi.getCoaching(),
          adminApi.getConsulting(),
          adminApi.getMentoring(),
          adminApi.getAchievements(),
          adminApi.getTestimonials(),
          adminApi.getBlogPosts(),
          adminApi.getContactMessages(),
          portfolioApi.getSettings(),
          adminApi.getKeynotes().catch(() => ({ success: false, data: [] }))
        ]);

        if (statsRes.success) setStats(statsRes.data);
        if (profileRes.success) setProfile(profileRes.data || {});
        if (servicesRes.success) setServices(servicesRes.data || []);
        if (coachingRes.success) setCoaching(coachingRes.data || []);
        if (consultingRes.success) setConsulting(consultingRes.data || []);
        if (mentoringRes.success) setMentoring(mentoringRes.data || []);
        if (achievementsRes.success) setAchievements(achievementsRes.data || []);
        if (testimonialsRes.success) setTestimonials(testimonialsRes.data || []);
        if (blogRes.success) setBlogPosts(blogRes.data || []);
        if (messagesRes.success) setMessages(messagesRes.data || []);
        if (settingsRes.success) setSiteSettings(settingsRes.data?.settings || {});
        if (keynotesRes.success) setKeynotes(keynotesRes.data || []);

      } catch (err) {
        console.error('Failed to load admin dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [refreshKey]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  // Save Profile Handler
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await adminApi.updateProfile(profile);
      if (res.success) {
        notify('Profile updated successfully!');
      }
    } catch (err) {
      notify(err.message || 'Error updating profile', 'error');
    }
  };

  // Import / Upload Profile Image Handler
  const handleImageImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Instant local preview
    const reader = new FileReader();
    reader.onload = () => {
      setProfile(prev => ({ ...prev, portrait_url: reader.result }));
      notify('Image imported! Click "Save Profile Changes" to persist.');
    };
    reader.readAsDataURL(file);

    // Also upload to server
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await adminApi.uploadMedia(formData);
      if (res?.data?.url) {
        setProfile(prev => ({ ...prev, portrait_url: res.data.url }));
      }
    } catch (err) {
      // Local preview is active
    }
  };

  // Save Settings Handler
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await adminApi.updateSettings({ settings: siteSettings });
      if (res.success) {
        notify('Website settings updated successfully!');
      }
    } catch (err) {
      notify(err.message || 'Error updating settings', 'error');
    }
  };

  // Service CRUD handlers
  const [editingService, setEditingService] = useState(null);
  const handleSaveService = async (e) => {
    e.preventDefault();
    try {
      if (editingService.id) {
        await adminApi.updateService(editingService.id, editingService);
        notify('Service updated');
      } else {
        await adminApi.createService(editingService);
        notify('Service created');
      }
      setEditingService(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteService = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      await adminApi.deleteService(id);
      notify('Service deleted');
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  // Coaching CRUD handlers
  const [editingCoaching, setEditingCoaching] = useState(null);
  const handleSaveCoaching = async (e) => {
    e.preventDefault();
    try {
      if (editingCoaching.id) {
        await adminApi.updateCoaching(editingCoaching.id, editingCoaching);
        notify('Coaching program updated');
      } else {
        await adminApi.createCoaching(editingCoaching);
        notify('Coaching program created');
      }
      setEditingCoaching(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteCoaching = async (id) => {
    if (!window.confirm('Delete this coaching program?')) return;
    try {
      await adminApi.deleteCoaching(id);
      notify('Coaching program deleted');
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  // Consulting CRUD handlers
  const [editingConsulting, setEditingConsulting] = useState(null);
  const handleSaveConsulting = async (e) => {
    e.preventDefault();
    try {
      if (editingConsulting.id) {
        await adminApi.updateConsulting(editingConsulting.id, editingConsulting);
        notify('Consulting practice area updated');
      } else {
        await adminApi.createConsulting(editingConsulting);
        notify('Consulting practice area created');
      }
      setEditingConsulting(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteConsulting = async (id) => {
    if (!window.confirm('Delete this consulting practice area?')) return;
    try {
      await adminApi.deleteConsulting(id);
      notify('Consulting practice area deleted');
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  // Mentoring CRUD handlers
  const [editingMentoring, setEditingMentoring] = useState(null);
  const handleSaveMentoring = async (e) => {
    e.preventDefault();
    try {
      if (editingMentoring.id) {
        await adminApi.updateMentoring(editingMentoring.id, editingMentoring);
        notify('Mentorship program updated');
      } else {
        await adminApi.createMentoring(editingMentoring);
        notify('Mentorship program created');
      }
      setEditingMentoring(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteMentoring = async (id) => {
    if (!window.confirm('Delete this mentorship program?')) return;
    try {
      await adminApi.deleteMentoring(id);
      notify('Mentorship program deleted');
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  // Achievements CRUD handlers
  const [editingAchievement, setEditingAchievement] = useState(null);
  const handleSaveAchievement = async (e) => {
    e.preventDefault();
    try {
      if (editingAchievement.id) {
        await adminApi.updateAchievement(editingAchievement.id, editingAchievement);
        notify('Achievement milestone updated');
      } else {
        await adminApi.createAchievement(editingAchievement);
        notify('Achievement milestone created');
      }
      setEditingAchievement(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteAchievement = async (id) => {
    if (!window.confirm('Delete this achievement milestone?')) return;
    try {
      await adminApi.deleteAchievement(id);
      notify('Achievement milestone deleted');
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  // Testimonials CRUD handlers
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const handleSaveTestimonial = async (e) => {
    e.preventDefault();
    try {
      if (editingTestimonial.id) {
        await adminApi.updateTestimonial(editingTestimonial.id, editingTestimonial);
        notify('Testimonial updated');
      } else {
        await adminApi.createTestimonial(editingTestimonial);
        notify('Testimonial created');
      }
      setEditingTestimonial(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteTestimonial = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await adminApi.deleteTestimonial(id);
      notify('Testimonial deleted');
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  // Keynotes & Media CRUD handlers
  const [editingKeynote, setEditingKeynote] = useState(null);
  const handleSaveKeynote = async (e) => {
    e.preventDefault();
    try {
      if (editingKeynote.id) {
        await adminApi.updateKeynote(editingKeynote.id, editingKeynote);
        notify('Keynote / talk updated successfully');
      } else {
        await adminApi.createKeynote(editingKeynote);
        notify('Keynote / talk created successfully');
      }
      setEditingKeynote(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteKeynote = async (id) => {
    if (!window.confirm('Delete this keynote / talk?')) return;
    try {
      await adminApi.deleteKeynote(id);
      notify('Keynote / talk deleted successfully');
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  // Blog CRUD handlers
  const [editingBlogPost, setEditingBlogPost] = useState(null);

  const handleArticleImageImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setEditingBlogPost(prev => ({ ...prev, cover_image: reader.result }));
    };
    reader.readAsDataURL(file);

    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await adminApi.uploadMedia(formData);
      if (res?.data?.url) {
        setEditingBlogPost(prev => ({ ...prev, cover_image: res.data.url }));
      }
    } catch (err) {
      // Local preview is active
    }
  };

  const handleInsertContentImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const imgMarkdown = `\n\n![${file.name.replace(/\.[^/.]+$/, '')}](${reader.result})\n\n`;
      setEditingBlogPost(prev => ({
        ...prev,
        content: (prev.content || '') + imgMarkdown
      }));
      notify('Image inserted into article body!');
    };
    reader.readAsDataURL(file);

    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await adminApi.uploadMedia(formData);
      if (res?.data?.url) {
        setEditingBlogPost(prev => ({
          ...prev,
          content: prev.content ? prev.content.replace(reader.result, res.data.url) : (prev.content || '') + `\n\n![${file.name.replace(/\.[^/.]+$/, '')}](${res.data.url})\n\n`
        }));
      }
    } catch (err) {
      // Local preview active
    }
  };

  const handleSaveBlogPost = async (e) => {
    e.preventDefault();
    try {
      if (editingBlogPost.id) {
        await adminApi.updateBlogPost(editingBlogPost.id, editingBlogPost);
        notify('Article updated');
      } else {
        await adminApi.createBlogPost(editingBlogPost);
        notify('Article created');
      }
      setEditingBlogPost(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteBlogPost = async (id) => {
    if (!window.confirm('Delete this article?')) return;
    try {
      await adminApi.deleteBlogPost(id);
      notify('Article deleted');
      setRefreshKey(k => k + 1);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  // Contact message handlers
  const handleMarkMessageRead = async (id) => {
    try {
      await adminApi.markContactRead(id);
      setMessages(messages.map(m => m.id === id ? { ...m, is_read: 1 } : m));
      notify('Message marked as read');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Delete this contact message?')) return;
    try {
      await adminApi.deleteContactMessage(id);
      setMessages(messages.filter(m => m.id !== id));
      notify('Message deleted');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const navSections = [
    {
      title: 'OVERVIEW',
      items: [
        { id: 'overview', label: 'Dashboard Overview', icon: Layers },
        { id: 'messages', label: 'Contact Inquiries', icon: MessageSquare, badge: stats?.metrics?.unread_messages || 0 },
      ]
    },
    {
      title: 'CONTENT MANAGEMENT',
      items: [
        { id: 'profile', label: 'Profile & Bio', icon: User },
        { id: 'services', label: 'Services', icon: Briefcase },
        { id: 'coaching', label: 'Coaching', icon: Compass },
        { id: 'consulting', label: 'Consulting', icon: TrendingUp },
        { id: 'mentoring', label: 'Mentoring', icon: HeartHandshake },
        { id: 'keynotes', label: 'Keynotes & Media', icon: Video },
        { id: 'achievements', label: 'Achievements', icon: Award },
        { id: 'testimonials', label: 'Testimonials', icon: Star },
        { id: 'blog', label: 'Blog & Articles', icon: BookOpen },
      ]
    },
    {
      title: 'SYSTEM CONFIG',
      items: [
        { id: 'settings', label: 'Website Settings', icon: Settings },
      ]
    }
  ];

  const currentTabLabel = navSections.flatMap(s => s.items).find(t => t.id === activeTab)?.label || 'Dashboard';

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Fixed Left Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 sm:w-72 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
        <div>
          {/* Brand Header */}
          <div className="h-16 px-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#000000] text-white flex items-center justify-center font-bold text-sm shadow-sm">
                KS
              </div>
              <div>
                <span className="font-bold text-slate-900 tracking-tight block text-sm">
                  Dr. Krishnan Sampath
                </span>
                <span className="text-[10px] text-[#292D39] font-bold block uppercase tracking-wider">
                  Admin Portal
                </span>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Section Groups */}
          <div className="px-4 py-5 space-y-6 overflow-y-auto max-h-[calc(100vh-170px)]">
            {navSections.map((section, idx) => (
              <div key={idx}>
                <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {section.title}
                </div>
                <div className="space-y-1">
                  {section.items.map(tab => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${isActive
                          ? 'bg-[#000000] text-white shadow-sm shadow-sm'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                          <span>{tab.label}</span>
                        </div>

                        {tab.badge > 0 && (
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-white text-[#292D39]' : 'bg-[#F0F1F2] text-[#292D39]'
                            }`}>
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 space-y-2">
          <Link
            to="/"
            target="_blank"
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-[#000000] hover:bg-white border border-transparent hover:border-slate-200 transition-all"
          >
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span>Live Website</span>
            </div>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors text-left"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base font-bold text-[#172554]">
                {currentTabLabel}
              </h1>
              <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
                AVS Business Consultants • Personal Portfolio
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Database Engine Pill */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
              <Database className="w-3.5 h-3.5 text-[#292D39]" />
              <span>DB: <span className="uppercase text-[#292D39]">{stats?.system?.db_driver || 'mysql'}</span></span>
            </div>

            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#000000] hover:bg-slate-50 border border-slate-200 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>View Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </header>

        {/* Alert Banner */}
        {alert.text && (
          <div className={`p-3 text-center text-xs font-bold transition-all ${alert.type === 'error' ? 'bg-red-500 text-white' : 'bg-emerald-600 text-white'
            }`}>
            {alert.text}
          </div>
        )}

        {/* Dashboard Body */}
        <div className="p-4 sm:p-8 flex-1">

          {/* 1. OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Quick Metrics Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="text-xs font-bold text-slate-400 uppercase">Inquiries</div>
                  <div className="text-2xl font-extrabold text-[#172554] mt-1">{stats?.metrics?.total_messages || 0}</div>
                  <div className="text-[11px] text-[#292D39] font-semibold mt-0.5">{stats?.metrics?.unread_messages || 0} unread</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="text-xs font-bold text-slate-400 uppercase">Coaching</div>
                  <div className="text-2xl font-extrabold text-[#172554] mt-1">{stats?.metrics?.total_coaching || 0}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Programs active</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="text-xs font-bold text-slate-400 uppercase">Consulting</div>
                  <div className="text-2xl font-extrabold text-[#172554] mt-1">{stats?.metrics?.total_consulting || 0}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Practice areas</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="text-xs font-bold text-slate-400 uppercase">Mentoring</div>
                  <div className="text-2xl font-extrabold text-[#172554] mt-1">{stats?.metrics?.total_mentoring || 0}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Retainers</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="text-xs font-bold text-slate-400 uppercase">Services</div>
                  <div className="text-2xl font-extrabold text-[#172554] mt-1">{stats?.metrics?.total_services || 0}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Service cards</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="text-xs font-bold text-slate-400 uppercase">Articles</div>
                  <div className="text-2xl font-extrabold text-[#172554] mt-1">{stats?.metrics?.total_blog || 0}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Published insights</div>
                </div>
              </div>

              {/* System Diagnostics & Database Driver Banner */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                    <Database className="w-5 h-5 text-[#292D39]" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Active Storage Engine: <span className="uppercase text-[#292D39]">{stats?.system?.db_driver || 'mysql'}</span>
                    </div>
                    <div className="text-xs text-slate-500">
                      PHP {stats?.system?.php_version || '8.2'} • Server Time: {stats?.system?.server_time || ''}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  Connected to Database: <code className="font-mono font-bold text-slate-800">krishnan_portfolio</code>
                </div>
              </div>

              {/* Recent Inquiries Quick Table */}
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#172554]">Recent Inquiries</h3>
                    <p className="text-xs text-slate-500">Latest messages submitted through the website</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('messages')}
                    className="text-xs font-bold text-[#292D39] hover:underline"
                  >
                    View All Messages ({messages.length}) →
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {messages.slice(0, 5).map(m => (
                    <div key={m.id} className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{m.full_name}</span>
                          {!m.is_read && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F0F1F2] text-[#292D39]">
                              New
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500">{m.email} • {m.phone || 'No phone'}</div>
                        <div className="text-xs text-slate-700 italic">"{m.subject}"</div>
                      </div>
                      <div className="text-xs text-slate-400">{m.created_at}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. PROFILE TAB */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#172554]">Profile & Professional Bio</h3>
                <p className="text-xs text-slate-500">Edit the primary personal branding and hero content</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={profile.full_name || ''}
                    onChange={e => setProfile({ ...profile, full_name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Honorific / Title Prefix</label>
                  <input
                    type="text"
                    value={profile.honorific_title || ''}
                    onChange={e => setProfile({ ...profile, honorific_title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Professional Title</label>
                  <input
                    type="text"
                    value={profile.professional_title || ''}
                    onChange={e => setProfile({ ...profile, professional_title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Hero Kicker</label>
                  <input
                    type="text"
                    value={profile.hero_kicker || ''}
                    onChange={e => setProfile({ ...profile, hero_kicker: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Short Bio (Hero section)</label>
                  <textarea
                    rows={3}
                    value={profile.short_bio || ''}
                    onChange={e => setProfile({ ...profile, short_bio: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Full Biography (About section)</label>
                  <textarea
                    rows={6}
                    value={profile.full_bio || ''}
                    onChange={e => setProfile({ ...profile, full_bio: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Commercial Scale (e.g. ₹20,000+ Cr)</label>
                  <input
                    type="text"
                    value={profile.procurement_scale || ''}
                    onChange={e => setProfile({ ...profile, procurement_scale: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                {/* Dynamic Contact Credentials */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#292D39]" />
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={profile.phone || ''}
                    onChange={e => setProfile({ ...profile, phone: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                {/* Dynamic Contact Credentials */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#292D39]" />
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={profile.phone || ''}
                    onChange={e => setProfile({ ...profile, phone: e.target.value })}
                    placeholder="+91 98400 12345"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#292D39]" />
                    Consultancy Office / Practice Address
                  </label>
                  <input
                    type="text"
                    value={profile.address || ''}
                    onChange={e => setProfile({ ...profile, address: e.target.value })}
                    placeholder="AVS Business Consultants, Chennai, India"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#292D39]" />
                    Consultancy Office / Practice Address
                  </label>
                  <input
                    type="text"
                    value={profile.address || ''}
                    onChange={e => setProfile({ ...profile, address: e.target.value })}
                    placeholder="AVS Business Consultants, Bangalore & Chennai, India"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                    Profile Portrait Image
                  </label>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    {/* Circular Preview with Dark Ring */}
                    <div className="relative w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#292D39] to-[#000000] shrink-0 shadow-md">
                      <div className="w-full h-full rounded-full bg-white overflow-hidden flex items-center justify-center">
                        <img
                          src={profile.portrait_url || defaultPortrait}
                          alt="Profile Preview"
                          className="w-full h-full object-cover object-top"
                          onError={(e) => { e.currentTarget.src = defaultPortrait; }}
                        />
                      </div>
                    </div>

                    {/* Actions & Inputs */}
                    <div className="flex-1 space-y-3 w-full">
                      <div className="flex flex-wrap items-center gap-3">
                        {/* File Import Button */}
                        <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#000000] hover:bg-[#292D39] text-white text-xs font-bold cursor-pointer shadow-sm transition-all hover:scale-105">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Import Image File</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageImport}
                            className="hidden"
                          />
                        </label>

                        {/* Reset to Default Button */}
                        <button
                          type="button"
                          onClick={() => {
                            setProfile(prev => ({ ...prev, portrait_url: '/assets/dr-krishnan-sampath.webp' }));
                            notify('Restored default Dr. Krishnan Sampath portrait photo.');
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-all"
                        >
                          <RefreshCw className="w-3.5 h-3.5 text-[#292D39]" />
                          <span>Use Default Photo</span>
                        </button>
                      </div>

                      {/* Direct URL / Path Input */}
                      <div>
                        <input
                          type="text"
                          value={profile.portrait_url || ''}
                          onChange={e => setProfile({ ...profile, portrait_url: e.target.value })}
                          placeholder="/assets/dr-krishnan-sampath.webp"
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-xs bg-white focus:border-[#292D39] outline-none font-mono"
                        />
                        <span className="text-[11px] text-slate-500 mt-1 block">
                          Import an image from your computer using the orange button, or specify an image URL.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#000000] hover:bg-[#292D39] text-white font-bold text-sm shadow-sm transition-all"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          )}

          {/* 3. SERVICES CRUD TAB */}
          {activeTab === 'services' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#172554]">Professional Services</h3>
                  <p className="text-xs text-slate-500">Manage cards displayed in "I Provide a Wide Range of Professional Services"</p>
                </div>
                <button
                  onClick={() => setEditingService({
                    title: '',
                    category: 'Consulting',
                    short_description: '',
                    icon_name: 'TrendingUp',
                    color_theme: 'purple',
                    sort_order: services.length + 1,
                    is_active: 1
                  })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#000000] text-white text-xs font-bold shadow-xs hover:bg-[#292D39]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Service</span>
                </button>
              </div>

              {/* Service Edit Modal / Inline Form */}
              {editingService && (
                <form onSubmit={handleSaveService} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#172554]">
                      {editingService.id ? 'Edit Service' : 'New Service'}
                    </h4>
                    <button type="button" onClick={() => setEditingService(null)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={editingService.title || ''}
                        onChange={e => setEditingService({ ...editingService, title: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                      <input
                        type="text"
                        value={editingService.category || ''}
                        onChange={e => setEditingService({ ...editingService, category: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Short Description</label>
                      <input
                        type="text"
                        value={editingService.short_description || ''}
                        onChange={e => setEditingService({ ...editingService, short_description: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Color Theme</label>
                      <select
                        value={editingService.color_theme || 'orange'}
                        onChange={e => setEditingService({ ...editingService, color_theme: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      >
                        <option value="purple">Purple</option>
                        <option value="orange">Orange</option>
                        <option value="pink">Pink</option>
                        <option value="blue">Blue</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Icon Name</label>
                      <select
                        value={editingService.icon_name || 'TrendingUp'}
                        onChange={e => setEditingService({ ...editingService, icon_name: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      >
                        <option value="TrendingUp">TrendingUp</option>
                        <option value="DollarSign">DollarSign</option>
                        <option value="Globe">Globe</option>
                        <option value="Building2">Building2</option>
                        <option value="Briefcase">Briefcase</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingService(null)}
                      className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#000000] text-white text-xs font-bold"
                    >
                      Save Service
                    </button>
                  </div>
                </form>
              )}

              {/* Services Table */}
              <div className="divide-y divide-slate-100">
                {services.map(s => (
                  <div key={s.id} className="py-4 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">{s.title}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 uppercase">
                          {s.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{s.short_description}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingService(s)}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-[#000000]"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteService(s.id)}
                        className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. COACHING CRUD TAB */}
          {activeTab === 'coaching' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#172554]">Coaching Programs</h3>
                  <p className="text-xs text-slate-500">Manage programs displayed on the Coaching page</p>
                </div>
                <button
                  onClick={() => setEditingCoaching({
                    title: '',
                    category: 'Executive Coaching',
                    description: '',
                    duration: '3 to 6 Months',
                    target_audience: 'Founders & Promoters',
                    key_deliverables: '',
                    badge: 'Strategic',
                    sort_order: coaching.length + 1,
                    is_active: 1
                  })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#000000] text-white text-xs font-bold shadow-xs hover:bg-[#292D39]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Coaching Program</span>
                </button>
              </div>

              {editingCoaching && (
                <form onSubmit={handleSaveCoaching} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#172554]">
                      {editingCoaching.id ? 'Edit Program' : 'New Program'}
                    </h4>
                    <button type="button" onClick={() => setEditingCoaching(null)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={editingCoaching.title || ''}
                        onChange={e => setEditingCoaching({ ...editingCoaching, title: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Duration</label>
                      <input
                        type="text"
                        value={editingCoaching.duration || ''}
                        onChange={e => setEditingCoaching({ ...editingCoaching, duration: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Target Audience</label>
                      <input
                        type="text"
                        value={editingCoaching.target_audience || ''}
                        onChange={e => setEditingCoaching({ ...editingCoaching, target_audience: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                      <textarea
                        rows={3}
                        value={editingCoaching.description || ''}
                        onChange={e => setEditingCoaching({ ...editingCoaching, description: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingCoaching(null)}
                      className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#000000] text-white text-xs font-bold"
                    >
                      Save Program
                    </button>
                  </div>
                </form>
              )}

              <div className="divide-y divide-slate-100">
                {coaching.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400">No coaching programs found. Click above to add one.</div>
                ) : (
                  coaching.map(c => (
                    <div key={c.id} className="py-4 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{c.title}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F0F1F2] text-[#292D39]">
                            {c.duration}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{c.description}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingCoaching(c)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-[#000000]"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteCoaching(c.id)}
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* CONSULTING CRUD TAB */}
          {activeTab === 'consulting' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#172554]">Consulting Practices</h3>
                  <p className="text-xs text-slate-500">Manage areas of consulting expertise and advisory frameworks</p>
                </div>
                <button
                  onClick={() => setEditingConsulting({
                    title: '',
                    category: 'Organizational Consulting',
                    description: '',
                    methodology: '',
                    expected_outcomes: '',
                    badge: 'Advisory',
                    sort_order: consulting.length + 1,
                    is_active: 1
                  })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#000000] text-white text-xs font-bold shadow-xs hover:bg-[#292D39]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Practice Area</span>
                </button>
              </div>

              {editingConsulting && (
                <form onSubmit={handleSaveConsulting} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#172554]">
                      {editingConsulting.id ? 'Edit Practice Area' : 'New Practice Area'}
                    </h4>
                    <button type="button" onClick={() => setEditingConsulting(null)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={editingConsulting.title || ''}
                        onChange={e => setEditingConsulting({ ...editingConsulting, title: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                      <input
                        type="text"
                        value={editingConsulting.category || ''}
                        onChange={e => setEditingConsulting({ ...editingConsulting, category: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                      <textarea
                        rows={3}
                        value={editingConsulting.description || ''}
                        onChange={e => setEditingConsulting({ ...editingConsulting, description: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Methodology</label>
                      <input
                        type="text"
                        value={editingConsulting.methodology || ''}
                        onChange={e => setEditingConsulting({ ...editingConsulting, methodology: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Expected Outcomes</label>
                      <input
                        type="text"
                        value={editingConsulting.expected_outcomes || ''}
                        onChange={e => setEditingConsulting({ ...editingConsulting, expected_outcomes: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingConsulting(null)}
                      className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#000000] text-white text-xs font-bold"
                    >
                      Save Practice Area
                    </button>
                  </div>
                </form>
              )}

              <div className="divide-y divide-slate-100">
                {consulting.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400">No consulting practice areas found. Click above to add one.</div>
                ) : (
                  consulting.map(c => (
                    <div key={c.id} className="py-4 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{c.title}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F0F1F2] text-[#292D39]">
                            {c.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{c.description}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingConsulting(c)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-[#000000]"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteConsulting(c.id)}
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* MENTORING CRUD TAB */}
          {activeTab === 'mentoring' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#172554]">Corporate Mentorship</h3>
                  <p className="text-xs text-slate-500">Manage SME growth and family business governance retainers</p>
                </div>
                <button
                  onClick={() => setEditingMentoring({
                    title: '',
                    category: 'Corporate Mentorship',
                    description: '',
                    focus_areas: '',
                    session_format: 'Bi-weekly Sessions',
                    badge: 'Mentorship',
                    sort_order: mentoring.length + 1,
                    is_active: 1
                  })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#000000] text-white text-xs font-bold shadow-xs hover:bg-[#292D39]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Mentoring Program</span>
                </button>
              </div>

              {editingMentoring && (
                <form onSubmit={handleSaveMentoring} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#172554]">
                      {editingMentoring.id ? 'Edit Mentoring Program' : 'New Mentoring Program'}
                    </h4>
                    <button type="button" onClick={() => setEditingMentoring(null)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Metric Value (e.g. 40+ Yrs, ₹20,000+ Cr)</label>
                    <input
                      type="text"
                      value={editingAchievement.metric_value || ''}
                      onChange={e => setEditingAchievement({ ...editingAchievement, metric_value: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingMentoring(null)}
                      className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#000000] text-white text-xs font-bold"
                    >
                      Save Mentoring Program
                    </button>
                  </div>
                </form>
              )}

              <div className="divide-y divide-slate-100">
                {mentoring.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400">No mentoring programs found. Click above to add one.</div>
                ) : (
                  mentoring.map(m => (
                    <div key={m.id} className="py-4 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{m.title}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F0F1F2] text-[#292D39]">
                            {m.session_format}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{m.description}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingMentoring(m)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-[#000000]"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteMentoring(m.id)}
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ACHIEVEMENTS CRUD TAB */}
          {activeTab === 'achievements' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#172554]">Verified Achievements & Milestones</h3>
                  <p className="text-xs text-slate-500">Manage statistics cards and key verified milestones</p>
                </div>
                <button
                  onClick={() => setEditingAchievement({
                    title: '',
                    subtitle: '',
                    metric_value: '',
                    metric_label: '',
                    description: '',
                    icon_name: 'Award',
                    year: '',
                    is_featured: 1,
                    sort_order: achievements.length + 1
                  })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#000000] text-white text-xs font-bold shadow-xs hover:bg-[#292D39]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Achievement</span>
                </button>
              </div>

              {editingAchievement && (
                <form onSubmit={handleSaveAchievement} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#172554]">
                      {editingAchievement.id ? 'Edit Achievement' : 'New Achievement'}
                    </h4>
                    <button type="button" onClick={() => setEditingAchievement(null)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={editingAchievement.title || ''}
                        onChange={e => setEditingAchievement({ ...editingAchievement, title: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Metric Value (e.g. 40+ Yrs, ₹9,000+ Cr)</label>
                      <input
                        type="text"
                        value={editingAchievement.metric_value || ''}
                        onChange={e => setEditingAchievement({ ...editingAchievement, metric_value: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Metric Label</label>
                      <input
                        type="text"
                        value={editingAchievement.metric_label || ''}
                        onChange={e => setEditingAchievement({ ...editingAchievement, metric_label: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Icon Name</label>
                      <select
                        value={editingAchievement.icon_name || 'Award'}
                        onChange={e => setEditingAchievement({ ...editingAchievement, icon_name: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      >
                        <option value="ShieldCheck">ShieldCheck (Defense)</option>
                        <option value="BarChart3">BarChart3 (Scale/Procurement)</option>
                        <option value="Users">Users (Advisory)</option>
                        <option value="GraduationCap">GraduationCap (Doctoral/IIM)</option>
                        <option value="Award">Award</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                      <textarea
                        rows={2}
                        value={editingAchievement.description || ''}
                        onChange={e => setEditingAchievement({ ...editingAchievement, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingAchievement(null)}
                      className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#000000] text-white text-xs font-bold"
                    >
                      Save Achievement
                    </button>
                  </div>
                </form>
              )}

              <div className="divide-y divide-slate-100">
                {achievements.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400">No achievements found. Click above to add one.</div>
                ) : (
                  achievements.map(a => (
                    <div key={a.id} className="py-4 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{a.title}</span>
                          <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-[#F0F1F2] text-[#292D39]">
                            {a.metric_value}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{a.metric_label} • {a.description}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingAchievement(a)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-[#000000]"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteAchievement(a.id)}
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TESTIMONIALS CRUD TAB */}
          {activeTab === 'testimonials' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#172554]">Testimonials & Reviews</h3>
                  <p className="text-xs text-slate-500">Manage client endorsements, ratings, and quotes</p>
                </div>
                <button
                  onClick={() => setEditingTestimonial({
                    author_name: '',
                    designation: '',
                    company: '',
                    testimonial_text: '',
                    rating: 5,
                    avatar_url: '',
                    is_active: 1,
                    sort_order: testimonials.length + 1
                  })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#000000] text-white text-xs font-bold shadow-xs hover:bg-[#292D39]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Testimonial</span>
                </button>
              </div>

              {editingTestimonial && (
                <form onSubmit={handleSaveTestimonial} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#172554]">
                      {editingTestimonial.id ? 'Edit Testimonial' : 'New Testimonial'}
                    </h4>
                    <button type="button" onClick={() => setEditingTestimonial(null)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Author Name</label>
                      <input
                        type="text"
                        value={editingTestimonial.author_name || ''}
                        onChange={e => setEditingTestimonial({ ...editingTestimonial, author_name: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Designation</label>
                      <input
                        type="text"
                        value={editingTestimonial.designation || ''}
                        onChange={e => setEditingTestimonial({ ...editingTestimonial, designation: e.target.value })}
                        required
                        placeholder="e.g. Managing Director"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Company / Organization</label>
                      <input
                        type="text"
                        value={editingTestimonial.company || ''}
                        onChange={e => setEditingTestimonial({ ...editingTestimonial, company: e.target.value })}
                        placeholder="e.g. Precision Engineering Corp"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Rating (Stars: 1 to 5)</label>
                      <select
                        value={editingTestimonial.rating || 5}
                        onChange={e => setEditingTestimonial({ ...editingTestimonial, rating: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      >
                        <option value={5}>5 Stars (★★★★★)</option>
                        <option value={4}>4 Stars (★★★★☆)</option>
                        <option value={3}>3 Stars (★★★☆☆)</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Testimonial Quote</label>
                      <textarea
                        rows={3}
                        value={editingTestimonial.testimonial_text || ''}
                        onChange={e => setEditingTestimonial({ ...editingTestimonial, testimonial_text: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingTestimonial(null)}
                      className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#000000] text-white text-xs font-bold"
                    >
                      Save Testimonial
                    </button>
                  </div>
                </form>
              )}

              <div className="divide-y divide-slate-100">
                {testimonials.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400">No testimonials found. Click above to add one.</div>
                ) : (
                  testimonials.map(t => (
                    <div key={t.id} className="py-4 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{t.author_name}</span>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {t.designation} {t.company ? `• ${t.company}` : ''}
                          </span>
                          <span className="text-[#292D39] text-xs font-bold">
                            {'★'.repeat(t.rating || 5)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 italic">"{t.testimonial_text}"</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingTestimonial(t)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-[#000000]"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteTestimonial(t.id)}
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* KEYNOTES & MEDIA CRUD TAB */}
          {activeTab === 'keynotes' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#172554]">Keynote Addresses &amp; Media Appearances</h3>
                  <p className="text-xs text-slate-500">Manage talks, conclaves, lectures, and YouTube video embeds</p>
                </div>
                <button
                  onClick={() => setEditingKeynote({
                    title: '',
                    category: 'Keynote Address',
                    duration: 'Executive Masterclass',
                    event_date: 'National SCM Conclave',
                    description: '',
                    youtube_url: '',
                    youtube_id: 'dQw4w9WgXcQ',
                    channel_url: 'https://www.youtube.com',
                    sort_order: keynotes.length + 1,
                    is_active: 1
                  })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#000000] text-white text-xs font-bold shadow-xs hover:bg-[#292D39]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Keynote / Talk</span>
                </button>
              </div>

              {/* Keynote Edit / Create Modal Inline Form */}
              {editingKeynote && (
                <form onSubmit={handleSaveKeynote} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h4 className="font-bold text-sm text-[#172554]">
                      {editingKeynote.id ? 'Edit Keynote / Talk' : 'New Keynote / Talk'}
                    </h4>
                    <button type="button" onClick={() => setEditingKeynote(null)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Keynote / Talk Title *</label>
                      <input
                        type="text"
                        required
                        value={editingKeynote.title || ''}
                        onChange={e => setEditingKeynote({ ...editingKeynote, title: e.target.value })}
                        placeholder="e.g. Strategic Supply Chain Realignment & SCM Leadership"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:border-[#292D39] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Category / Format</label>
                      <input
                        type="text"
                        value={editingKeynote.category || ''}
                        onChange={e => setEditingKeynote({ ...editingKeynote, category: e.target.value })}
                        placeholder="e.g. Keynote Address, Panel Conclave, Leadership Lecture"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:border-[#292D39] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Duration / Session Type</label>
                      <input
                        type="text"
                        value={editingKeynote.duration || ''}
                        onChange={e => setEditingKeynote({ ...editingKeynote, duration: e.target.value })}
                        placeholder="e.g. 45 Mins, Executive Masterclass"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:border-[#292D39] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Event / Conclave / Date</label>
                      <input
                        type="text"
                        value={editingKeynote.event_date || ''}
                        onChange={e => setEditingKeynote({ ...editingKeynote, event_date: e.target.value })}
                        placeholder="e.g. National SCM Conclave, Enterprise Summit"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:border-[#292D39] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">YouTube URL or Video ID *</label>
                      <input
                        type="text"
                        value={editingKeynote.youtube_url || editingKeynote.youtube_id || ''}
                        onChange={e => setEditingKeynote({
                          ...editingKeynote,
                          youtube_url: e.target.value,
                          youtube_id: e.target.value
                        })}
                        placeholder="e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ or dQw4w9WgXcQ"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:border-[#292D39] outline-none font-mono"
                      />
                      <span className="text-[11px] text-slate-500 mt-1 block">Paste full YouTube link or video ID.</span>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Keynote Synopsis / Description *</label>
                      <textarea
                        rows={3}
                        required
                        value={editingKeynote.description || ''}
                        onChange={e => setEditingKeynote({ ...editingKeynote, description: e.target.value })}
                        placeholder="Detailed executive summary of the address, key learning takeaways, or core themes..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:border-[#292D39] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">YouTube Channel / Source Link</label>
                      <input
                        type="text"
                        value={editingKeynote.channel_url || ''}
                        onChange={e => setEditingKeynote({ ...editingKeynote, channel_url: e.target.value })}
                        placeholder="https://www.youtube.com"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:border-[#292D39] outline-none font-mono text-xs"
                      />
                    </div>

                    <div className="flex items-center gap-6 pt-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Display Order</label>
                        <input
                          type="number"
                          value={editingKeynote.sort_order || 0}
                          onChange={e => setEditingKeynote({ ...editingKeynote, sort_order: parseInt(e.target.value) || 0 })}
                          className="w-24 px-3 py-1.5 rounded-lg border border-slate-200 text-sm bg-white"
                        />
                      </div>

                      <label className="flex items-center gap-2 cursor-pointer mt-4">
                        <input
                          type="checkbox"
                          checked={editingKeynote.is_active === 1 || editingKeynote.is_active === true}
                          onChange={e => setEditingKeynote({ ...editingKeynote, is_active: e.target.checked ? 1 : 0 })}
                          className="w-4 h-4 rounded text-black focus:ring-black"
                        />
                        <span className="text-xs font-bold text-slate-700">Publish on Homepage</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => setEditingKeynote(null)}
                      className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#000000] text-white text-xs font-bold hover:bg-[#292D39]"
                    >
                      {editingKeynote.id ? 'Save Changes' : 'Create Keynote'}
                    </button>
                  </div>
                </form>
              )}

              {/* Keynotes List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {keynotes.length === 0 ? (
                  <div className="col-span-full text-center py-12 text-slate-400 text-sm">
                    No keynotes added yet. Click "+ Add Keynote / Talk" to add the first video.
                  </div>
                ) : (
                  keynotes.map(k => (
                    <div
                      key={k.id}
                      className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#292D39] transition-all flex flex-col justify-between group shadow-2xs"
                    >
                      <div>
                        {/* Video Header Badge */}
                        <div className="flex items-center justify-between mb-3">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F0F1F2] text-[#292D39] border border-slate-200">
                            {k.category || 'Keynote'}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${k.is_active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500'}`}>
                            {k.is_active ? 'Active' : 'Draft'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-[#292D39] text-white flex items-center justify-center shrink-0">
                            <Video className="w-4 h-4" />
                          </div>
                          <div className="text-xs text-slate-500 font-semibold truncate">
                            {k.event_date || 'Conclave'} • {k.duration || 'Session'}
                          </div>
                        </div>

                        <h4 className="font-bold text-sm text-[#000000] mb-2 leading-snug">
                          {k.title}
                        </h4>

                        <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed">
                          {k.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div className="text-[11px] text-slate-400 font-mono truncate max-w-[120px]">
                          {k.youtube_id || 'ID'}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingKeynote(k)}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-[#000000] hover:bg-slate-50"
                            title="Edit Keynote"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteKeynote(k.id)}
                            className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                            title="Delete Keynote"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* BLOG & ARTICLES CRUD TAB */}
          {activeTab === 'blog' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#172554]">Articles & Thought Leadership</h3>
                  <p className="text-xs text-slate-500">Manage published articles, publications, and insights</p>
                </div>
                <button
                  onClick={() => setEditingBlogPost({
                    title: '',
                    category_id: 1,
                    slug: '',
                    excerpt: '',
                    content: '',
                    author: 'Prof. (Dr.) Krishnan Sampath',
                    published_at: new Date().toISOString().slice(0, 10),
                    is_published: 1
                  })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#000000] text-white text-xs font-bold shadow-xs hover:bg-[#292D39]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Article</span>
                </button>
              </div>

              {editingBlogPost && (
                <form onSubmit={handleSaveBlogPost} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#172554]">
                      {editingBlogPost.id ? 'Edit Article' : 'New Article'}
                    </h4>
                    <button type="button" onClick={() => setEditingBlogPost(null)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Article Title</label>
                      <input
                        type="text"
                        value={editingBlogPost.title || ''}
                        onChange={e => setEditingBlogPost({ ...editingBlogPost, title: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                      <select
                        value={editingBlogPost.category_id || 1}
                        onChange={e => setEditingBlogPost({ ...editingBlogPost, category_id: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      >
                        <option value={1}>Supply Chain & SCM</option>
                        <option value={2}>Family Business & Governance</option>
                        <option value={3}>Leadership & Strategy</option>
                        <option value={4}>Capital & Investment</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Author</label>
                      <input
                        type="text"
                        value={editingBlogPost.author || ''}
                        onChange={e => setEditingBlogPost({ ...editingBlogPost, author: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>

                    {/* Featured Cover Image */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-2">Featured Article Image</label>

                      <div className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        {/* Image Preview Box */}
                        <div className="w-28 h-20 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                          {editingBlogPost.cover_image ? (
                            <img
                              src={resolveMediaUrl(editingBlogPost.cover_image)}
                              alt="Cover Preview"
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                // If proxy or relative path fails, try direct fallback
                                const filename = editingBlogPost.cover_image.split('/').pop();
                                if (!e.currentTarget.src.endsWith(filename)) {
                                  e.currentTarget.src = `/uploads/${filename}`;
                                }
                              }}
                            />
                          ) : (
                            <div className="text-center text-slate-400 p-2">
                              <ImageIcon className="w-6 h-6 mx-auto mb-1 text-slate-300" />
                              <span className="text-[10px] block font-medium">No Image</span>
                            </div>
                          )}
                        </div>

                        {/* File Import and URL input */}
                        <div className="flex-1 space-y-2.5 w-full">
                          <div className="flex flex-wrap items-center gap-3">
                            <label className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#000000] hover:bg-[#292D39] text-white text-xs font-bold cursor-pointer shadow-xs transition-all hover:scale-105">
                              <Upload className="w-3.5 h-3.5" />
                              <span>Import Image File</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleArticleImageImport}
                                className="hidden"
                              />
                            </label>

                            {editingBlogPost.cover_image && (
                              <button
                                type="button"
                                onClick={() => setEditingBlogPost(prev => ({ ...prev, cover_image: '' }))}
                                className="text-xs text-red-500 hover:text-red-700 font-semibold"
                              >
                                Remove Image
                              </button>
                            )}
                          </div>

                          <input
                            type="text"
                            value={editingBlogPost.cover_image || ''}
                            onChange={e => setEditingBlogPost({ ...editingBlogPost, cover_image: e.target.value })}
                            placeholder="Image URL or imported file path (e.g. /uploads/... or https://...)"
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white focus:border-[#292D39] outline-none font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Short Excerpt (Summary)</label>
                      <textarea
                        rows={2}
                        value={editingBlogPost.excerpt || ''}
                        onChange={e => setEditingBlogPost({ ...editingBlogPost, excerpt: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-bold text-slate-700">Full Article Content</label>
                        <label className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F0F1F2] hover:bg-[#D8DCDF] text-[#292D39] text-xs font-bold cursor-pointer border border-[#D8DCDF] shadow-2xs transition-colors">
                          <Upload className="w-3.5 h-3.5 text-[#292D39]" />
                          <span>Insert Image in Body</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleInsertContentImage}
                            className="hidden"
                          />
                        </label>
                      </div>
                      <textarea
                        rows={8}
                        value={editingBlogPost.content || ''}
                        onChange={e => setEditingBlogPost({ ...editingBlogPost, content: e.target.value })}
                        required
                        placeholder="Write your article paragraphs here. You can also insert images into the article body using the button above or ![caption](image_url)"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-sans leading-relaxed"
                      />
                      <span className="text-[11px] text-slate-400 mt-1 block">
                        Tip: Click "Insert Image in Body" above to add photos anywhere inside your article.
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingBlogPost(null)}
                      className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#000000] text-white text-xs font-bold"
                    >
                      Save Article
                    </button>
                  </div>
                </form>
              )}

              <div className="divide-y divide-slate-100">
                {blogPosts.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400">No articles found. Click above to add one.</div>
                ) : (
                  blogPosts.map(p => (
                    <div key={p.id} className="py-4 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{p.title}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F0F1F2] text-[#292D39]">
                            {p.category_name || 'Insights'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{p.published_at} • {p.views || 0} views • by {p.author}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingBlogPost(p)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-[#000000]"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteBlogPost(p.id)}
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* 5. CONTACT INQUIRIES TAB */}
          {activeTab === 'messages' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#172554]">Contact Inquiries</h3>
                  <p className="text-xs text-slate-500">Messages submitted through the public contact form</p>
                </div>

                <a
                  href={adminApi.exportContactCsvUrl()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
                >
                  <Download className="w-4 h-4 text-[#292D39]" />
                  <span>Export as CSV</span>
                </a>
              </div>

              <div className="divide-y divide-slate-100">
                {messages.length === 0 ? (
                  <div className="py-12 text-center text-slate-400 text-sm">
                    No contact messages yet.
                  </div>
                ) : (
                  messages.map(m => (
                    <div key={m.id} className="py-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-sm text-[#172554]">{m.full_name}</span>
                          {!m.is_read ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F0F1F2] text-[#292D39]">
                              Unread
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-500">
                              Read
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {!m.is_read && (
                            <button
                              onClick={() => handleMarkMessageRead(m.id)}
                              className="text-xs font-semibold text-emerald-600 hover:underline"
                            >
                              Mark Read
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteMessage(m.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="text-xs text-slate-500 flex flex-wrap gap-4">
                        <span><strong>Email:</strong> {m.email}</span>
                        <span><strong>Phone:</strong> {m.phone || 'N/A'}</span>
                        <span><strong>Date:</strong> {m.created_at}</span>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 leading-relaxed">
                        <div className="font-bold text-slate-900 mb-1">Subject: {m.subject}</div>
                        <p>{m.message}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* 6. SETTINGS TAB */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#172554]">Website Settings</h3>
                <p className="text-xs text-slate-500">Manage branding, contact information, and navigation labels</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Site Title</label>
                  <input
                    type="text"
                    value={siteSettings.site_title || ''}
                    onChange={e => setSiteSettings({ ...siteSettings, site_title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Logo Text</label>
                  <input
                    type="text"
                    value={siteSettings.logo_text || ''}
                    onChange={e => setSiteSettings({ ...siteSettings, logo_text: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Official Contact Email</label>
                  <input
                    type="email"
                    value={siteSettings.contact_email || ''}
                    onChange={e => setSiteSettings({ ...siteSettings, contact_email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Official Contact Phone</label>
                  <input
                    type="text"
                    value={siteSettings.contact_phone || ''}
                    onChange={e => setSiteSettings({ ...siteSettings, contact_phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Office Address</label>
                  <input
                    type="text"
                    value={siteSettings.contact_address || ''}
                    onChange={e => setSiteSettings({ ...siteSettings, contact_address: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">CTA Button Text</label>
                  <input
                    type="text"
                    value={siteSettings.cta_button_text || ''}
                    onChange={e => setSiteSettings({ ...siteSettings, cta_button_text: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Footer Bio</label>
                  <textarea
                    rows={3}
                    value={siteSettings.footer_bio || ''}
                    onChange={e => setSiteSettings({ ...siteSettings, footer_bio: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#292D39] outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#000000] hover:bg-[#292D39] text-white font-bold text-sm shadow-sm transition-all"
                >
                  Save Website Settings
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}

