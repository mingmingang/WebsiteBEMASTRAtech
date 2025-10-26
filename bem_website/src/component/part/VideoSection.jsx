import React from "react";

const VideoSection = () => {
  return (
    <section className="video-section">
      <div className="video-container">
        <h2 className="section-title">
          Video Profile <span>BEM ASTRAtech</span>
        </h2>
        <p className="section-description">
          Dengan semangat Empowering Inclusivity, ASTRAtech hadir untuk
          menciptakan ruang yang lebih inklusif, memberdayakan setiap suara, dan
          merangkul keberagaman dalam segala aspek kehidupan.
        </p>

        <div className="video-wrapper">
          <iframe
            width="100%"
            height="480"
            src="https://www.youtube.com/embed/EaeKid9mWFY?si=wUgcvpSuRSW4t4UL"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>

        <a
          href="https://www.youtube.com/@bempoliteknikastra" // GANTI DENGAN LINK CHANNEL YOUTUBE ANDA
          target="_blank"
          rel="noopener noreferrer"
          className="see-more-button"
        >
          {/* === ICON YOUTUBE DITAMBAHKAN DI SINI === */}
          <i className="fab fa-youtube"></i>
          
          {/* Teks Tombol */}
          <span >Kunjungi Channel YouTube</span>
        </a>

      </div>
    </section>
  );
};

export default VideoSection;