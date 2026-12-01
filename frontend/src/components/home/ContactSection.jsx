import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  MessageSquare
} from 'lucide-react';
import { portfolioApi } from '../../services/api';

export default function ContactSection({ settings, profile }) {
  const displayAddress = profile?.address || settings?.contact_address || 'AVS Business Consultants, Chennai, India';
  const rawEmail = profile?.email || settings?.contact_email;
  const isDummyEmail = !rawEmail || rawEmail.includes('contact@drkrishnansampath.in');
  const displayEmail = isDummyEmail ? '' : rawEmail;

  const rawPhone = profile?.phone || settings?.contact_phone;
  const isDummyPhone = !rawPhone || rawPhone.includes('98400 12345');
  const displayPhone = isDummyPhone ? '' : rawPhone;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Strategic Advisory Inquiry',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await portfolioApi.submitContact(formData);
      if (res.success) {
        setSuccessMsg(res.message || 'Thank you! Your inquiry has been received. We will respond promptly.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: 'Strategic Advisory Inquiry',
          message: ''
        });
      } else {
        setErrorMsg(res.message || 'Unable to submit your message. Please try again.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Network error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white border-t border-[#D8DCDF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#292D39] block mb-2">
            SUBSCRIBE &amp; ENGAGE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight">
            Let's Connect and Create Something Meaningful
          </h2>
          <p className="mt-4 text-base text-[#55585C]">
            Reach out directly for confidential consultations, corporate turnarounds, keynote lectures, or board advisory.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Dark Navy Info Box (#292D39) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8 bg-[#292D39] text-white p-8 sm:p-10 rounded-3xl border border-[#292D39] shadow-xl"
          >
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Consultancy Office
              </h3>
              <p className="text-sm text-[#D8DCDF] mt-2 leading-relaxed">
                Prof. (Dr.) Krishnan Sampath practices through AVS Business Consultants, with strategic bases across major commercial hubs.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#D8DCDF] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#D8DCDF]/70">Headquarters</div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    {displayAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#D8DCDF] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#D8DCDF]/70">Direct Inquiries</div>
                  <a href="mailto:skrishphd@gmail.com" className="text-sm font-semibold text-white hover:text-[#D8DCDF] mt-0.5 block transition-colors">
                    skrishphd@gmail.com
                  </a>
                  <a href="mailto:eandtcpl@gmail.com" className="text-xs font-medium text-[#D8DCDF]/80 hover:text-white mt-1 block transition-colors">
                    eandtcpl@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#D8DCDF] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#D8DCDF]/70">Advisory Desk</div>
                  {displayPhone ? (
                    <a href={`tel:${displayPhone.replace(/\s+/g, '')}`} className="text-sm font-semibold text-white hover:text-[#D8DCDF] mt-0.5 block transition-colors">
                      {displayPhone}
                    </a>
                  ) : (
                    <span className="text-sm font-semibold text-white mt-0.5 block">
                      Available upon engagement request
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#D8DCDF] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#D8DCDF]/70">Consultation Hours</div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    Monday – Friday, 09:30 AM – 06:30 PM IST
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-[#D8DCDF] shrink-0" />
              <p className="text-xs text-[#D8DCDF]">
                All client dialogues and corporate data are strictly handled under professional confidentiality.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Clean Form (#FFFFFF + #D8DCDF + Black Button) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-[#F0F1F2]/60 p-8 sm:p-10 rounded-3xl border border-[#D8DCDF] shadow-sm"
          >
            {successMsg && (
              <div className="mb-6 p-4 rounded-2xl bg-white border border-[#292D39] text-[#292D39] flex items-start gap-3 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-[#292D39] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold">Submission Confirmed</h4>
                  <p className="text-xs mt-1 text-[#55585C]">{successMsg}</p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold">Error</h4>
                  <p className="text-xs mt-1 text-red-700">{errorMsg}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#292D39] mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Rajesh Varma"
                    className="w-full px-4 py-3 rounded-xl border border-[#D8DCDF] bg-white focus:border-[#292D39] focus:ring-2 focus:ring-[#292D39]/20 outline-none text-sm text-[#000000] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#292D39] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="e.g. r.varma@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#D8DCDF] bg-white focus:border-[#292D39] focus:ring-2 focus:ring-[#292D39]/20 outline-none text-sm text-[#000000] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#292D39] mb-2">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98XXXXXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-[#D8DCDF] bg-white focus:border-[#292D39] focus:ring-2 focus:ring-[#292D39]/20 outline-none text-sm text-[#000000] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#292D39] mb-2">
                    Subject / Area of Interest
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#D8DCDF] bg-white focus:border-[#292D39] focus:ring-2 focus:ring-[#292D39]/20 outline-none text-sm text-[#000000] transition-all"
                  >
                    <option value="Executive / Founder Coaching">Executive / Founder Coaching</option>
                    <option value="SME Business Turnaround & Transformation">SME Business Turnaround &amp; Transformation</option>
                    <option value="Family Business Succession Mentoring">Family Business Succession Mentoring</option>
                    <option value="Supply Chain / SCM Optimization">Supply Chain / SCM Optimization</option>
                    <option value="Construction PMC & CaaS Advisory">Construction PMC &amp; CaaS Advisory</option>
                    <option value="Private Equity & Capital Advisory">Private Equity &amp; Capital Advisory</option>
                    <option value="Visiting Faculty & Keynote Speaking">Visiting Faculty &amp; Keynote Speaking</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#292D39] mb-2">
                  Your Message or Requirement *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Please describe your current organizational situation, key challenge, or the scope of advisory required..."
                  className="w-full px-4 py-3 rounded-xl border border-[#D8DCDF] bg-white focus:border-[#292D39] focus:ring-2 focus:ring-[#292D39]/20 outline-none text-sm text-[#000000] transition-all resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 rounded-full text-base font-semibold text-white bg-[#000000] hover:bg-[#292D39] shadow-md transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
