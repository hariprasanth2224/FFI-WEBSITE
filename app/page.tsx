'use client'

import Header from '@/components/Header'
import { Footer } from '@/components/Footer'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import WhyFfiSection from '@/components/sections/WhyFfiSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import ProgramsSection from '@/components/sections/ProgramsSection'
import PricingSection from '@/components/sections/PricingSection'
import StartupKitSection from '@/components/sections/StartupKitSection'
import ForSchoolsSection from '@/components/sections/ForSchoolsSection'
import MentorsSection from '@/components/sections/MentorsSection'
import VerifySection from '@/components/sections/VerifySection'
import BlogSection from '@/components/sections/BlogSection'
import ContactSection from '@/components/sections/ContactSection'
import RegisterSection from '@/components/sections/RegisterSection'

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-ffi-bg">
        <HeroSection />
        <AboutSection />
        <WhyFfiSection />
        <HowItWorksSection />
        <ProgramsSection />
        <PricingSection />
        <StartupKitSection />
        <ForSchoolsSection />
        <MentorsSection />
        <VerifySection />
        <BlogSection />
        <ContactSection />
        <RegisterSection />
      </main>
      <Footer />
    </>
  )
}
