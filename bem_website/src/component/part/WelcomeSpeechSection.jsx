import React, { useState } from 'react';
import '../../style/WelcomeSpeech.css'; // File CSS yang akan kita buat
import presidentPhoto from '../../assets/press-card.png';
import vicePresidentPhoto from '../../assets/wapres-card.png';

// Impor ikon dari react-icons
import { FaAsterisk, FaPlus } from 'react-icons/fa';

// Data untuk Presiden dan Wapres
const teamData = {
  president: {
    name: 'Revaldi Aldo',
    title: 'Presiden BEM ASTRAtech',
    photo: presidentPhoto,
    speech: `Sebuah rumah yang nyaman untuk belajar, berkarya, dan menebar kreativitas tanpa batas. Di sini, tawa menyapa proses, pelukan hangat menyambut kegagalan, dan senyum merekah atas tiap pembelajaran. Bagi kami, BEM bukanlah tujuan akhir, melainkan tempat pulang bagi yang sedang berjuang, bertanya arah, dan berproses menjadi versi terbaik dirinya sendiri. `
  },
  vicePresident: {
    name: 'Sahar Romansa', // Ganti dengan nama Wapres
    title: 'Wakil Presiden BEM ASTRAtech',
    photo: vicePresidentPhoto,
    speech: `Kami berkomitmen untuk mendukung setiap langkah Presiden dalam mewujudkan visi bersama. Setiap suara adalah penting, dan bersama-sama, kita akan membangun sebuah organisasi yang tidak hanya berprestasi, tetapi juga menjadi rumah yang hangat bagi semua anggotanya. Mari kita berkarya dengan hati dan menebar manfaat seluas-luasnya untuk kemajuan bersama.`
  }
};

const WelcomeSpeech = () => {
  const [activeRole, setActiveRole] = useState('president');
  const currentMember = teamData[activeRole];

  return (
    <section className="welcome-section">
      {/* Latar Belakang Gradien Halus */}
      <div className="gradient-bg left"></div>
      <div className="gradient-bg right"></div>


      <div className="content-wrapper">
        {/* Kolom Kiri: ID Card */}
        <div className="id-card-container">
          <div className="id-card">
            <div className="id-header">
              <h2 className="name">{currentMember.name.split(' ')[0]} {currentMember.name.split(' ')[1]}</h2>
              <h2 className="name orange">{currentMember.name.split(' ').slice(2).join(' ')}</h2>
              <p className="title">{currentMember.title}</p>
            </div>
            <div className="photo-area">
              <img src={currentMember.photo} alt={currentMember.name} className="profile-photo" />
            </div>
            <div className="toggle-container">
              <button
                onClick={() => setActiveRole('president')}
                className={activeRole === 'president' ? 'active' : ''}
              >
                President
              </button>
              <button
                onClick={() => setActiveRole('vicePresident')}
                className={activeRole === 'vicePresident' ? 'active' : ''}
              >
                Vice President
              </button>
            </div>
            <div className="id-footer">
              <FaPlus className="footer-icon" />
              <span>{activeRole === 'president' ? 'President' : 'Vice President'}</span>
              <FaPlus className="footer-icon" />
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Teks Pidato */}
        <div className="speech-container">
          <div className="speech-title">
            <FaAsterisk  className="title-icon" />
            <h1>Welcome Speech</h1>
            <FaAsterisk  className="title-icon" />
          </div>
          <p className="speech-subtitle">President and Vice President</p>
          <div className="speech-text-wrapper">
            <p className="speech-text">
              {currentMember.speech}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSpeech;