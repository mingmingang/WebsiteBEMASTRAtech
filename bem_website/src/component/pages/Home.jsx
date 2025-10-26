import React from "react";
import "../../style/Home.css"; // Tetap impor CSS utama di sini

// Impor komponen-komponen yang sudah dipecah
import HeroSection from "../part/HeroSection";
import TentangSection from "../part/TentangSection";
import VideoSection from "../part/VideoSection";
import AboutSection from "../part/VisiMisi";
import ProgramSection from "../part/ProgramSection";
import WelcomeSpeechSection from "../part/WelcomeSpeechSection";
import TimelineSection from "../part/TimelineSection";
import SocialFeed from "../part/SocialFeed";
import AnimatedSection from "../part/AnimatedSection";

function Home() {
  return (
    <>
    <AnimatedSection>
      <HeroSection />
      </AnimatedSection>
      <AnimatedSection delay={0.4}>
      <WelcomeSpeechSection/>
      </AnimatedSection>
       <AnimatedSection delay={0.4}>
      <TentangSection />
      </AnimatedSection>
       <AnimatedSection delay={0.4}>
      <VideoSection />
      </AnimatedSection>
      <AnimatedSection delay={0.4}>
      <AboutSection/>
      </AnimatedSection>
      <AnimatedSection delay={0.4}>
      <ProgramSection/>
      </AnimatedSection>
       <AnimatedSection delay={0.4}>
      <TimelineSection/>
      </AnimatedSection>
      <AnimatedSection delay={0.4}>
      <SocialFeed/>
      </AnimatedSection>
    </>
  );
}

export default Home;