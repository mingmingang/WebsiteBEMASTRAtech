import React from 'react';
import '../../style/SloganSection.css'; // File CSS yang akan kita buat
import dharmataraLogo from '../../assets/logo.png';
import arrowTop from '../../assets/arrow-top.png';
import arrowBottom from '../../assets/arrow-bottom.png';
import AnimatedSection from './AnimatedSection';

const SloganSection = () => {
  return (
    <AnimatedSection delay={0.4}>
    <section className="slogan-section">
      <div className="container slogan-container">

        {/* --- Kolom Kiri: "Vision & Mision" --- */}
        <div className="slogan-left">
          <div className="vision-block">
            <h2>Vision</h2>
          </div>
          <div className="mision-block">
            <h2>Mision</h2>
          </div>
        </div>

        {/* --- Kolom Tengah: Logo Utama --- */}
        <div className="slogan-center">
          <img src={dharmataraLogo} alt="Dharmatara Logo" className="main-logo" />
        </div>

        {/* --- Kolom Kanan: Slogan --- */}
        <div className="slogan-right">
          <img src={arrowTop} alt="arrow" className="slogan-arrow top" />
          <div className="slogan-text-block">
            <h3>"Bakti Unggul, Kerja Nyata"</h3>
            <p>Our slogan for DHARMATARA</p>
          </div>
          <img src={arrowBottom} alt="arrow" className="slogan-arrow bottom" />
        </div>

      </div>
    </section>
    </AnimatedSection>
  );
};

export default SloganSection;