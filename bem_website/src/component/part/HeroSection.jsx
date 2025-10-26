import React from "react";
import logoBem from "../../assets/logo_bem.png"; // Path disesuaikan dari lokasi file ini
import SocialSection from "./SocialContainer"; // Asumsi berada di folder yang sama

const HeroSection = () => {
  return (
    <section className="hero-section">
      {/* Trek animasi background */}
      <div className="slider-track">
        <div className="slide slide-1"></div>
        <div className="slide slide-2"></div>
        <div className="slide slide-3"></div>
        <div className="slide slide-4"></div>
      </div>

      {/* Konten Hero */}
      <div className="hero-content">
        <img src={logoBem} alt="Logo BEM ASTRAtech" className="hero-logo" />
        <p className="hero-subtitle">BEM ASTRAtech 2025</p>
        <h1 className="hero-title">
          <span className="text-outline">"KABINET</span>{" "}
          <span className="highlight">DHARMATARA"</span>
        </h1>
        <SocialSection />
      </div>
    </section>
  );
};

export default HeroSection;
