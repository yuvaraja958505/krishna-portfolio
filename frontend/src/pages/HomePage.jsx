import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FloatingStats from '../components/home/FloatingStats';
import ExpertiseSection from '../components/home/ExpertiseSection';
import AboutJourneySection from '../components/home/AboutJourneySection';
import KeynotesMediaSection from '../components/home/KeynotesMediaSection';
import ContactSection from '../components/home/ContactSection';

export default function HomePage({ data }) {
  const { 
    profile, 
    settings, 
    coaching, 
    consulting, 
    mentoring, 
    keynotes,
    qualifications, 
    experience 
  } = data || {};

  return (
    <div>
      {/* Hero Section */}
      <HeroSection profile={profile} settings={settings} />

      {/* Floating Achievement Statistics */}
      <FloatingStats profile={profile} />

      {/* Exploring My Expertise (3 Cards) */}
      <ExpertiseSection
        coaching={coaching}
        consulting={consulting}
        mentoring={mentoring}
      />

      {/* About & Professional Journey */}
      <AboutJourneySection
        profile={profile}
        qualifications={qualifications}
        experience={experience}
      />

      {/* Keynotes & Media Video Section */}
      <KeynotesMediaSection keynotes={keynotes} />

      {/* Contact Section */}
      <ContactSection settings={settings} profile={profile} />
    </div>
  );
}

