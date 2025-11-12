const mockData = {
  users: [
    { 
      id: 1, 
      email: 'user@test.com', 
      password: '123456', 
      name: 'Harry', 
      role: 'user'
    }
  ],
  admins: [
    { 
      id: 1, 
      email: 'admin@test.com', 
      password: 'admin123', 
      name: 'Admin', 
      role: 'admin' 
    }
  ],
  childrenData: [
    { 
      id: 1, 
      userId: 1, 
      childName: 'Anak Pertama', 
      status: 'Sehat',
      birthDate: '2020-01-15',
      weight: 18,
      height: 95
    }
  ],
  customers: [
    { id: 1, name: 'Customer 1', status: 'Pra Skrining Perkembangan' },
    { id: 2, name: 'Customer 2', status: 'Selesai' },
    { id: 3, name: 'Customer 3', status: 'Dalam Proses' }
  ],
  notifications: [
    { 
      id: 1, 
      title: 'Pengingat Imunisasi', 
      message: 'Jadwal imunisasi besok pukul 09.00', 
      time: '2 jam lalu', 
      read: false 
    },
    { 
      id: 2, 
      title: 'Update Data', 
      message: 'Data kesehatan anak telah diperbarui', 
      time: '5 jam lalu', 
      read: false 
    },
    { 
      id: 3, 
      title: 'Artikel Baru', 
      message: 'Artikel tentang nutrisi anak tersedia', 
      time: '1 hari lalu', 
      read: true 
    }
  ],
  growthData: [
    { month: 'Jan', weight: 15 },
    { month: 'Feb', weight: 15.5 },
    { month: 'Mar', weight: 16.2 },
    { month: 'Apr', weight: 17 },
    { month: 'Mei', weight: 17.5 },
    { month: 'Jun', weight: 18 }
  ],
  articles: [
    { 
      id: 1, 
      title: 'Nutrisi Penting untuk Anak', 
      content: 'Panduan lengkap nutrisi untuk tumbuh kembang anak...', 
      category: 'Nutrisi' 
    },
    { 
      id: 2, 
      title: 'Tahap Perkembangan Anak', 
      content: 'Mengenal tahap perkembangan anak usia dini...', 
      category: 'Tumbuh Kembang' 
    },
    { 
      id: 3, 
      title: 'Imunisasi Wajib Anak', 
      content: 'Jadwal imunisasi lengkap yang wajib diikuti...', 
      category: 'Kesehatan' 
    }
  ],
  schedules: [
    { 
      id: 1, 
      type: 'Imunisasi', 
      name: 'Imunisasi DPT', 
      date: '2024-12-15', 
      time: '09:00', 
      status: 'upcoming' 
    },
    { 
      id: 2, 
      type: 'Kontrol', 
      name: 'Cek Kesehatan Rutin', 
      date: '2024-12-20', 
      time: '10:00', 
      status: 'upcoming' 
    },
    { 
      id: 3, 
      type: 'Imunisasi', 
      name: 'Imunisasi Polio', 
      date: '2024-11-01', 
      time: '09:00', 
      status: 'completed' 
    }
  ]
};

export default mockData;