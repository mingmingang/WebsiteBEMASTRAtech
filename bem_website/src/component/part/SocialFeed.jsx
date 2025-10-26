import React from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import '../../style/SocialFeed.css'; 
import { FaInstagram } from 'react-icons/fa';

import post1 from '../../assets/post-1.png';
import post2 from '../../assets/post-2.png';
import post3 from '../../assets/post-3.png';
import post4 from '../../assets/post-4.png';
import post5 from '../../assets/post-5.png';
import post6 from '../../assets/post-6.png';
import post7 from '../../assets/post-7.png';
import post8 from '../../assets/post-8.png';
import post9 from '../../assets/post-9.png';
import post10 from '../../assets/post-10.png';

const postsData = [
  {
    image: post1,
    link: 'https://www.instagram.com/p/DP_bONaEoHb/',
    // Dirangkum agar lebih singkat dan fokus pada inti kegiatan.
    caption: 'Harmony in Thirty: Program kepedulian nyata kepada sesama melalui kunjungan ke panti asuhan, panti jompo, SLB, dan panti penyandang Down Syndrome.',
  },
  {
    image: post2,
    link: 'https://www.instagram.com/p/DP0nXa5kqBv/',
    // Daftar pemenang dihilangkan agar ringkas, fokus pada pengumuman apresiasi.
    caption: 'Selamat kepada para pemenang Staff of the Month (SOTM) BEM Politeknik Astra Bulan September 2025! Terima kasih atas dedikasi dan kerja keras kalian.',
  },
  {
    image: post3,
    link: 'https://www.instagram.com/p/DPn6LziEtdC/',
    // Dipadatkan untuk menyoroti tujuan utama acara.
    caption: 'Gathering Sekretaris & Bendahara 2025: Momen untuk saling mengenal, berbagi pengalaman, dan memperkuat sinergi antar organisasi kemahasiswaan.',
  },
  {
    image: post4,
    link: 'https://www.instagram.com/p/DPn6FwRkve2/',
    // Diambil poin utamanya tentang membangun kesadaran kesehatan mental.
    caption: 'Kesehatan Mental: Mari bersama membangun kesadaran dan lingkungan yang suportif. Karena berbagi cerita adalah langkah awal menuju ketenangan.',
  },
  {
    image: post5,
    link: 'https://www.instagram.com/p/DPmQavjjwYx/',
    // Caption asli sudah cukup baik, hanya dirapikan sedikit.
    caption: 'Menjadi mahasiswa tangguh bukan berarti tidak pernah lelah, tapi mampu bangkit setiap kali terjatuh. Kenali diri dan ciptakan lingkungan yang saling mendukung.',
  },
   {
    image: post6,
    link: 'https://www.instagram.com/p/DPk8sybE-RQ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    // Dirangkum agar lebih singkat dan fokus pada inti kegiatan.
    caption: 'Mengatasi overthinking bukan hal yang mudah, tapi bukan pula hal yang mustahil. Kuncinya adalah mengenali pola pikir yang berlebihan dan perlahan belajar mengendalikannya.',
  },
  {
    image: post7,
    link: 'https://www.instagram.com/p/DPh-BoKkgpZ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    // Daftar pemenang dihilangkan agar ringkas, fokus pada pengumuman apresiasi.
    caption: 'Overthinking bukan hanya persoalan pikiran yang berlebihan, tetapi juga berdampak langsung pada kesehatan mental dan keseharian mahasiswa.',
  },
  {
    image: post8,
    link: 'https://www.instagram.com/p/DPeWGTsEj1f/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    // Dipadatkan untuk menyoroti tujuan utama acara.
    caption: 'Tidak semua mahasiswa menyadari bahwa dirinya sedang terjebak overthinking. Namun, ada beberapa tanda yang sering muncul tanpa disadari.',
  },
  {
    image: post9,
    link: 'https://www.instagram.com/p/DPYRlfAEp90/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    // Diambil poin utamanya tentang membangun kesadaran kesehatan mental.
    caption: 'Overthinking tidak muncul begitu saja. Ada berbagai faktor yang menjadi pemicunya mulai dari tekanan sosial, perfeksionis, takut gagal, dan kurang percaya diri.',
  },
  {
    image: post10,
    link: 'https://www.instagram.com/p/DPThct1khf6/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    // Caption asli sudah cukup baik, hanya dirapikan sedikit.
    caption: 'Hari Batik Nasional bukan sekadar perayaan, tetapi momentum untuk melestarikan warisan budaya bangsa. Melalui batik, kita belajar tentang identitas, kebersamaan, dan kebanggaan sebagai bagian dari Indonesia. ',
  },
];

// Komponen Utama Section
const SocialFeed = () => {
  return (
    <section className="social-feed-section">
      <div className="container">
        <h2 className="section-title-white">Aktivitas Kami</h2>
        <p className="section-subtitle-white">
          Ikuti perjalanan dan kegiatan terbaru kami langsung dari feed Instagram.
        </p>
        <div className="container">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            // saat lebar layar >= 640px
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            // saat lebar layar >= 1024px
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          className="mySwiper"
        >
          {postsData.map((post, index) => (
            <SwiperSlide key={index}>
              <a href={post.link} target="_blank" rel="noopener noreferrer" className="insta-card">
                <img src={post.image} alt={`Instagram post ${index + 1}`} />
                <div className="card-overlay2">
                  <div className="card-hover-content">
                    <FaInstagram className="insta-icon" />
                    <p>{post.caption}</p>
                  </div>
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;