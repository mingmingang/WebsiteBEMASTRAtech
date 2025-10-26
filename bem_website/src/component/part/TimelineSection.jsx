import React, { useState, useMemo } from 'react';
import Calendar from 'react-calendar';
import '../../style/TimelineSection.css'; // File CSS baru/yang diupdate
import 'react-calendar/dist/Calendar.css';

// CONTOH DATA ACARA untuk Juli 2025
const allEvents = [
  // FEBRUARI 2025
  {
    startDate: new Date('2025-02-12'),
    endDate: new Date('2025-02-12'),
    title: 'Welcome BEM & Open Recruitment',
    description: 'Kegiatan Welcome BEM 2025 dan Open Recruitment untuk staff baru.',
    category: 'Presiden & Wapres',
  },
  {
    startDate: new Date('2025-02-17'),
    endDate: new Date('2025-02-17'),
    title: 'Monitoring Ruang Organisasi (OR)',
    description: 'Kegiatan rutin monitoring dan pemeliharaan Ruang Organisasi.',
    category: 'Kesesekretariatan',
  },

  // MARET 2025
  {
    startDate: new Date('2025-03-18'),
    endDate: new Date('2025-03-18'),
    title: 'Talking BEM with UKM',
    description: 'Forum diskusi antara BEM dengan seluruh Unit Kegiatan Mahasiswa (UKM).',
    category: 'Minat & Bakat',
  },

  // APRIL 2025
  {
    startDate: new Date('2025-04-23'),
    endDate: new Date('2025-04-24'),
    title: 'ABLP-O #1',
    description: 'AstraTech Basic Leadership Program for Ormawa.',
    category: 'Presiden & Wapres',
  },
  {
    startDate: new Date('2025-04-28'),
    endDate: new Date('2025-04-30'),
    title: 'ABLP-O #2',
    description: 'AstraTech Basic Leadership Program for Ormawa.',
    category: 'Presiden & Wapres',
  },

  // MEI 2025
  {
    startDate: new Date('2025-05-06'),
    endDate: new Date('2025-05-06'),
    title: 'Monthly Review with Institusi',
    description: 'Rapat tinjauan bulanan antara BEM dengan pihak institusi.',
    category: 'Presiden & Wapres',
  },
  {
    startDate: new Date('2025-05-28'),
    endDate: new Date('2025-05-28'),
    title: 'PKO (Pendataan Kegiatan Ormawa)',
    description: 'Pendataan rutin kegiatan yang akan dilaksanakan oleh seluruh ORMAWA.',
    category: 'Kesesekretariatan',
  },
  {
    startDate: new Date('2025-05-28'),
    endDate: new Date('2025-05-28'),
    title: 'Novastech',
    description: 'Kegiatan inovasi teknologi oleh Departemen Riset dan Teknologi.',
    category: 'Media Informasi & Riset',
  },
  
  // JUNI 2025
  {
    startDate: new Date('2025-06-25'),
    endDate: new Date('2025-06-25'),
    title: 'Gathering Sekretaris',
    description: 'Acara keakraban dan koordinasi untuk seluruh sekretaris ORMAWA.',
    category: 'Kesesekretariatan',
  },
  {
    startDate: new Date('2025-06-30'),
    endDate: new Date('2025-06-30'),
    title: 'Donor Darah',
    description: 'Kegiatan donor darah bekerja sama dengan instansi terkait.',
    category: 'Hubungan Masyarakat',
  },

  // JULI 2025
  {
    startDate: new Date('2025-07-01'),
    endDate: new Date('2025-07-01'),
    title: 'Sponsorship BEM',
    description: 'Pencarian dan pengelolaan sponsorship untuk kegiatan BEM.',
    category: 'Kebendaharaan',
  },
  {
    startDate: new Date('2025-07-05'),
    endDate: new Date('2025-07-05'),
    title: 'Dana Usaha',
    description: 'Kegiatan penggalangan dana usaha untuk mendukung operasional BEM.',
    category: 'Kebendaharaan',
  },
  {
    startDate: new Date('2025-07-21'),
    endDate: new Date('2025-07-28'),
    title: 'SPARTCO',
    description: 'Sport Art Competition, kompetisi olahraga dan seni.',
    category: 'Minat & Bakat',
  },
  {
    startDate: new Date('2025-07-30'),
    endDate: new Date('2025-07-30'),
    title: 'Pencatatan Inventaris Badan Eksekutif',
    description: 'Pencatatan rutin aset dan inventaris milik Badan Eksekutif Mahasiswa.',
    category: 'Kesesekretariatan',
  },

  //AGUSTUS 2025
  {
    startDate: new Date('2025-08-01'),
    endDate: new Date('2025-08-01'),
    title: 'Malam Keakraban / Fun Mentoring',
    description: 'Acara keakraban untuk seluruh anggota BEM ASTRAtech.',
    category: 'Divisi PSDMO',
  },
  {
    startDate: new Date('2025-08-31'),
    endDate: new Date('2025-08-31'),
    title: 'First Gathering',
    description: 'Pertemuan pertama dan pengenalan seluruh anggota organisasi.',
    category: 'Divisi PSDMO',
  },

  //SEPTEMBER 2025
  {
    startDate: new Date('2025-09-13'),
    endDate: new Date('2025-09-20'),
    title: 'ASTRAVATE',
    description: 'AstraTech Innovation and Technology Showcase.',
    category: 'Hubungan Masyarakat',
  },
  {
    startDate: new Date('2025-09-22'),
    endDate: new Date('2025-09-29'),
    title: 'Magang BEM',
    description: 'Program magang bagi mahasiswa untuk mengenal BEM.',
    category: 'Divisi PSDMO',
  },
  {
    startDate: new Date('2025-09-16'),
    endDate: new Date('2025-09-16'),
    title: 'Bakti Sosial (Harmony in Thirty)',
    description: 'Kegiatan bakti sosial dan donasi untuk masyarakat sekitar.',
    category: 'Hubungan Masyarakat',
  },
  {
    startDate: new Date('2025-09-20'),
    endDate: new Date('2025-09-20'),
    title: 'Talking BEM with HMA',
    description: 'Forum diskusi dan koordinasi dengan Himpunan Mahasiswa Jurusan/Prodi.',
    category: 'Hubungan Internal',
  },
  {
    startDate: new Date('2025-09-27'),
    endDate: new Date('2025-09-27'),
    title: 'Webinar Entrepreneurship Nasional',
    description: 'Webinar nasional tentang kewirausahaan untuk mahasiswa.',
    category: 'Kebendaharaan',
  },
  {
    startDate: new Date('2025-09-29'),
    endDate: new Date('2025-09-29'),
    title: 'Reuni Akbar',
    description: 'Acara reuni untuk alumni dan anggota aktif BEM.',
    category: 'Hubungan Masyarakat',
  },
  
  // OKTOBER 2025
  {
    startDate: new Date('2025-10-04'),
    endDate: new Date('2025-10-25'),
    title: 'ASTRAVATE Lanjutan',
    description: 'AstraTech Innovation and Technology Showcase.',
    category: 'Hubungan Masyarakat',
  },
  {
    startDate: new Date('2025-10-10'),
    endDate: new Date('2025-10-10'),
    title: 'ASGF',
    description: 'AstraTech Student Guidance Forum, bimbingan dan konseling untuk mahasiswa.',
    category: 'Hubungan Internal',
  },
  {
    startDate: new Date('2025-10-19'),
    endDate: new Date('2025-10-19'),
    title: 'Bank Data BEM',
    description: 'Pengelolaan dan pembaruan bank data BEM ASTRAtech.',
    category: 'Hubungan Masyarakat',
  },
  {
    startDate: new Date('2025-10-23'),
    endDate: new Date('2025-10-23'),
    title: 'Penetapan Standar Pengurus Organisasi BEM',
    description: 'Rapat penetapan standar operasional dan aturan untuk pengurus.',
    category: 'Divisi PSDMO',
  },
];
const isSameDay = (d1, d2) => d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
const isDateInRange = (date, event) => date >= event.startDate && date <= event.endDate;
const formatDate = (date) => date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });

// Sub-komponen Kartu Acara yang diperbarui untuk menampilkan rentang
const EventCard = ({ title, description, startDate, endDate }) => (
  <div className="event-card-new">
    <div className="event-card-header">
      <h4>{title}</h4>
      <span className="event-date-range">
        {formatDate(startDate)}
        {!isSameDay(startDate, endDate) && ` - ${formatDate(endDate)}`}
      </span>
    </div>
    <p>{description}</p>
  </div>
);

// Komponen Utama yang diperbarui
const TimelineSection = () => {
  const [activeDate, setActiveDate] = useState(new Date());
  const [currentMonthView, setCurrentMonthView] = useState(new Date());

  // Filter acara berdasarkan bulan (lebih akurat untuk rentang)
  const eventsForCurrentMonth = useMemo(() => {
    return allEvents.filter(event => 
      event.startDate.getMonth() === currentMonthView.getMonth() &&
      event.startDate.getFullYear() === currentMonthView.getFullYear()
    ).sort((a, b) => a.startDate - b.startDate); // Urutkan acara berdasarkan tanggal mulai
  }, [currentMonthView]);

  // LOGIKA BARU UNTUK MENG-HIGHLIGHT RENTANG
  const markEventDays = ({ date, view }) => {
    if (view === 'month') {
      for (const event of allEvents) {
        // Abaikan jam, menit, detik
        const start = new Date(event.startDate.setHours(0,0,0,0));
        const end = new Date(event.endDate.setHours(0,0,0,0));
        const current = new Date(date.setHours(0,0,0,0));

        if (current >= start && current <= end) {
          const isStart = isSameDay(current, start);
          const isEnd = isSameDay(current, end);
          
          if (isStart && isEnd) return 'event-day single-day';
          if (isStart) return 'event-day range-start';
          if (isEnd) return 'event-day range-end';
          return 'event-day range-middle';
        }
      }
    }
    return null;
  };

  return (
    <section className="timeline-section-new">
      <div className="calendar-pane">
        <div className="timeline-header-new">
          <h1>Timeline</h1>
          <p>BEM ASTRAtech 2025</p>
        </div>
        <Calendar 
          onChange={setActiveDate}
          value={activeDate}
          onActiveStartDateChange={({ activeStartDate }) => setCurrentMonthView(activeStartDate)}
          tileClassName={markEventDays}
          prev2Label={null}
          next2Label={null}
          formatShortWeekday={(locale, date) => date.toLocaleDateString(locale, { weekday: 'short' }).slice(0, 3)}
          className="custom-calendar-new"
        />
      </div>
      <div className="events-pane">
        <div className="events-list-wrapper">
          {eventsForCurrentMonth.length > 0 ? (
            eventsForCurrentMonth.map((event, index) => (
              <EventCard 
                key={index} 
                title={event.title} 
                description={event.description}
                startDate={event.startDate}
                endDate={event.endDate}
              />
            ))
          ) : (
            <div className="no-events-message">
              <p>Tidak ada acara yang dijadwalkan untuk bulan ini.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;