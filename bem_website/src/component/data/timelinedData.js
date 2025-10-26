export const timelineData = [
  {
    division: 'PRESIDEN & WAKIL PRESIDEN',
    departments: [
      {
        name: 'Presiden & Wakil Presiden',
        programs: [
          { id: 'p1', name: 'Welcome BEM 2025', schedule: [{ month: 'FEB', week: 2, label: '12' }] },
          { id: 'p2', name: 'Open Recruitment Staff BEM', schedule: [{ month: 'FEB', week: 2, label: '12' }] },
          { id: 'p3', name: 'ABLP-O', schedule: [{ month: 'APR', startWeek: 4, endWeek: 4, label: '23-24' }, { month: 'APR', week: 5, label: '28-30' }] },
          { id: 'p4', name: 'Monthly Review with Institusi', schedule: [{ month: 'MAY', week: 2, label: '6' }] },
        ]
      }
    ]
  },
  {
    division: 'KESEKRETARIATAN',
    departments: [
      {
        name: 'Kesesekretariatan',
        programs: [
          { id: 'k1', name: 'Pengarsipan Surat', schedule: [] }, // Tambahkan schedule jika ada
          { id: 'k2', name: 'Monitoring Ruang Organisasi', schedule: [{ month: 'FEB', week: 3, label: '17' }] },
          { id: 'k3', name: 'PKO (Pendataan Kegiatan)', schedule: [{ month: 'MAY', week: 5, label: '28' }] },
          { id: 'k4', name: 'Gathering Sekretaris', schedule: [{ month: 'JUN', week: 4, label: '25' }] },
          { id: 'k5', name: 'Pencatatan Inventaris Badan Eksekutif', schedule: [{ month: 'JUL', week: 5, label: '30' }] },
        ]
      }
    ]
  },
  {
    division: 'KEBENDAHARAAN',
    departments: [
      {
        name: 'Kebendaharaan',
        programs: [
            { id: 'b1', name: 'Gathering Bendahara', schedule: [{ month: 'JUN', week: 5, label: '30'}] },
            { id: 'b2', name: 'Merchandise BEM', schedule: [] },
            { id: 'b3', name: 'Sponsorship BEM', schedule: [{ month: 'JUL', week: 1, label: '1'}] },
            { id: 'b4', name: 'Dana Usaha', schedule: [{ month: 'JUL', week: 2, label: '5'}] },
            { id: 'b5', name: 'Webinar Entrepreneurship Nasional', schedule: [{ month: 'SEP', week: 4, label: '27'}] },
        ]
      }
    ]
  },
  // --- Tambahkan sisa divisi dan program Anda di sini mengikuti format yang sama ---
];