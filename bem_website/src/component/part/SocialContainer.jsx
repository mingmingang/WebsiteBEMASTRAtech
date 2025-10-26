// src/components/SocialSection.js
import React from 'react';
import '../../style/SocialSection.css'; // Kita akan buat file CSS ini

const SocialSection = () => {
  return (
    <div className="social-container">
      {/* 1. Tombol Hashtag */}
      <div className="hashtag-button">
        #BaktiUnggulKerjaNyata
      </div>

      {/* 2. Bar Media Sosial */}
      <div className="social-bar">
        {/* Bagian Kiri (Label) */}
        <div className="social-label">
          Social Media <span className="arrow">&rarr;</span>
        </div>

        {/* Bagian Kanan (Ikon dan Teks) */}
        <div className="social-links">
          
          <div className="link-group">
            <a href="https://www.instagram.com/bem.astratech/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.tiktok.com/@bem.astratech" target="_blank" rel="noopener noreferrer" className="social-icon">
              <i className="fab fa-tiktok"></i>
            </a>
            <span className="text-account">@bem.astratech</span>
          </div>

          <div className="link-group">
            <a href="https://www.linkedin.com/company/bempoliteknikastra" target="_blank" rel="noopener noreferrer" className="social-icon"> {/* Ganti # dengan link LinkedIn Anda */}
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://www.youtube.com/@bem.astratech" target="_blank" rel="noopener noreferrer" className="social-icon"> {/* Ganti # dengan link YouTube Anda */}
              <i className="fab fa-youtube"></i>
            </a>
            <span className="text-account">BEM Politeknik Astra</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SocialSection;