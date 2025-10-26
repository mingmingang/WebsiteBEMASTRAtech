import React from "react";
import "../../style/ProgramSection.css"; // File CSS yang akan kita buat

// Impor semua gambar yang Anda butuhkan
import imgHighAchievers from "../../assets/gathering-sekre.png";
import imgFinancial from "../../assets/ignite.png";
import imgAcademic from "../../assets/magang-bem.png";
import imgCommunity from "../../assets/donor-darah.png";
import imgResearch from "../../assets/fun-mentoring.png";
import imgHarmony from "../../assets/harmony-in-thirty.png";
import novastech from "../../assets/novastech.png";
import astravate from "../../assets/astravate.png";
import spartco from "../../assets/spartco.png";

// Data untuk setiap kartu program
// CONTOH DATA ACARA (DIRAPIKAN DENGAN IKON BARU)
const programsData = [
  {
    title: "Gathering Sekretaris & Bendahara",
    icon: "fas fa-handshake",
    image: imgHighAchievers,
    description:
      "Program kerja untuk sosialisasi terhadap Sekretaris & Bendahara seluruh ORMAWA Politeknik Astra.",
    link: "https://www.instagram.com/p/DPn6LziEtdC/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", // <-- GANTI DENGAN LINK DETAIL/DOKUMENTASI
  },
  {
    title: "Harmony In Thirty",
    icon: "fas fa-hand-holding-heart",
    image: imgHarmony,
    description:
      "Kegiatan donasi dengan mengunjungi total 30 titik yang tersebar di beberapa wilayah.",
    link: "https://drive.google.com/drive/folders/1ab80-cGENAPVuZE07wyk0aV4wePdB5r4", // <-- GANTI DENGAN LINK ANDA
  },
  {
    title: "Webinar IGNITE 2025",
    icon: "fas fa-chalkboard-user",
    image: imgFinancial,
    description:
      "Kegiatan webinar untuk meningkatkan kemampuan bisnis bagi para mahasiswa di era industri digital.",
    link: "https://www.instagram.com/p/DPRCnetkkSx/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    title: "Magang BEM",
    icon: "fas fa-briefcase",
    image: imgAcademic,
    description:
      "Kegiatan magang untuk Mahasiswa Baru agar dapat merasakan lingkungan kerja di BEM Kabinet Dharmatara.",
    link: "https://www.instagram.com/p/DPG9XgCkr1T/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    title: "Donor Darah",
    icon: "fas fa-hand-holding-droplet",
    image: imgCommunity,
    description:
      "Kegiatan sosialisasi kepedulian terhadap sesama untuk mengumpulkan kantung darah bagi yang membutuhkan.",
    link: "https://astrapolytechnic-my.sharepoint.com/personal/kemahasiswaan_polytechnic_astra_ac_id/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fkemahasiswaan%5Fpolytechnic%5Fastra%5Fac%5Fid%2FDocuments%2FDep%2E%20Kemahasiswaan%20dan%20Alumni%2FOrmawa%2FDKA%27s%20Files%2FBEM%2F2025%2FDonor%20Darah%202025&ga=1",
  },
  {
    title: "Fun Mentoring",
    icon: "fas fa-people-group",
    image: imgResearch,
    description:
      "Kegiatan bonding antar pengurus Kabinet Dharmatara untuk menciptakan lingkungan yang harmonis.",
    link: "https://www.instagram.com/p/DNcD95Ryt-C/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    title: "Novastech 2025",
    icon: "fas fa-lightbulb", // ICON DIPERBAIKI: Ikon untuk inovasi & ide
    image: novastech,
    description:
      "Ajang inovasi teknologi yang mewadahi kreativitas mahasiswa dalam menciptakan solusi masa depan.",
    link: "https://drive.google.com/drive/folders/1nwJvZd80W4OQiWcTYgiV-1iUP84XG7Pv",
  },
  {
    title: "ASTRAVATE 2025",
    icon: "fas fa-desktop", // ICON DIPERBAIKI: Ikon untuk showcase & pameran teknologi
    image: astravate,
    description:
      "AstraTech Innovation and Technology Showcase, pameran karya dan inovasi teknologi dari mahasiswa.",
    link: "https://www.instagram.com/astravate.astratech/",
  },
  {
    title: "SPARTCO 2025",
    icon: "fas fa-trophy", // ICON DIPERBAIKI: Ikon untuk kompetisi & olahraga/seni
    image: spartco,
    description:
      "Sport Art Competition, ajang kompetisi olahraga dan seni untuk meningkatkan sportivitas dan kreativitas.",
    link: "https://www.instagram.com/spartco.astratech/",
  },
];

// Komponen Kartu Program
const ProgramCard = ({ program }) => {
  // Kartu Spesial (yang biru)
  if (program.type === "special") {
    return (
      <div className="program-card special-card">
        <h3>{program.title}</h3>
        <p>{program.description}</p>
        <a href={program.link} className="learn-more-btn">
          Learn More
        </a>
      </div>
    );
  }

  // Kartu Standar (dengan gambar background)
  return (
    <div
      className="program-card"
      style={{ backgroundImage: `url(${program.image})` }}
    >
      <div className="card-overlay1">
        {/* Konten Default (Terlihat Awal) */}
        <div className="card-content-default">
          <div className="icon-container">
            <i className={program.icon}></i>
          </div>
          <h3>{program.title}</h3>
        </div>
        {/* Konten Hover (Terlihat saat mouse di atas) */}
        <div className="card-content-hover">
          <p>{program.description}</p>

          {/* --- TOMBOL BARU DITAMBAHKAN DI SINI --- */}
          <a
            href={program.link}
            target="_blank"
            rel="noopener noreferrer"
            className="details-btn"
          >
            Lihat Selengkapnya
          </a>
          {/* ------------------------------------ */}
        </div>
      </div>
    </div>
  );
};

// Komponen Utama Section
const ProgramSection = () => {
  return (
    <section className="program-section">
      <h2 className="section-title">Program Kami</h2>
      <p className="section-description">
        Program Kerja yang dilakukan Kabinet Dharmatara selama 1 Periode kedepan
        untuk memberikan kepedulian, manfaat, dan kesejahteraan bagi sesama.
      </p>

      <div className="program-grid">
        {programsData.map((program, index) => (
          <ProgramCard key={index} program={program} />
        ))}
      </div>
    </section>
  );
};

export default ProgramSection;
