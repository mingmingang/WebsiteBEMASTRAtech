import React from 'react';
import '../../style/VisiMisi.css'; 
import teamPhoto1 from '../../assets/all_teams.jpg';
import teamPhoto2 from '../../assets/all-teams-2.jpg'; 
import teamPhoto3 from '../../assets/all-teams-3.jpg';

const AboutSection = () => {
  const missionItems = [
    '"Mengadakan program inovatif yang mendorong kreativitas dan kepemimpinan mahasiswa untuk meningkatkan kualitas hard skills dan soft skills melalui kepanitiaan dan perlombaan."',
    '"Meningkatkan kemitraan antara universitas dan politeknik dengan memperkuat upaya kolaborasi melalui program studi banding yang konstruktif."',
    '"Menyediakan wadah pengembangan yang relevan untuk Mahasiswa ASTRAtech dengan menyelaraskan tantangan dan kebutuhan Mahasiswa."',
    '"Mendorong kegiatan pembentukan jiwa tangguh dalam bentuk upaya menciptakan program olahraga yang melibatkan seluruh Civitas Astratech."',
    '"Menciptakan rasa kesadaran dan kepedulian Mahasiswa ASTRAtech dengan menyelenggarakan kegiatan pengabdian masyarakat yang bermanfaat terhadap masyarakat dan Mahasiswa ASTRAtech."'
  ];

  return (
    <section id="about" className="about-section">

      <div className="container1">
        <div className="content-left">
          <p className="pre-title">SIAPAKAH KAMI?</p>
          <h2 className="section-title1">Our Vision</h2>
          <p className="vision-text">
            "Menjadikan BEM ASTRAtech sebagai wadah aspirasi dan pengembangan potensi mahasiswa untuk bertransformasi secara bersama dengan berinovasi demi mewujudkan citra prestasi yang unggul dengan cara berkolaborasi baik internal maupun eksternal.”
          </p>
          <h2 className="section-title1">Our Mission</h2>
          <ul className="mission-list">
            {missionItems.map((item, index) => (
              <li key={index} className="mission-item">
                <div className="mission-icon">{'>'}</div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        
       
        <div className="content-right">
          {/* Ubah struktur ini */}
          <div className="image-container">
            {/* Bungkus gambar dalam div slider */}
            <div className="gallery-slider">
              <img src={teamPhoto1} alt="BEM Team 1" className="team-photo"/>
              <img src={teamPhoto2} alt="BEM Team 2" className="team-photo"/>
              <img src={teamPhoto3} alt="BEM Team 3" className="team-photo"/>
            </div>
          </div>
        </div>

      </div>
      
   
    </section>
  );
};

export default AboutSection;