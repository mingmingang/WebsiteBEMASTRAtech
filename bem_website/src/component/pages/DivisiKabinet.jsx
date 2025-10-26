import React from 'react';
import '../../style/DivisiKabinet.css';
import logoKabinet from "../../assets/logo.png"; // logo di kiri
import OurTeamSection from '../part/OurTeamSection';
import SloganSection from '../part/SloganSection';
import AnimatedSection from '../part/AnimatedSection';

function DivisiKabinet() {
  return (
    <>
    <AnimatedSection>
      <section className="divisi-hero">
        <div className="divisi-container">
          <div className="divisi-header">
            <div className="divisi-logo">
              <img src={logoKabinet} alt="Logo Kabinet Dharmatara" />
              <h1>KABINET</h1>
              <h1 style={{ marginBottom: '100px' }}>
                DHARMATARA
              </h1>
            </div>

            <div className="divisi-text">
              <p className="welcome">Selamat Datang</p>
              <h2>BEM ASTRAtech 2025</h2>
              <h1>Kabinet Dharmatara</h1>
              <p>
                Badan Eksekutif Mahasiswa Politeknik Astra merupakan lembaga eksekutif kampus
                yang menjadi wadah bagi mahasiswa Politeknik Astra dengan bersinergi dalam
                menyalurkan kebermanfaatan yang nyata.
              </p>
            </div>
          </div>


          <div className="divisi-section">
            <SloganSection/>
          </div>

          {/* BAGIAN GRID DIVISI */}
          <div className="divisi-section">
           <OurTeamSection/>
          </div>
        </div>
      </section>
      </AnimatedSection>
    </>
  );
}

export default DivisiKabinet;
