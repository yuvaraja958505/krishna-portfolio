import React from 'react';
import ContactSection from '../components/home/ContactSection';

export default function ContactPage({ settings, profile }) {
  return (
    <div className="bg-white min-h-screen pt-8">
      <ContactSection settings={settings} profile={profile} />
    </div>
  );
}

