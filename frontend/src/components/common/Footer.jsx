import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, Phone, Globe, ArrowUpRight, ShieldCheck, MapPin, Youtube } from 'lucide-react';

export default function Footer({ settings, profile, socialLinks }) {
  const currentYear = new Date().getFullYear();
  const linkedinUrl = socialLinks?.find(s => s.platform === 'LinkedIn')?.url || 'https://www.linkedin.com/in/krishsam?utm_source=share_via&utm_content=profile&utm_medium=member_android';
  const youtubeUrl = socialLinks?.find(s => s.platform === 'YouTube')?.url || 'https://youtube.com/@ithebusinessdoctor?si=ab4pmugp3ELi6Boy';
  const primaryEmail = 'skrishphd@gmail.com';
  const secondaryEmail = 'eandtcpl@gmail.com';
  const footerAddress = profile?.address || settings?.contact_address || 'AVS Business Consultants, Chennai, India';

  return (
    <footer className="bg-[#292D39] text-[#D8DCDF] pt-16 pb-12 border-t border-[#55585C]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Col 1: Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#000000] flex items-center justify-center text-white font-bold text-lg shadow-sm">
                KS
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight block">
                  {settings?.logo_text || 'Dr. Krishnan Sampath'}
                </span>
                <span className="text-xs font-semibold text-[#D8DCDF] uppercase tracking-wider block">
                  {settings?.logo_tagline || 'The Business Doctor'}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#D8DCDF]/80 leading-relaxed">
              {settings?.footer_bio || 'Indian Air Force veteran, IIM Calcutta alumnus, and IIMM Fellow with 40+ years of multi-domain experience guiding SMEs and family enterprises to strategic excellence.'}
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#000000] text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#000000] text-white flex items-center justify-center transition-colors"
                aria-label="YouTube Channel"
                title="YouTube Channel (@ithebusinessdoctor)"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${primaryEmail}`}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#000000] text-white flex items-center justify-center transition-colors"
                aria-label="Primary Email"
                title={`Email: ${primaryEmail}`}
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://drkrishnansampath.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#000000] text-white flex items-center justify-center transition-colors"
                aria-label="Website"
                title="Official Website"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 tracking-tight">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#D8DCDF]/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/coaching" className="text-[#D8DCDF]/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <span>Executive Coaching</span>
                </Link>
              </li>
              <li>
                <Link to="/consulting" className="text-[#D8DCDF]/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <span>Business Consulting</span>
                </Link>
              </li>
              <li>
                <Link to="/mentoring" className="text-[#D8DCDF]/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <span>Corporate Mentoring</span>
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-[#D8DCDF]/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <span>Articles &amp; Publications</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#D8DCDF]/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <span>Contact Office</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Practice Pillars */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 tracking-tight">Advisory Scope</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="text-[#D8DCDF]/80 flex items-center gap-1.5">
                <span>Next-Gen Succession Mentoring</span>
              </li>
              <li className="text-[#D8DCDF]/80 flex items-center gap-1.5">
                <span>Supply Chain &amp; SCM Optimization</span>
              </li>
              <li className="text-[#D8DCDF]/80 flex items-center gap-1.5">
                <span>Business Transformation &amp; Turnaround</span>
              </li>
              <li className="text-[#D8DCDF]/80 flex items-center gap-1.5">
                <span>Executive Leadership &amp; Board Advisory</span>
              </li>
              <li className="text-[#D8DCDF]/80 flex items-center gap-1.5">
                <span>SME Governance &amp; Scale Systems</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Office */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-base mb-4 tracking-tight">Consultancy Base</h4>

            <div className="flex items-start gap-3 text-sm text-[#D8DCDF]/80">
              <MapPin className="w-5 h-5 text-[#D8DCDF] shrink-0 mt-0.5" />
              <span>{footerAddress}</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3 text-sm text-[#D8DCDF]/80">
                <Mail className="w-4 h-4 text-[#D8DCDF] shrink-0" />
                <a href={`mailto:${primaryEmail}`} className="hover:text-white transition-colors">
                  {primaryEmail}
                </a>
              </div>

              <div className="flex items-center gap-3 text-sm text-[#D8DCDF]/80">
                <Mail className="w-4 h-4 text-[#D8DCDF] shrink-0" />
                <a href={`mailto:${secondaryEmail}`} className="hover:text-white transition-colors">
                  {secondaryEmail}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#D8DCDF]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D8DCDF]" />
                <span>IAF Veteran &amp; Ph.D | IIM-C &amp; IIMM Fellow</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8DCDF]/60">
          <p>
            {settings?.footer_copyright || `© ${currentYear} Prof. (Dr.) Krishnan Sampath. All rights reserved.`}
          </p>

          <div className="flex items-center space-x-6">
            <Link to="/contact" className="hover:text-white transition-colors">Privacy &amp; Terms</Link>
            <Link to="/admin/login" className="hover:text-white transition-colors flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
