import React from 'react';
import '../../style/OurTeamSection.css'; // Ganti nama file CSS agar tidak konflik
// --- 1. Impor Swiper dan modul yang diperlukan ---
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
// --- Impor semua foto anggota Anda ---
// (Pastikan path dan nama file sudah benar)
import ketua from '../../assets/team/bph/press-card.png';
import wakil from '../../assets/team/bph/wapres-card.png';
import sekre from '../../assets/team/bph/sekre-kabinet-card.png';
import stafsekre from '../../assets/team/bph/staf-sekre-card.png';
import benda1 from '../../assets/team/bph/bendahara1-card.png';
import benda2 from '../../assets/team/bph/bendahara2-card.png';
import stafbenda from '../../assets/team/bph/staf-benda-card.png';

import kadivHumas from '../../assets/team/humas/kadiv-card.png';
import kadepHumas from '../../assets/team/humas/kadep-card.png';
import stafhumas1 from '../../assets/team/humas/staf-humas1.png';
import stafhumas2 from '../../assets/team/humas/staf-humas2.png';

import kadivMedinfo from '../../assets/team/medinfo/kadiv-card.png'
import kadepMedinfo from '../../assets/team/medinfo/kadep.png'
import staf1Medinfo from '../../assets/team/medinfo/staf1.png'
import staf2Medinfo from '../../assets/team/medinfo/staf2.png'

import kadivMinbak from '../../assets/team/minbak/kadiv.png'
import kadepMinbak from '../../assets/team/minbak/kadep.png'
import staf1Minbak from '../../assets/team/minbak/staf1.png'
import staf2Minbak from '../../assets/team/minbak/staf2.png'

import kadivhi from '../../assets/team/hi/kadiv.png'
import staf1hi from '../../assets/team/hi/staf1.png'
import staf2hi from '../../assets/team/hi/staf2.png'
import staf3hi from '../../assets/team/hi/staf3.png'

import kadivPsdmo from '../../assets/team/psdmo/kadiv.png'
import kadepPsdmo from '../../assets/team/psdmo/kadep.png'
import staf1Psdmo from '../../assets/team/psdmo/staf1.png'
import staf2Psdmo from '../../assets/team/psdmo/staf2.png'
import AnimatedSection from './AnimatedSection';


const teamData = {
  "Badan Pengurus Harian": [
    {
      photo: ketua,
      name: 'Revaldi Aldo Setiawan',
      major: 'Teknologi Rekayasa Logistik 2023',
      position: ['Presiden', ''], // Kata kedua kosong jika tidak ada highlight
    },
    {
      photo: wakil,
      name: 'Sahar Romansa',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
    {
      photo: sekre,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
     {
      photo: stafsekre,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
     {
      photo: benda1,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
    {
      photo: benda2,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
    {
      photo: stafbenda,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
  ],
  "Divisi Hubungan Masyarakat": [
    {
      photo: kadivHumas,
      name: 'Revaldi Aldo Setiawan',
      major: 'Teknologi Rekayasa Logistik 2023',
      position: ['Presiden', ''], // Kata kedua kosong jika tidak ada highlight
    },
    {
      photo: kadepHumas,
      name: 'Sahar Romansa',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
    {
      photo: stafhumas1,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
     {
      photo: stafhumas2,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
  ],
  "Divisi Media Informasi & Riset": [
    {
      photo: kadivMedinfo,
      name: 'Revaldi Aldo Setiawan',
      major: 'Teknologi Rekayasa Logistik 2023',
      position: ['Presiden', ''], // Kata kedua kosong jika tidak ada highlight
    },
    {
      photo: kadepMedinfo,
      name: 'Sahar Romansa',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
    {
      photo: staf1Medinfo,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
     {
      photo: staf2Medinfo,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
  ],
  "Divisi Minat & Bakat": [
    {
      photo: kadivMinbak,
      name: 'Revaldi Aldo Setiawan',
      major: 'Teknologi Rekayasa Logistik 2023',
      position: ['Presiden', ''], // Kata kedua kosong jika tidak ada highlight
    },
    {
      photo: kadepMinbak,
      name: 'Sahar Romansa',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
    {
      photo: staf1Minbak,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
     {
      photo: staf2Minbak,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
  ],
   "Divisi Hubungan Internal": [
    {
      photo: kadivhi,
      name: 'Revaldi Aldo Setiawan',
      major: 'Teknologi Rekayasa Logistik 2023',
      position: ['Presiden', ''], // Kata kedua kosong jika tidak ada highlight
    },
    {
      photo: staf1hi,
      name: 'Sahar Romansa',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
    {
      photo: staf2hi,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
     {
      photo: staf3hi,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
  ],

   "Divisi Pengembangan Sumber Daya Manusia & Organisasi": [
    {
      photo: kadivPsdmo,
      name: 'Revaldi Aldo Setiawan',
      major: 'Teknologi Rekayasa Logistik 2023',
      position: ['Presiden', ''], // Kata kedua kosong jika tidak ada highlight
    },
    {
      photo: kadepPsdmo,
      name: 'Sahar Romansa',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
    {
      photo: staf1Psdmo,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
     {
      photo: staf2Psdmo,
      name: 'Ibni',
      major: 'Manajemen Informatika',
      position: ['Wakil', 'Presiden'],
    },
  ],
 
};

// Komponen Utama
const OurTeamSection = () => {
  return (
    <AnimatedSection delay={0.4}>
    <section className="team-section-clean">
      <div className="container">
        <h2 className="team-main-title">
          OUR <span className="highlight-block">TEAM</span>
        </h2>

        {/* Kita akan me-render setiap divisi */}
        {Object.entries(teamData).map(([divisionTitle, members]) => (
          <div key={divisionTitle} className="division-container">
            <h3 className="division-subtitle">{divisionTitle}</h3>
            
            {/* --- 2. Ganti Grid dengan Swiper --- */}
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              navigation // Aktifkan panah navigasi
              pagination={{ clickable: true }} // Aktifkan titik paginasi
              spaceBetween={30}
              slidesPerView={1} // Default untuk mobile
                autoplay={{
                  delay: 3000, // Waktu dalam milidetik (3000ms = 3 detik)
                  disableOnInteraction: false, // Autoplay akan berlanjut setelah interaksi manual (swipe/klik)
                }}
              breakpoints={{
                // Tampilkan 2 kartu di layar tablet
                768: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                // Tampilkan 3 kartu di layar desktop
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
              }}
              className="team-slider-wrapper" // Kelas untuk styling
            >
              {members.map((member, index) => (
                // --- 3. Setiap anggota sekarang menjadi SwiperSlide ---
                <SwiperSlide key={index}>
                  <div className="team-card2"> {/* Kartu Anda tetap sama */}
                    <img src={member.photo} alt={member.name} className="member-photo" />
                    <div className="card-overlay">
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ))}
      </div>
    </section>
    </AnimatedSection>
  );
};

export default OurTeamSection;