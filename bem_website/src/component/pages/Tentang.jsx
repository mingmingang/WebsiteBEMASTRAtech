import React from 'react';
import '../../style/Tentang.css';
import logo from "../../assets/logo_bem.png";
import visiIcon from "../../assets/visiIcon.png"; 
import misi1 from "../../assets/misi1.png";
import misi2 from "../../assets/misi2.png";
import misi3 from "../../assets/misi3.png";
import misi4 from "../../assets/misi4.png";
import misi5 from "../../assets/misi-5.png";
import AnimatedSection from '../part/AnimatedSection';

function Tentang() {
  return (
    <AnimatedSection>
    <section className="tentang-section1">
      <div className="tentang-container">
        <h2 className="tentang-title">TENTANG BEM</h2>

        <div className="tentang-image">
          <img src={logo} alt="Logo BEM ASTRAtech" />
        </div>

        <p className="tentang-desc">
          Merupakan organisasi mahasiswa di tingkat pusat atau universitas yang didirikan pada tanggal 6 November 1999. 
          BEM ASTRAtech memiliki kewajiban menjalankan fungsi EKSEKUTIF di tingkat pusat dengan Divisi-Divisi di dalamnya,
          yang bertujuan untuk melayani dan menjembatani mahasiswa dengan pihak universitas dan instansi terkait yang 
          dilaksanakan dalam program kerja tahunan serta program tugas harian.
        </p>

        <div className="visi-section">
          <h3>VISI</h3>
          <img src={visiIcon} alt="Visi Icon" className="visi-icon" />
          <p>
           "Menjadikan BEM ASTRAtech sebagai wadah aspirasi dan pengembangan potensi mahasiswa untuk bertransformasi secara bersama dengan berinovasi demi mewujudkan citra prestasi yang unggul dengan cara berkolaborasi baik internal maupun eksternal.”
          </p>
        </div>

        <div className="misi-section">
          <h3>MISI</h3>
          <div className="misi-list">
            <div className="misi-item">
              <img src={misi1} alt="Misi 1" />
              <p>"Mengadakan program inovatif yang mendorong kreativitas dan kepemimpinan mahasiswa untuk meningkatkan kualitas hard skills dan soft skills melalui kepanitiaan dan perlombaan."</p>
            </div>
            <div className="misi-item">
              <img src={misi2} alt="Misi 2" />
              <p>"Meningkatkan kemitraan antara universitas dan politeknik dengan memperkuat upaya kolaborasi melalui program studi banding yang konstruktif."</p>
            </div>
            <div className="misi-item">
              <img src={misi3} alt="Misi 3" />
              <p>"Menyediakan wadah pengembangan yang relevan untuk Mahasiswa ASTRAtech dengan menyelaraskan tantangan dan kebutuhan Mahasiswa."</p>
            </div>
            <div className="misi-item">
              <img src={misi4} alt="Misi 4" />
              <p>"Mendorong kegiatan pembentukan jiwa tangguh dalam bentuk upaya menciptakan program olahraga yang melibatkan seluruh Civitas Astratech."</p>
            </div>
            <div className="misi-item">
              <img src={misi5} alt="Misi 4" />
              <p>"Menciptakan rasa kesadaran dan kepedulian Mahasiswa ASTRAtech dengan menyelenggarakan kegiatan pengabdian masyarakat yang bermanfaat terhadap masyarakat dan Mahasiswa ASTRAtech."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
}

export default Tentang;
