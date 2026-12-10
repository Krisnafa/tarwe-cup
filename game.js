(function () {
  const SAVE_KEY = "tarwe_fm_save_v11";
  const MANUAL_SAVE_KEY = "tarwe_fm_manual_save_v11";

  const MONTHS_ID = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  const CHAMPION_GOKIL_QUOTES = [
    "\"Piala RW Cup resmi pulang ke kampung kita! Malam ini tukang nasi goreng digratisin satu gerobak atas perintah Pak RW!\"",
    "\"Konvoi keliling desa pakai motor knalpot brong sampai kucing tetangga ikut sorak! RW sebelah langsung pura-pura tidur!\"",
    "\"Dari latihan di lapangan berlubang sampai angkat trofi emas! Besok pialanya dipajang di poskamling sebelah termos es!\"",
    "\"Strategi kelas Eropa rasa gorengan poskamling terbukti ampuh! Spanduk ucapan selamat langsung dipasang di gapura desa!\""
  ];

  function escapeAttr(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  const SPEED_OPTIONS = [
    { ms: 3000, label: "3 detik (Santai)" },
    { ms: 2000, label: "2 detik (Normal)" },
    { ms: 1000, label: "1 detik (Cepat)" }
  ];

  const TACTICS = {
    POSSESSION: {
      id: "POSSESSION",
      label: "Tiki-Taka Kampung (Penguasaan Bola)",
      short: "Tiki-Taka",
      counters: "LOW_BLOCK",
      counteredBy: "HIGH_PRESS",
      minMorale: 55,
      minStamina: 45,
      desc: "Butuh Moral ≥55% & Stamina ≥45%. Meng-counter Parkir Traktor, rawan dipress ketat."
    },
    HIGH_PRESS: {
      id: "HIGH_PRESS",
      label: "Gegenpressing Karang Taruna (Tekan Atas)",
      short: "High Press",
      counters: "POSSESSION",
      counteredBy: "COUNTER_ATTACK",
      minMorale: 65,
      minStamina: 62,
      desc: "Butuh Moral ≥65% & Stamina ≥62% (kuras stamina). Meng-counter Tiki-Taka, rawan serangan balik."
    },
    COUNTER_ATTACK: {
      id: "COUNTER_ATTACK",
      label: "Serangan Balik Kilat (Direct Ball)",
      short: "Counter Attack",
      counters: "HIGH_PRESS",
      counteredBy: "LOW_BLOCK",
      minMorale: 45,
      minStamina: 50,
      desc: "Butuh Moral ≥45% & Stamina ≥50%. Meng-counter High Press, buntu lawan Parkir Traktor."
    },
    LOW_BLOCK: {
      id: "LOW_BLOCK",
      label: "Parkir Traktor (Bertahan Total)",
      short: "Parkir Traktor",
      counters: "COUNTER_ATTACK",
      counteredBy: "POSSESSION",
      minMorale: 0,
      minStamina: 0,
      desc: "Tetap solid meski stamina/moral drop. Meng-counter Serangan Balik, rawan dibongkar Tiki-Taka."
    }
  };

  const INITIAL_PLAYERS = [
    { id: 1, name: "Bang Udin", role: "KIPER", age: 38, skill: 66.0, stamina: 88, wage: 0, tag: "Poskamling", injured: false, isStarter: true },
    { id: 2, name: "Pak RT Hendra", role: "BEK", age: 42, skill: 65.2, stamina: 78, wage: 0, tag: "Sesepuh", injured: false, isStarter: true },
    { id: 3, name: "Rizky Galon", role: "BEK", age: 24, skill: 67.1, stamina: 91, wage: 0, tag: "Karang Taruna", injured: false, isStarter: true },
    { id: 4, name: "Budi Ronda", role: "BEK", age: 29, skill: 65.8, stamina: 94, wage: 0, tag: "Jaga Malam", injured: false, isStarter: true },
    { id: 5, name: "Hadi Bengkel", role: "BEK", age: 31, skill: 66.4, stamina: 86, wage: 0, tag: "Tukang Las", injured: false, isStarter: true },
    { id: 6, name: "Deni Ojol", role: "GELANDANG", age: 27, skill: 67.8, stamina: 90, wage: 0, tag: "Karang Taruna", injured: false, isStarter: true },
    { id: 7, name: "Fajar Bakso", role: "GELANDANG", age: 22, skill: 66.5, stamina: 85, wage: 0, tag: "Karang Taruna", injured: false, isStarter: true },
    { id: 8, name: "Wahyu Fotokopi", role: "GELANDANG", age: 26, skill: 66.0, stamina: 84, wage: 0, tag: "Warga Blok B", injured: false, isStarter: true },
    { id: 9, name: "Agus Knalpot", role: "STRIKER", age: 25, skill: 68.0, stamina: 87, wage: 0, tag: "Ujung Tombak", injured: false, isStarter: true },
    { id: 10, name: "Bagas Angkringan", role: "STRIKER", age: 23, skill: 67.2, stamina: 86, wage: 0, tag: "Sayap Kanan", injured: false, isStarter: true },
    { id: 11, name: "Gilang Warnet", role: "STRIKER", age: 21, skill: 66.6, stamina: 83, wage: 0, tag: "Sayap Kiri", injured: false, isStarter: true },
    { id: 12, name: "Eko Es Teh", role: "GELANDANG", age: 20, skill: 65.1, stamina: 95, wage: 0, tag: "Cadangan Lokal", injured: false, isStarter: false },
    { id: 13, name: "Tono Cilok", role: "STRIKER", age: 24, skill: 65.5, stamina: 93, wage: 0, tag: "Super Sub RW", injured: false, isStarter: false },
    { id: 14, name: "Wawan Siskamling", role: "BEK", age: 33, skill: 65.0, stamina: 92, wage: 0, tag: "Pelapis Belakang", injured: false, isStarter: false }
  ];

  const BON_MARKET = [
    { id: 101, name: "Krisna Gamedev", role: "STRIKER", skill: 100, stamina: 100, wage: 300000, tag: "Developer Game ini" },
    { id: 102, name: "Coach Maman", role: "GELANDANG", skill: 82, stamina: 89, wage: 120000, tag: "Maestro Umpan Tarkam" },
    { id: 103, name: "Preman Pasar Joni", role: "BEK", skill: 83, stamina: 95, wage: 130000, tag: "Bek Tanpa Kompromi" },
    { id: 104, name: "Kiper Terbang Yanto", role: "KIPER", skill: 84, stamina: 91, wage: 125000, tag: "Tangan Lengket" },
    { id: 105, name: "Aldi Sayap Kilat", role: "STRIKER", skill: 80, stamina: 94, wage: 110000, tag: "Pelari 100m Kecamatan" },
    { id: 106, name: "Bang Jago Surya", role: "GELANDANG", skill: 81, stamina: 93, wage: 115000, tag: "Jangkar Lini Tengah" },
    { id: 107, name: "Taufik Tembok Desa", role: "BEK", skill: 79, stamina: 96, wage: 100000, tag: "Spesialis Duel Udara" },
    { id: 108, name: "Dimas Penalti", role: "STRIKER", skill: 78, stamina: 90, wage: 95000, tag: "Eksekutor Bola Mati" }
  ];

  const BASE_RIVALS = [
    {
      id: "rw1",
      shortName: "RW 01",
      name: "RW 01 (Komplek Elite)",
      rating: 68.0,
      tactic: "POSSESSION",
      style: "Tiki-Taka Sepatu Mahal",
      kit: { primary: "#2563eb", secondary: "#f8fafc", collar: "#fde047", stripe: "vertical" },
      roster: ["Kevin Komplek", "Aldi Futsal", "Rama Cluster", "Bima Satpam", "Dika Kulkas"]
    },
    {
      id: "rw2",
      shortName: "RW 02",
      name: "RW 02 (Kebon Bambu)",
      rating: 65.4,
      tactic: "COUNTER_ATTACK",
      style: "Lari Kencang Tanpa Rem",
      kit: { primary: "#16a34a", secondary: "#fef08a", collar: "#14532d", stripe: "hoops" },
      roster: ["Darman Bambu", "Supri Pancing", "Wardi Kebon", "Samsul Lidi", "Rian Layangan"]
    },
    {
      id: "rw3",
      shortName: "RW 03",
      name: "RW 03 (Kampung Kulon)",
      rating: 65.8,
      tactic: "LOW_BLOCK",
      style: "Parkir Traktor & Sapuan Jauh",
      kit: { primary: "#eab308", secondary: "#1e293b", collar: "#1e293b", stripe: "sash" },
      roster: ["Slamet Sawah", "Tono Traktor", "Yusuf Gurame", "Anto Bambu", "Joko Cangkul"]
    },
    {
      id: "rw5",
      shortName: "RW 05",
      name: "RW 05 (Pasar Lama)",
      rating: 67.1,
      tactic: "HIGH_PRESS",
      style: "Pressing Ketat & Ngotot",
      kit: { primary: "#f97316", secondary: "#ffffff", collar: "#0f172a", stripe: "hoops" },
      roster: ["Ujang Daging", "Cecep Sayur", "Asep Kuli", "Dadang Parkir", "Mamat Tempe"]
    },
    {
      id: "rw6",
      shortName: "RW 06",
      name: "RW 06 (Pinggir Kali)",
      rating: 66.5,
      tactic: "POSSESSION",
      style: "Oper-Operan Licin",
      kit: { primary: "#0d9488", secondary: "#f8fafc", collar: "#fde047", stripe: "solid" },
      roster: ["Yudi Perahu", "Hendri Pasir", "Karto Jala", "Tedi Lele", "Arif Jembatan"]
    },
    {
      id: "rw7",
      shortName: "RW 07",
      name: "RW 07 (Gang Senggol)",
      rating: 67.8,
      tactic: "HIGH_PRESS",
      style: "Gegenpressing Setinggi Lutut",
      kit: { primary: "#7c3aed", secondary: "#fde047", collar: "#fde047", stripe: "vertical" },
      roster: ["Bambang Preman", "Gogon Tato", "Surya Knalpot", "Roni Bengkel", "Togar Besi"]
    },
    {
      id: "rw8",
      shortName: "RW 08",
      name: "RW 08 (Stasiun Lama)",
      rating: 67.3,
      tactic: "LOW_BLOCK",
      style: "Tembok Rel Kereta",
      kit: { primary: "#475569", secondary: "#f43f5e", collar: "#ffffff", stripe: "chest" },
      roster: ["Gatot Lokomotif", "Herman Peluit", "Bowo Gerbong", "Zainal Tiket", "Candra Peron"]
    },
    {
      id: "rw9",
      shortName: "RW 09",
      name: "RW 09 (Perumahan Baru)",
      rating: 66.2,
      tactic: "COUNTER_ATTACK",
      style: "Serangan Balik Kilat",
      kit: { primary: "#06b6d4", secondary: "#0f172a", collar: "#ffffff", stripe: "sash" },
      roster: ["Reza KPR", "Faisal Sales", "Indra Kantor", "Yoga Ojol", "Nanda Barista"]
    }
  ];

  const RW04_FALLBACK = {
    id: "rw4",
    shortName: "RW 04",
    name: "RW 04 (Kampung Tengah)",
    rating: 66.8,
    tactic: "POSSESSION",
    style: "Umpan Pendek Rapi",
    kit: { primary: "#dc2626", secondary: "#ffffff", collar: "#fde047", stripe: "vertical" },
    roster: ["Dedi Tengah", "Aris Pos", "Bambang Kios", "Rudi Bakmi", "Ilham Gardu"]
  };

  let RIVALS = JSON.parse(JSON.stringify(BASE_RIVALS));

  function syncRivalsWithUserRw(cleanRw) {
    RIVALS = JSON.parse(JSON.stringify(BASE_RIVALS));
    if (!cleanRw) return;
    const targetShort = `RW ${cleanRw}`;
    const dupIdx = RIVALS.findIndex((r) => r.shortName === targetShort);
    if (dupIdx !== -1) {
      RIVALS[dupIdx] = JSON.parse(JSON.stringify(RW04_FALLBACK));
    }
  }

  const RANDOM_EVENTS = [
    {
      title: "Patungan Jimpitan Warga",
      desc: "Ibu-ibu PKK dan warga keliling narik jimpitan beras & recehan buat nambahin uang kas tim RW.",
      options: [
        { text: "Terima & Ucapkan Terima Kasih (+Rp 150.000, Moral +5%)", cash: 150000, morale: 5 },
        { text: "Minta Tambah Buat Beli Es Batu (+Rp 220.000, Moral -5%)", cash: 220000, morale: -5 }
      ]
    },
    {
      title: "Striker Izin Nganter Galon",
      desc: "Menjelang latihan sore, Agus Knalpot dipanggil bos depot air buat nganter 15 galon mendadak ke blok ujung.",
      options: [
        { text: "Izinkan Aja, Biar Tetap Akur (Moral +6%, Stamina -4)", cash: 0, morale: 6, staminaDelta: -4 },
        { text: "Kasih Uang Ganti Bensin Biar Tetap Latihan (-Rp 50.000, Skill +0.06)", cash: -50000, morale: 3, skillDelta: 0.06 }
      ]
    },
    {
      title: "Lapangan Becek Habis Hujan",
      desc: "Lapangan desa tergenang air di kotak penalti. Panitia bingung mau lanjut latihan atau kerja bakti dulu.",
      options: [
        { text: "Ajak Skuad Kerja Bakti Serok Air (Moral +10%, Stamina -6)", cash: 0, morale: 10, staminaDelta: -6 },
        { text: "Beli Pasir Urug Sekarung (-Rp 75.000, Skill +0.05)", cash: -75000, morale: 4, skillDelta: 0.05 }
      ]
    },
    {
      title: "Tawaran 'Sabun' Oknum Bandar",
      desc: "Orang tak dikenal pakai kacamata hitam di warung kopi nawarin duit supaya tim kamu sengaja ngalah di laga berikutnya.",
      options: [
        { text: "Tolak Mentah-Mentah! Harga Diri RW! (Moral +12%)", cash: 0, morale: 12 },
        { text: "Terima Diem-Diem Buat Kas (+Rp 400.000, Moral -25%)", cash: 400000, morale: -25 }
      ]
    },
    {
      title: "Traktiran Bubur Kacang Ijo",
      desc: "Warung Pojok ngasih diskon borongan bubur kacang ijo + ketan hitam buat pemulihan fisik pemain.",
      options: [
        { text: "Borong Buat Satu Tim (-Rp 80.000, Stamina +12, Moral +6%)", cash: -80000, morale: 6, staminaDelta: 12 },
        { text: "Lewati, Lagi Hemat Kas (Moral -2%)", cash: 0, morale: -2, staminaDelta: 0 }
      ]
    },
    {
      title: "Kejar-Kejaran Sama Anjing Galak Pak Haji",
      desc: "Saat jogging pagi keliling kampung, anjing herder Pak Haji lepas dari kandang dan ngejar seluruh pemain inti!",
      options: [
        { text: "Jadikan Latihan Sprint Dadakan! (Skill +0.08, Stamina -8)", cash: 0, morale: 4, skillDelta: 0.08, staminaDelta: -8 },
        { text: "Panjat Pagar Warga Ramai-Ramai (Moral +7%, Stamina -3)", cash: 0, morale: 7, staminaDelta: -3 }
      ]
    },
    {
      title: "Dangdutan Hajatan Tetangga Sebelah",
      desc: "Tenda hajatan nikahan nutupin separuh jalan menuju lapangan dan biduannya nyanyi lagu koplo kenceng banget.",
      options: [
        { text: "Ikut Nyawer Sekalian Promosi Tim (-Rp 60.000, Moral +11%)", cash: -60000, morale: 11 },
        { text: "Numpang Makan Prasmanan Tanpa Amplop (+Rp 40.000, Moral -6%)", cash: 40000, morale: -6 }
      ]
    },
    {
      title: "Bola Nyangkut di Genteng Rumah Bu RT",
      desc: "Tendangan geledek Rizky Galon melenceng jauh dan mecahin pot bunga sekaligus nyangkut di atap rumah Bu RT!",
      options: [
        { text: "Ganti Rugi Pot & Minta Maaf Baik-Baik (-Rp 65.000, Moral +5%)", cash: -65000, morale: 5 },
        { text: "Kabur Pura-Pura Nggak Lihat (Kas Aman, Moral -9%)", cash: 0, morale: -9 }
      ]
    },
    {
      title: "Dukun Bola Kampung Tawarkan Jimat",
      desc: "Mbah Karso datang bawa air kendi yang katanya sudah dijampi-jampi biar gawang tim kita anti kebobolan.",
      options: [
        { text: "Beli Buat Nambah PD Pemain (-Rp 70.000, Moral +9%)", cash: -70000, morale: 9 },
        { text: "Tolak Halus, Mending Latihan Taktik (Skill +0.06)", cash: 0, morale: 2, skillDelta: 0.06 }
      ]
    },
    {
      title: "Tantangan Konten TikTok dari RW Sebelah",
      desc: "Anak-anak muda RW sebelah bikin video sindiran soal skill juggling pemain kampung kita yang katanya kaku kayak kanebo kering.",
      options: [
        { text: "Bales Bikin Video Latihan Keras! (Skill +0.09, Stamina -7)", cash: 0, morale: 6, skillDelta: 0.09, staminaDelta: -7 },
        { text: "Sewa Videografer Kampung Buat Flexing (-Rp 90.000, Moral +12%)", cash: -90000, morale: 12 }
      ]
    },
    {
      title: "Ayam Jago Aduan Masuk Tengah Lapangan",
      desc: "Latihan sore bubar mendadak karena dua ayam jago warga masuk lapangan dan tarung sengit di titik penalti.",
      options: [
        { text: "Tonton Sambil Analisis Kelincahan Kaki (Moral +7%, Skill +0.04)", cash: 0, morale: 7, skillDelta: 0.04 },
        { text: "Tangkap & Kembalikan ke Pemiliknya (+Rp 55.000 Upah Rokok)", cash: 55000, morale: 4 }
      ]
    },
    {
      title: "Sponsor Dadakan Warung Es Teh Jumbo",
      desc: "Juragan Es Teh Jumbo pinggir jalan nawarin kerja sama pasang spanduk di pinggir lapangan latihan.",
      options: [
        { text: "Pasang Spanduk & Bagi Es Teh Gratis (+Rp 130.000, Stamina +8)", cash: 130000, morale: 5, staminaDelta: 8 },
        { text: "Minta Kontrak Eksklusif Lebih Mahal (+Rp 185.000, Moral -3%)", cash: 185000, morale: -3 }
      ]
    },
    {
      title: "Mati Lampu Pas Nobar Liga Champions",
      desc: "Nobar di poskamling mendadak gelap gulita pas menit ke-89 karena token listrik habis dan belum ada yang isi.",
      options: [
        { text: "Patungan Isi Token & Beli Kacang Rebus (-Rp 45.000, Moral +10%)", cash: -45000, morale: 10 },
        { text: "Bubar Tidur Lebih Awal (Stamina +10, Moral -4%)", cash: 0, morale: -4, staminaDelta: 10 }
      ]
    },
    {
      title: "Sepatu Bola Kiper Jebol Menganga",
      desc: "Sepatu kesayangan Bang Udin sobek bagian depannya pas latihan menendang gawang, bunyinya kayak mulut buaya.",
      options: [
        { text: "Belikan Sepatu Baru di Pasar (-Rp 110.000, Skill +0.07, Moral +6%)", cash: -110000, morale: 6, skillDelta: 0.07 },
        { text: "Bawa ke Tukang Sol Sepatu Keliling (-Rp 25.000, Moral +2%)", cash: -25000, morale: 2 }
      ]
    },
    {
      title: "Razia Knalpot Brong Lewat Depan Lapangan",
      desc: "Pak Polisi patroli lewat depan lapangan, beberapa pemain yang motornya berisik langsung panik ngumpetin motor di kebun singkong.",
      options: [
        { text: "Bantu Ngumpetin Motor Sambil Pemanasan (Moral +8%, Stamina -4)", cash: 0, morale: 8, staminaDelta: -4 },
        { text: "Patungan Beli Knalpot Standar Bekas (-Rp 85.000, Moral +5%)", cash: -85000, morale: 5 }
      ]
    },
    {
      title: "Bola Nyangkut di Pohon Mangga",
      desc: "Tendangan keras saat latihan nyangkut di dahan paling atas pohon mangga milik Bu RT, persis di samping mangga matang!",
      options: [
        { text: "Panjat Pelan & Izin Bu RT (Moral +6%, Stamina -3)", cash: 0, morale: 6, staminaDelta: -3 },
        { text: "Lempar Sandal Sekampung Sampai Turun (Skill +0.05, Stamina -5)", cash: 0, morale: 3, skillDelta: 0.05, staminaDelta: -5 }
      ]
    },
    {
      title: "Ronda Malam & Ketupat Sayur Poskamling",
      desc: "Giliran jaga malam di poskamling dibarengi diskusi taktik tarkam sambil makan ketupat sayur hangat.",
      options: [
        { text: "Bedah Taktik Bareng Warga (-Rp 45.000, Moral +8%, Skill +0.04)", cash: -45000, morale: 8, skillDelta: 0.04 },
        { text: "Begadang Main Domino Sampai Subuh (Moral +5%, Stamina -6)", cash: 0, morale: 5, staminaDelta: -6 }
      ]
    },
    {
      title: "Sponsor Warung Bakmi & Es Jeruk",
      desc: "Pemilik warung bakmi di simpang jalan mau pasang spanduk kecil di pinggir lapangan kalau tim rutin promo.",
      options: [
        { text: "Pasang Spanduk & Traktir Warga (+Rp 120.000, Moral +4%)", cash: 120000, morale: 4 },
        { text: "Minta Diskon Mie Ayam Skuad (Stamina +10, Moral +5%)", cash: 0, morale: 5, staminaDelta: 10 }
      ]
    },
    {
      title: "Lampu Penerang Lapangan Kedip-Kedip",
      desc: "Kabel lampu sorot darurat di pinggir lapangan sempat korslet ringan pas sesi latihan sore.",
      options: [
        { text: "Panggil Tukang Listrik Kampung (-Rp 65.000, Moral +6%)", cash: -65000, morale: 6 },
        { text: "Latihan Refleks Dalam Cahaya Remang (Skill +0.07, Stamina -5)", cash: 0, morale: 2, skillDelta: 0.07, staminaDelta: -5 }
      ]
    },
    {
      title: "Tamu Dadakan Mantan Pemain Tarkam",
      desc: "Bang Udin, legenda tarkam kecamatan yang sekarang jualan tahu gejrot, mampir kasih tips eksekusi bola mati.",
      options: [
        { text: "Beli Tahu Gejrot Sepiring Tiap Anak (-Rp 55.000, Skill +0.07, Moral +5%)", cash: -55000, morale: 5, skillDelta: 0.07 },
        { text: "Dengerin Wejangan Gratis Aja (Moral +6%, Skill +0.03)", cash: 0, morale: 6, skillDelta: 0.03 }
      ]
    },
    {
      title: "Lomba Bakar Jagung & Sate Usus",
      desc: "Pemuda gang ngadain bakar-bakar jagung dan sate usus di halaman balai warga menjelang akhir pekan.",
      options: [
        { text: "Patungan Kas Buat Pesta Kecil (-Rp 70.000, Moral +12%, Stamina +6)", cash: -70000, morale: 12, staminaDelta: 6 },
        { text: "Fokus Jaga Pola Makan Skuad (Stamina +5, Moral -3%)", cash: 0, morale: -3, staminaDelta: 5 }
      ]
    },
    {
      title: "Banjir Cileuncang di Gang Masuk",
      desc: "Genangan air setinggi mata kaki muncul di gang masuk gara-gara saluran tersumbat daun bambu.",
      options: [
        { text: "Bersihkan Got Bareng Karang Taruna (Moral +9%, Stamina -5)", cash: 0, morale: 9, staminaDelta: -5 },
        { text: "Lewat Jalur Memutar Lewat Kebun (Stamina -4, Moral +2%)", cash: 0, morale: 2, staminaDelta: -4 }
      ]
    },
    {
      title: "Kuis Tebak Skor Warga di Warung",
      desc: "Warga bikin tebak-tebakan skor laga RW berikutnya dengan taruhan recehan buat kas tim.",
      options: [
        { text: "Ikut Ramein & Masukkan Kas (+Rp 110.000, Moral +4%)", cash: 110000, morale: 4 },
        { text: "Bikin Janji Main Ngotot Biar Menang (Moral +9%)", cash: 0, morale: 9 }
      ]
    },
    {
      title: "Rompi Latihan Sobek Kena Pagar Kawat",
      desc: "Beberapa rompi latihan warna-warni robek pas pemain nyelonong lewat pagar kawat samping lapangan.",
      options: [
        { text: "Jahit Ulang & Beli Tambahan (-Rp 60.000, Moral +5%)", cash: -60000, morale: 5 },
        { text: "Pakai Kaos Polos Sisa Agustusan (Moral +4%, Stamina -2)", cash: 0, morale: 4, staminaDelta: -2 }
      ]
    },
    {
      title: "Sesi Foto Bareng Suporter Cilik",
      desc: "Bocah-bocah SD minta foto bareng pemain sambil bawa kertas gambar jagoan tarkam mereka.",
      options: [
        { text: "Layani Foto & Kasih Semangat (Moral +11%)", cash: 0, morale: 11 },
        { text: "Ajak Tos Massal Sebelum Latihan (Moral +8%, Stamina +4)", cash: 0, morale: 8, staminaDelta: 4 }
      ]
    },
    {
      title: "Jualan Es Dawet Keliling Lewat",
      desc: "Abang es dawet ayu lewat pas pemain lagi istirahat minum setelah drill lari bolak-balik.",
      options: [
        { text: "Traktir Semangkuk Seorang (-Rp 65.000, Stamina +10, Moral +5%)", cash: -65000, morale: 5, staminaDelta: 10 },
        { text: "Cukup Air Putih Galon Aja (Moral +1%, Stamina +3)", cash: 0, morale: 1, staminaDelta: 3 }
      ]
    },
    {
      title: "Perselisihan Kecil Soal Giliran Pakai Lapangan",
      desc: "Tim voli RT sebelah juga mau pakai lapangan buat pemanasan sore di jam yang berdekatan.",
      options: [
        { text: "Bagi Jam Pakai Secara Adil (Moral +9%)", cash: 0, morale: 9 },
        { text: "Ajak Adu Penalti 3 Tendangan Buat Penentu (Skill +0.06, Moral +5%, Stamina -4)", cash: 0, morale: 5, skillDelta: 0.06, staminaDelta: -4 }
      ]
    },
    {
      title: "Sumbangan Donatur Perantauan",
      desc: "Warga asli RW yang merantau di kota besar ngirim transferan dadakan buat penyemangat tim kampung.",
      options: [
        { text: "Masukkan Kas & Kabarkan ke Warga (+Rp 180.000, Moral +7%)", cash: 180000, morale: 7 },
        { text: "Pakai Sebagian Buat Perlengkapan Latihan (-Rp 50.000, Skill +0.06, Moral +6%)", cash: -50000, morale: 6, skillDelta: 0.06 }
      ]
    }
  ];

  let state = null;
  let currentScene = "TITLE"; // "TITLE" | "SETUP" | "GAME"
  let defaultTextSpeedMs = 2000;
  let currentTab = "home";
  let liveMatch = null;
  let matchTimer = null;
  let kickoffResumeTimer = null;
  let animFrameId = null;
  let endPitchAnimId = null;
  let toastTimeout = null;
  let loadingTimeout = null;
  let selectedSubOutId = null;
  let wasMatchRunningBeforeSettings = false;

  // =========================================================================
  // MESIN AUDIO KERAS (SFX + BGM) VIA WEB AUDIO API — TARWE FOOTBALL MANAGER
  // =========================================================================
  const AUDIO_PREF_KEY = "tarwe_fm_audio_prefs_v1";
  let audioPrefs = { muted: false, sfxBoost: 2.2, bgmGain: 1.1 };
  try {
    const rawPref = localStorage.getItem(AUDIO_PREF_KEY);
    if (rawPref) {
      const p = JSON.parse(rawPref);
      if (typeof p.muted === "boolean") audioPrefs.muted = p.muted;
      if (typeof p.sfxBoost === "number") audioPrefs.sfxBoost = p.sfxBoost;
      if (typeof p.bgmGain === "number") audioPrefs.bgmGain = p.bgmGain;
    }
  } catch (e) {}

  let audioCtx = null;
  let masterGain = null;
  let compressor = null;
  let sfxBus = null;
  let bgmBus = null;
  let bgmLoopTimer = null;
  let bgmStepIndex = 0;

  function saveAudioPrefs() {
    try {
      localStorage.setItem(AUDIO_PREF_KEY, JSON.stringify(audioPrefs));
    } catch (e) {}
  }

  function ensureAudioContext() {
    if (audioPrefs.muted) return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();

      compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-11, audioCtx.currentTime);
      compressor.knee.setValueAtTime(12, audioCtx.currentTime);
      compressor.ratio.setValueAtTime(9, audioCtx.currentTime);
      compressor.attack.setValueAtTime(0.002, audioCtx.currentTime);
      compressor.release.setValueAtTime(0.16, audioCtx.currentTime);

      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(1.75, audioCtx.currentTime);

      sfxBus = audioCtx.createGain();
      sfxBus.gain.setValueAtTime(audioPrefs.sfxBoost, audioCtx.currentTime);

      bgmBus = audioCtx.createGain();
      bgmBus.gain.setValueAtTime(audioPrefs.bgmGain, audioCtx.currentTime);

      sfxBus.connect(compressor);
      bgmBus.connect(compressor);
      compressor.connect(masterGain);
      masterGain.connect(audioCtx.destination);
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    if (sfxBus) sfxBus.gain.setValueAtTime(audioPrefs.sfxBoost, audioCtx.currentTime);
    if (bgmBus) bgmBus.gain.setValueAtTime(audioPrefs.bgmGain, audioCtx.currentTime);

    startBgmLoop();
    return audioCtx;
  }

  function playTone(freq, endFreq, duration, type = "triangle", gainPeak = 0.9, bus = "sfx", delay = 0) {
    const ctx = ensureAudioContext();
    if (!ctx || audioPrefs.muted) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.012, duration * 0.2));
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(bus === "bgm" ? bgmBus : sfxBus);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNoiseBurst(duration = 0.14, filterFreq = 1500, gainPeak = 0.95, delay = 0) {
    const ctx = ensureAudioContext();
    if (!ctx || audioPrefs.muted) return;

    const sampleRate = ctx.sampleRate;
    const frameCount = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = ctx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (frameCount * 0.45));
    }

    const srcNode = ctx.createBufferSource();
    srcNode.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, ctx.currentTime + delay);
    filter.Q.setValueAtTime(2.0, ctx.currentTime + delay);

    const env = ctx.createGain();
    const now = ctx.currentTime + delay;
    env.gain.setValueAtTime(gainPeak, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + duration);

    srcNode.connect(filter);
    filter.connect(env);
    env.connect(sfxBus);

    srcNode.start(now);
    srcNode.stop(now + duration + 0.02);
  }

  const SFX = {
    click() {
      playTone(580, 880, 0.07, "square", 0.65, "sfx", 0);
    },
    whistle(longBlow = false) {
      const dur = longBlow ? 0.55 : 0.26;
      playTone(2820, 3020, dur, "sine", 1.0, "sfx", 0);
      playTone(2860, 3060, dur, "triangle", 0.6, "sfx", 0);
      if (longBlow) {
        playTone(2800, 2980, 0.38, "sine", 1.0, "sfx", 0.6);
      }
    },
    goal() {
      playTone(440, 440, 0.14, "sawtooth", 1.0, "sfx", 0);
      playTone(554.37, 554.37, 0.14, "sawtooth", 1.0, "sfx", 0.14);
      playTone(659.25, 659.25, 0.18, "sawtooth", 1.0, "sfx", 0.28);
      playTone(880, 1046.5, 0.45, "square", 1.0, "sfx", 0.46);
      playNoiseBurst(0.58, 1850, 0.9, 0.05);
    },
    concede() {
      playTone(310, 140, 0.36, "sawtooth", 0.95, "sfx", 0);
      playTone(220, 105, 0.42, "triangle", 0.85, "sfx", 0.12);
    },
    card(isRed = false) {
      playTone(isRed ? 760 : 640, isRed ? 380 : 520, 0.22, "sawtooth", 0.95, "sfx", 0);
      if (isRed) playTone(490, 230, 0.26, "square", 0.9, "sfx", 0.18);
    },
    upgrade() {
      playTone(523.25, 523.25, 0.09, "triangle", 0.9, "sfx", 0);
      playTone(659.25, 659.25, 0.09, "triangle", 0.9, "sfx", 0.09);
      playTone(783.99, 1046.5, 0.24, "triangle", 1.0, "sfx", 0.18);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, n * 1.01, idx === notes.length - 1 ? 0.52 : 0.15, "square", 1.0, "sfx", idx * 0.15);
      });
      playNoiseBurst(0.65, 2100, 0.9, 0.1);
    }
  };

  const BGM_BASS_PATTERN = [130.81, 0, 130.81, 155.56, 174.61, 0, 196.0, 174.61];
  const BGM_LEAD_PATTERN = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 783.99];

  function startBgmLoop() {
    if (bgmLoopTimer || audioPrefs.muted) return;
    bgmLoopTimer = setInterval(() => {
      if (audioPrefs.muted || !audioCtx || audioCtx.state !== "running") return;
      const step = bgmStepIndex % BGM_BASS_PATTERN.length;
      const bassNote = BGM_BASS_PATTERN[step];
      const leadNote = BGM_LEAD_PATTERN[step];
      const inMatch = Boolean(liveMatch && !liveMatch.paused);
      const volScale = inMatch ? 1.2 : 0.8;

      if (bassNote > 0) {
        playTone(bassNote, bassNote * 0.98, 0.24, "triangle", 0.6 * volScale, "bgm", 0);
      }
      if (step % 2 === 0 && leadNote > 0) {
        playTone(leadNote, leadNote, 0.18, "sine", 0.32 * volScale, "bgm", 0.04);
      }
      if (step % 2 === 1) {
        playTone(110, 52, 0.12, "sine", 0.5 * volScale, "bgm", 0);
      }
      bgmStepIndex++;
    }, 340);
  }

  function toggleMuteAudio() {
    audioPrefs.muted = !audioPrefs.muted;
    saveAudioPrefs();
    if (!audioPrefs.muted) {
      ensureAudioContext();
      SFX.click();
      showToast("Suara KERAS (SFX + BGM) AKTIF!");
    } else {
      if (bgmBus && audioCtx) bgmBus.gain.setValueAtTime(0, audioCtx.currentTime);
      if (sfxBus && audioCtx) sfxBus.gain.setValueAtTime(0, audioCtx.currentTime);
      showToast("Suara dimatikan");
    }
  }

  function injectAudioStylesAndControls() {
    if (!window._tarweAudioPointerBound) {
      window._tarweAudioPointerBound = true;
      document.addEventListener("pointerdown", () => {
        ensureAudioContext();
      }, { passive: true });
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toastBanner");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.classList.add("hidden");
    }, 2400);
  }

  function formatRp(num) {
    const sign = num < 0 ? "-" : "";
    return sign + "Rp " + Math.abs(num).toLocaleString("id-ID");
  }

  function getTickMs() {
    if (!state || !state.textSpeedMs) return 2000;
    return Math.max(1000, Math.min(3000, Number(state.textSpeedMs)));
  }

  function getAvgStarterStamina() {
    const xi = getStartingEleven();
    if (!xi.length) return 75;
    return Math.round(xi.reduce((sum, p) => sum + p.stamina, 0) / xi.length);
  }

  function getBaseSquadOverall() {
    if (!state || !state.players || !state.players.length) return 66.5;
    const xi = getStartingEleven();
    const avg = xi.reduce((sum, p) => sum + Number(p.skill || 66), 0) / xi.length;
    return Number(avg.toFixed(1));
  }

  function getRivalRating(rivalId) {
    if (!rivalId) return 66.0;
    if (state && state.rivalRatings && typeof state.rivalRatings[rivalId] === "number") {
      return Number(state.rivalRatings[rivalId].toFixed(1));
    }
    const r = RIVALS.find((x) => x.id === rivalId);
    return r ? Number(r.rating.toFixed(1)) : 66.0;
  }

  function initRivalRatings() {
    const map = {};
    RIVALS.forEach((r) => {
      map[r.id] = Number(r.rating.toFixed(1));
    });
    return map;
  }

  function applyMonthlyOverallFluctuation() {
    if (!state) return [];
    const changesSummary = [];

    const userPitchBonus = (state.facilities ? state.facilities.pitch : 1) * 0.05;
    const userMoraleFactor = state.morale >= 70 ? 0.08 : state.morale < 45 ? -0.14 : -0.02;
    const userRandom = (Math.random() - 0.42) * 0.24;
    const userDelta = Number((userPitchBonus + userMoraleFactor + userRandom).toFixed(2));

    state.players.forEach((p) => {
      if (p.wage === 0) {
        p.skill = Number(Math.max(60.0, Math.min(85.0, (p.skill || 66) + userDelta)).toFixed(2));
      }
    });
    changesSummary.push({
      shortName: state.userShortRw,
      isUser: true,
      newOvr: getBaseSquadOverall(),
      delta: userDelta
    });

    if (!state.rivalRatings) state.rivalRatings = initRivalRatings();
    RIVALS.forEach((r) => {
      const cur = getRivalRating(r.id);
      const shift = Number(((Math.random() - 0.45) * 0.46).toFixed(2));
      const updated = Number(Math.max(63.5, Math.min(72.5, cur + shift)).toFixed(1));
      const actualDelta = Number((updated - cur).toFixed(2));
      state.rivalRatings[r.id] = updated;
      changesSummary.push({
        shortName: r.shortName,
        isUser: false,
        newOvr: updated,
        delta: actualDelta
      });
    });

    return changesSummary;
  }

  function evaluateTacticCondition(tacKey) {
    const tac = TACTICS[tacKey] || TACTICS.POSSESSION;
    const morale = state ? state.morale : 75;
    const avgStam = getAvgStarterStamina();

    const lowMorale = morale < tac.minMorale;
    const lowStamina = avgStam < tac.minStamina;

    let penalty = 0;
    let warnings = [];

    if (lowMorale && lowStamina) {
      penalty = -10;
      warnings.push(`Moral (${morale}% < ${tac.minMorale}%) & Stamina (${avgStam}% < ${tac.minStamina}%) kurang!`);
    } else if (lowMorale) {
      penalty = -6;
      warnings.push(`Moral tim (${morale}%) di bawah syarat ${tac.short} (${tac.minMorale}%) — eksekusi sering ragu!`);
    } else if (lowStamina) {
      penalty = -6;
      warnings.push(`Stamina inti (${avgStam}%) di bawah syarat ${tac.short} (${tac.minStamina}%) — pemain cepat ngos-ngosan!`);
    }

    return {
      ok: !lowMorale && !lowStamina,
      penalty,
      morale,
      avgStam,
      warningText: warnings.join(" ")
    };
  }

  function evaluateTacticMatchup(userTacKey, oppTacKey) {
    const uTac = TACTICS[userTacKey] || TACTICS.POSSESSION;
    const oTac = TACTICS[oppTacKey] || TACTICS.POSSESSION;
    const cond = evaluateTacticCondition(userTacKey);

    let baseBonus = 0;
    let matchupLabel = `Duel Taktik Seimbang (${uTac.short} vs ${oTac.short})`;

    if (uTac.counters === oTac.id) {
      baseBonus = 9;
      matchupLabel = `COUNTER BERHASIL! ${uTac.short} membongkar ${oTac.short} lawan (+9)`;
    } else if (uTac.counteredBy === oTac.id) {
      baseBonus = -8;
      matchupLabel = `TERKENA COUNTER! ${uTac.short} kewalahan hadapi ${oTac.short} lawan (-8)`;
    }

    const totalBonus = baseBonus + cond.penalty;
    let summary = matchupLabel;
    if (!cond.ok) {
      summary += ` • ${cond.warningText} (${cond.penalty} Penalti)`;
    } else if (totalBonus !== 0) {
      summary += ` • Kondisi Moral ${cond.morale}% & Stamina ${cond.avgStam}% prima`;
    }

    return {
      status: cond.penalty < 0 ? "STRAINED" : totalBonus > 0 ? "COUNTER_WIN" : totalBonus < 0 ? "COUNTER_LOSE" : "NEUTRAL",
      bonus: totalBonus,
      cond,
      label: summary
    };
  }

  function playActivityLoading(activityType, onComplete) {
    const overlay = document.getElementById("activityLoadingOverlay");
    if (!overlay) {
      onComplete();
      return;
    }

    const configs = {
      drink: {
        themeClass: "act-theme-drink",
        badge: "LOGISTIK STAMINA",
        stageHtml: `
          <div class="vector-stage">
            <svg class="vector-svg" viewBox="0 0 120 92" xmlns="http://www.w3.org/2000/svg">
              <rect x="20" y="42" width="44" height="36" rx="4" fill="#38bdf8" stroke="#0f172a" stroke-width="3"/>
              <rect x="20" y="42" width="44" height="10" rx="2" fill="#0284c7" stroke="#0f172a" stroke-width="3"/>
              <line x1="42" y1="42" x2="42" y2="78" stroke="#0f172a" stroke-width="2.5"/>
              <polygon points="74,40 100,40 96,78 78,78" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
              <polygon class="vec-water-wave" points="76,54 98,54 95,76 79,76" fill="#0ea5e9"/>
              <line x1="72" y1="40" x2="102" y2="40" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
              <path class="vec-drop-1" d="M84 12 C84 12 78 21 78 25 A6 6 0 0 0 90 25 C90 21 84 12 84 12 Z" fill="#0284c7" stroke="#0f172a" stroke-width="2.5"/>
              <path class="vec-drop-2" d="M97 18 C97 18 93 24 93 27 A4 4 0 0 0 101 27 C101 24 97 18 97 18 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>
            </svg>
          </div>
        `,
        title: "Membagikan Air Dus",
        sub: "Stamina seluruh pemain dipulihkan +15 di pinggir lapangan"
      },
      train: {
        themeClass: "act-theme-drink",
        badge: "LATIHAN TAKTIK & FISIK",
        stageHtml: `
          <div class="vector-stage">
            <svg class="vector-svg" viewBox="0 0 120 92" xmlns="http://www.w3.org/2000/svg">
              <polygon points="34,68 46,34 58,68" fill="#f97316" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
              <rect x="30" y="68" width="32" height="6" rx="2" fill="#ea580c" stroke="#0f172a" stroke-width="2.5"/>
              <circle class="vec-cup-rock" cx="82" cy="54" r="15" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
              <polygon points="82,45 89,50 86,59 78,59 75,50" fill="#0f172a"/>
              <polygon class="vec-star-pulse" points="62,22 65,28 72,28 66,32 68,39 62,35 56,39 58,32 52,28 59,28" fill="#fde047" stroke="#0f172a" stroke-width="2"/>
            </svg>
          </div>
        `,
        title: "Latihan Sore Skuad RW",
        sub: "Drill passing & fisik ringan meningkatkan overall tim secara bertahap"
      },
      massage: {
        themeClass: "act-theme-massage",
        badge: "TERAPI TUKANG URUT",
        stageHtml: `
          <div class="vector-stage">
            <svg class="vector-svg" viewBox="0 0 120 92" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 58 L64 58 L78 44 L94 52 L76 74 L24 74 Z" fill="#fdba74" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
              <rect x="56" y="54" width="14" height="20" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
              <g class="vec-hand-press">
                <rect x="44" y="20" width="32" height="18" rx="9" fill="#fbbf24" stroke="#0f172a" stroke-width="3"/>
                <line x1="52" y1="30" x2="52" y2="38" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="60" y1="30" x2="60" y2="38" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="68" y1="30" x2="68" y2="38" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
              </g>
              <polygon class="vec-pain-spark" points="88,22 91,29 98,32 91,35 88,42 85,35 78,32 85,29" fill="#10b981" stroke="#0f172a" stroke-width="2"/>
            </svg>
          </div>
        `,
        title: "Terapi Urut & Pijat",
        sub: "Tukang urut kampung menyembuhkan pemain yang keseleo"
      },
      kopi: {
        themeClass: "act-theme-kopi",
        badge: "KEKOMPAKAN WARGA",
        stageHtml: `
          <div class="vector-stage">
            <svg class="vector-svg" viewBox="0 0 120 92" xmlns="http://www.w3.org/2000/svg">
              <path class="vec-steam-1" d="M48 34 Q43 26 48 18" fill="none" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round"/>
              <path class="vec-steam-2" d="M66 34 Q71 26 66 18" fill="none" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round"/>
              <g class="vec-cup-rock">
                <path d="M80 46 H90 A8 8 0 0 1 90 62 H80" fill="none" stroke="#0f172a" stroke-width="3.5"/>
                <path d="M36 42 H80 V64 A16 16 0 0 1 64 80 H52 A16 16 0 0 1 36 64 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
                <rect x="38" y="48" width="40" height="8" fill="#78350f"/>
              </g>
              <rect x="28" y="80" width="60" height="6" rx="3" fill="#f97316" stroke="#0f172a" stroke-width="2.5"/>
            </svg>
          </div>
        `,
        title: "Ngopi Bareng Warga",
        sub: "Moral & kekompakan skuad RW naik +12% di poskamling"
      },
      event: {
        themeClass: "act-theme-event",
        badge: "KABAR KAMPUNG",
        stageHtml: `
          <div class="vector-stage">
            <svg class="vector-svg" viewBox="0 0 120 92" xmlns="http://www.w3.org/2000/svg">
              <circle class="vec-star-pulse" cx="26" cy="28" r="5" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
              <circle class="vec-star-pulse" cx="94" cy="64" r="5" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>
              <g class="vec-dice-spin">
                <rect x="38" y="24" width="44" height="44" rx="10" fill="#a855f7" stroke="#0f172a" stroke-width="3.5"/>
                <circle cx="50" cy="36" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                <circle cx="70" cy="36" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                <circle cx="60" cy="46" r="4.5" fill="#fde047" stroke="#0f172a" stroke-width="1.5"/>
                <circle cx="50" cy="56" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                <circle cx="70" cy="56" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
              </g>
            </svg>
          </div>
        `,
        title: "Cek Situasi Kampung",
        sub: "Memantau dinamika warga & kabar terbaru sekitar RW"
      }
    };

    const cfg = configs[activityType] || configs.event;
    overlay.className = "activity-loading-overlay";
    overlay.innerHTML = `
      <div class="activity-popup-card ${cfg.themeClass}">
        ${cfg.stageHtml}
        <div class="loading-badge">${cfg.badge}</div>
        <div class="loading-title">${cfg.title}</div>
        <div class="loading-sub">${cfg.sub}</div>
        <div class="loading-bar-track">
          <div class="loading-bar-fill"></div>
        </div>
      </div>
    `;
    overlay.classList.remove("hidden");

    if (loadingTimeout) clearTimeout(loadingTimeout);
    loadingTimeout = setTimeout(() => {
      overlay.classList.add("hidden");
      overlay.innerHTML = "";
      onComplete();
    }, 950);
  }

  const JERSEY_MODELS = [
    { id: "vertical", label: "Garis Vertikal" },
    { id: "hoops", label: "Belang Horizontal" },
    { id: "sash", label: "Selempang Diagonal" },
    { id: "chest", label: "Blok Dada" },
    { id: "solid", label: "Polos Klasik" }
  ];

  const JERSEY_COLORS = [
    { name: "Merah Merdeka", hex: "#dc2626" },
    { name: "Putih Bersih", hex: "#f8fafc" },
    { name: "Biru Persib", hex: "#2563eb" },
    { name: "Hijau Persebaya", hex: "#16a34a" },
    { name: "Kuning Emas", hex: "#eab308" },
    { name: "Oranye Persija", hex: "#ea580c" },
    { name: "Hitam Garang", hex: "#1e293b" },
    { name: "Ungu Sultan", hex: "#7c3aed" },
    { name: "Biru Langit", hex: "#0284c7" },
    { name: "Pink Menyala", hex: "#db2777" }
  ];

  function renderJerseySvg(kit, badgeNum) {
    const p = kit.primary || "#dc2626";
    const s = kit.secondary || "#ffffff";
    const c = kit.collar || "#fde047";
    const clipId = `kitClip_${String(badgeNum || "rw").replace(/[^a-zA-Z0-9_-]/g, "_")}_${Math.random().toString(36).slice(2, 7)}`;
    let pattern = "";
    if (kit.stripe === "vertical") {
      pattern = `
        <rect x="34" y="20" width="9" height="68" fill="${s}" opacity="0.92"/>
        <rect x="57" y="20" width="9" height="68" fill="${s}" opacity="0.92"/>
      `;
    } else if (kit.stripe === "hoops") {
      pattern = `
        <rect x="24" y="36" width="52" height="9" fill="${s}" opacity="0.92"/>
        <rect x="24" y="56" width="52" height="9" fill="${s}" opacity="0.92"/>
      `;
    } else if (kit.stripe === "chest") {
      pattern = `
        <rect x="24" y="32" width="52" height="22" fill="${s}" opacity="0.92"/>
      `;
    } else if (kit.stripe === "solid") {
      pattern = `
        <rect x="25" y="18" width="6" height="70" fill="${s}" opacity="0.85"/>
        <rect x="69" y="18" width="6" height="70" fill="${s}" opacity="0.85"/>
      `;
    } else {
      pattern = `
        <polygon points="24,24 38,20 76,76 62,88" fill="${s}" opacity="0.92"/>
      `;
    }

    return `
      <svg class="jersey-svg" viewBox="0 0 100 96" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="${clipId}">
            <path d="M28 16 L40 12 Q50 20 60 12 L72 16 L92 32 L81 47 L72 40 L72 88 L28 88 L28 40 L19 47 L8 32 Z"/>
          </clipPath>
        </defs>
        <path d="M28 16 L40 12 Q50 20 60 12 L72 16 L92 32 L81 47 L72 40 L72 88 L28 88 L28 40 L19 47 L8 32 Z"
              fill="${p}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>
        <g clip-path="url(#${clipId})">
          ${pattern}
        </g>
        <path d="M40 12 Q50 22 60 12" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>
      </svg>
    `;
  }

  function renderRwCupTrophySvg() {
    return `
      <svg width="54" height="58" viewBox="0 0 90 96" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
        <path d="M25 22 H14 C10 22 10 38 18 42 L28 46" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M65 22 H76 C80 22 80 38 72 42 L62 46" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M24 14 H66 L61 46 C59 56 52 61 45 61 C38 61 31 56 29 46 Z" fill="#fbbf24" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M31 19 H37 L34 45 H29 Z" fill="#fef08a" opacity="0.85"/>
        <polygon points="45,25 48,32 55,32 49,37 51,44 45,40 39,44 41,37 35,32 42,32" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="40" y="61" width="10" height="14" fill="#d97706" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M31 75 H59 L63 83 H27 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="23" y="83" width="44" height="9" rx="2" fill="#1e293b" stroke="#fde047" stroke-width="2"/>
        <text x="45" y="89.5" text-anchor="middle" fill="#fde047" font-size="6.5" font-weight="900" font-family="sans-serif">RW CUP</text>
      </svg>
    `;
  }

  function saveGame() {
    if (state) localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  }

  function manualSaveGame() {
    if (!state) {
      showToast("Daftarkan tim dulu sebelum Save!");
      return;
    }
    const payload = {
      savedAt: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      data: state
    };
    localStorage.setItem(MANUAL_SAVE_KEY, JSON.stringify(payload));
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    showToast(`Game tersimpan (${state.userShortRw} • ${getStageShortLabel(state.stage)})`);
  }

  function manualLoadGame() {
    const rawManual = localStorage.getItem(MANUAL_SAVE_KEY);
    const rawAuto = localStorage.getItem(SAVE_KEY);
    if (!rawManual && !rawAuto) {
      showToast("Belum ada data simpanan!");
      return false;
    }
    try {
      let loadedState = null;
      let timeLabel = "";
      if (rawManual) {
        const parsed = JSON.parse(rawManual);
        loadedState = parsed.data || parsed;
        timeLabel = parsed.savedAt ? ` (${parsed.savedAt})` : "";
      } else {
        loadedState = JSON.parse(rawAuto);
      }
      if (!loadedState || !loadedState.userTeamName || !loadedState.bracket) {
        showToast("File simpanan tidak valid!");
        return false;
      }
      syncRivalsWithUserRw(loadedState.rwNumber || "");
      if (!loadedState.rivalRatings) loadedState.rivalRatings = initRivalRatings();
      if (typeof loadedState.weeklyTrainedCount !== "number") loadedState.weeklyTrainedCount = 0;
      if (matchTimer) clearInterval(matchTimer);
      if (kickoffResumeTimer) clearTimeout(kickoffResumeTimer);
      if (animFrameId) cancelAnimationFrame(animFrameId);
      closeModal();
      liveMatch = null;
      currentTab = "home";
      state = loadedState;
      currentScene = "GAME";
      saveGame();
      render();
      showToast(`Save dimuat: ${state.userShortRw}${timeLabel}`);
      return true;
    } catch (e) {
      showToast("Gagal memuat data simpanan!");
      return false;
    }
  }

  function generateBonMarketBids(userShortRw) {
    const map = {};
    BON_MARKET.forEach((b) => {
      const rival = RIVALS[Math.floor(Math.random() * RIVALS.length)];
      const rivalOffer = b.wage + (1 + Math.floor(Math.random() * 3)) * 15000;
      map[b.id] = {
        rivalId: rival.id,
        rivalName: rival.shortName,
        rivalOffer,
        lockedByRival: false,
        userHired: false
      };
    });
    return map;
  }

  function loadGame() {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.bracket) return null;
      syncRivalsWithUserRw(parsed.rwNumber || "");
      if (!parsed.textSpeedMs || parsed.textSpeedMs < 1000) parsed.textSpeedMs = 2000;
      if (!TACTICS[parsed.tactic]) parsed.tactic = "POSSESSION";
      if (!parsed.userKit) {
        parsed.userKit = { primary: "#1e293b", secondary: "#16a34a", collar: "#fde047", stripe: "solid" };
      }
      if (!parsed.year) parsed.year = 2027;
      if (!parsed.monthIdx && parsed.monthIdx !== 0) parsed.monthIdx = 0;
      if (!parsed.weekInMonth) parsed.weekInMonth = 1;
      if (!parsed.facilities) parsed.facilities = { pitch: 1, sponsor: 1, poskamling: 1 };
      if (!parsed.trophies) parsed.trophies = [];
      if (!parsed.rivalRatings) parsed.rivalRatings = initRivalRatings();
      if (typeof parsed.weeklyTrainedCount !== "number") parsed.weeklyTrainedCount = 0;
      if (!parsed.bonBids) parsed.bonBids = generateBonMarketBids(parsed.userShortRw);
      if (!parsed.friendlyOppId || !RIVALS.some((r) => r.id === parsed.friendlyOppId)) {
        parsed.friendlyOppId = RIVALS[1].id;
      }
      if (!Array.isArray(parsed.topScorers)) parsed.topScorers = [];
      if (!Array.isArray(parsed.topAssists)) parsed.topAssists = [];
      if (!Array.isArray(parsed.dynamicFeedPosts)) parsed.dynamicFeedPosts = [];
      if (parsed.players && !parsed.players.some((p) => typeof p.isStarter === "boolean")) {
        parsed.players.forEach((p, i) => {
          p.isStarter = i < 11;
        });
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function getStageShortLabel(stage) {
    if (stage === "PLAYOFF") return "Play-Off";
    if (stage === "QF") return "1/4 Final";
    if (stage === "SF") return "Semi Final";
    if (stage === "FINAL") return "Final";
    return "Selesai";
  }

  function getStageFullLabel(stage) {
    if (stage === "PLAYOFF") return "Babak Play-Off (Perebutan Tiket 1/4 Final)";
    if (stage === "QF") return "Babak 1/4 Final (Perempat Final)";
    if (stage === "SF") return "Babak Semi Final";
    if (stage === "FINAL") return "Partai Puncak FINAL RW Cup";
    return "Turnamen RW Cup Selesai";
  }

  function buildTournamentBracket(userTeamObj) {
    const getRivalRef = (idx) => {
      const r = RIVALS[idx] || RIVALS[0];
      return { id: r.id, shortName: r.shortName, name: r.name, isUser: false };
    };

    return {
      playoff: {
        id: "PO",
        label: "Play-Off",
        home: userTeamObj,
        away: getRivalRef(7),
        played: false,
        homeScore: 0,
        awayScore: 0,
        penNote: "",
        winner: null
      },
      qf: [
        {
          id: "QF1",
          label: "1/4 Final 1",
          side: "LEFT",
          home: getRivalRef(0),
          away: null,
          played: false,
          homeScore: 0,
          awayScore: 0,
          penNote: "",
          winner: null
        },
        {
          id: "QF2",
          label: "1/4 Final 2",
          side: "LEFT",
          home: getRivalRef(3),
          away: getRivalRef(4),
          played: false,
          homeScore: 0,
          awayScore: 0,
          penNote: "",
          winner: null
        },
        {
          id: "QF3",
          label: "1/4 Final 3",
          side: "RIGHT",
          home: getRivalRef(5),
          away: getRivalRef(6),
          played: false,
          homeScore: 0,
          awayScore: 0,
          penNote: "",
          winner: null
        },
        {
          id: "QF4",
          label: "1/4 Final 4",
          side: "RIGHT",
          home: getRivalRef(1),
          away: getRivalRef(2),
          played: false,
          homeScore: 0,
          awayScore: 0,
          penNote: "",
          winner: null
        }
      ],
      sf: [
        {
          id: "SF1",
          label: "Semi Final 1",
          side: "LEFT",
          home: null,
          away: null,
          played: false,
          homeScore: 0,
          awayScore: 0,
          penNote: "",
          winner: null
        },
        {
          id: "SF2",
          label: "Semi Final 2",
          side: "RIGHT",
          home: null,
          away: null,
          played: false,
          homeScore: 0,
          awayScore: 0,
          penNote: "",
          winner: null
        }
      ],
      final: {
        id: "FINAL",
        label: "Final RW Cup",
        home: null,
        away: null,
        played: false,
        homeScore: 0,
        awayScore: 0,
        penNote: "",
        winner: null
      },
      champion: null
    };
  }

  function createNewState(managerName, rwNumber, villageName, customKit) {
    const hasRw = Boolean(rwNumber && String(rwNumber).trim() !== "");
    const parsedNum = hasRw ? Math.max(1, Math.min(9, Number(rwNumber))) : null;
    const cleanRw = parsedNum ? String(parsedNum).padStart(2, "0") : "";
    syncRivalsWithUserRw(cleanRw);

    const userShortRw = cleanRw ? `RW ${cleanRw}` : villageName;
    const userTeamName = cleanRw ? `${userShortRw} (${villageName})` : villageName;
    const userTeamObj = { id: "user", shortName: userShortRw, name: userTeamName, isUser: true };

    const kit = customKit || { primary: "#1e293b", secondary: "#16a34a", collar: "#fde047", stripe: "solid" };

    return {
      managerName,
      rwNumber: cleanRw,
      userShortRw,
      userTeamName,
      userKit: kit,
      cash: 500000,
      morale: 78,
      year: 2027,
      monthIdx: 6,
      weekInMonth: 1,
      facilities: { pitch: 1, sponsor: 1, poskamling: 1 },
      trophies: [],
      rivalRatings: initRivalRatings(),
      weeklyTrainedCount: 0,
      bonBids: generateBonMarketBids(userShortRw),
      dynamicFeedPosts: [],
      friendlyOppId: RIVALS[1].id,
      showChampCelebration: false,
      lastChampQuote: "",
      stage: "PRESEASON",
      eliminated: false,
      eliminatedStage: "",
      tactic: "POSSESSION",
      textSpeedMs: 2000,
      players: JSON.parse(JSON.stringify(INITIAL_PLAYERS)),
      bracket: buildTournamentBracket(userTeamObj),
      topScorers: [],
      topAssists: [],
      finished: false
    };
  }

  function recordGoalStat(playerName, teamShort, goalsDelta, assistsDelta) {
    if (!state || !playerName) return;
    if (goalsDelta > 0) {
      let row = state.topScorers.find((x) => x.name === playerName && x.team === teamShort);
      if (!row) {
        row = { name: playerName, team: teamShort, count: 0 };
        state.topScorers.push(row);
      }
      row.count += goalsDelta;
    }
    if (assistsDelta > 0) {
      let rowA = state.topAssists.find((x) => x.name === playerName && x.team === teamShort);
      if (!rowA) {
        rowA = { name: playerName, team: teamShort, count: 0 };
        state.topAssists.push(rowA);
      }
      rowA.count += assistsDelta;
    }
  }

  function simulateAiKnockoutMatch(matchSlot) {
    if (!matchSlot || matchSlot.played || !matchSlot.home || !matchSlot.away) return null;
    const homeRival = RIVALS.find((r) => r.id === matchSlot.home.id);
    const awayRival = RIVALS.find((r) => r.id === matchSlot.away.id);
    const hRtg = homeRival ? getRivalRating(homeRival.id) : 66.5;
    const aRtg = awayRival ? getRivalRating(awayRival.id) : 66.5;

    const diff = (hRtg - aRtg) * 0.14;
    let homeGoals = Math.max(0, Math.min(4, Math.round(Math.random() * 2.2 + diff)));
    let awayGoals = Math.max(0, Math.min(4, Math.round(Math.random() * 2.0 - diff)));

    let penNote = "";
    let winner = null;
    if (homeGoals > awayGoals) {
      winner = matchSlot.home;
    } else if (awayGoals > homeGoals) {
      winner = matchSlot.away;
    } else {
      const homePen = Math.random() < 0.5;
      winner = homePen ? matchSlot.home : matchSlot.away;
      penNote = homePen ? "(P 4-3)" : "(P 3-4)";
    }

    matchSlot.played = true;
    matchSlot.homeScore = homeGoals;
    matchSlot.awayScore = awayGoals;
    matchSlot.penNote = penNote;
    matchSlot.winner = winner;

    if (homeRival) {
      for (let i = 0; i < homeGoals; i++) {
        const scorer = homeRival.roster[Math.floor(Math.random() * homeRival.roster.length)];
        recordGoalStat(scorer, homeRival.shortName, 1, 0);
        if (Math.random() < 0.72) {
          const assister = homeRival.roster[Math.floor(Math.random() * homeRival.roster.length)];
          recordGoalStat(assister, homeRival.shortName, 0, 1);
        }
      }
    }

    if (awayRival) {
      for (let i = 0; i < awayGoals; i++) {
        const scorer = awayRival.roster[Math.floor(Math.random() * awayRival.roster.length)];
        recordGoalStat(scorer, awayRival.shortName, 1, 0);
        if (Math.random() < 0.72) {
          const assister = awayRival.roster[Math.floor(Math.random() * awayRival.roster.length)];
          recordGoalStat(assister, awayRival.shortName, 0, 1);
        }
      }
    }

    return matchSlot;
  }

  function getUserCurrentMatchSlot() {
    if (!state || state.finished || state.eliminated) return null;
    const b = state.bracket;
    if (state.stage === "PLAYOFF" && !b.playoff.played) return b.playoff;
    if (state.stage === "QF") {
      return b.qf.find((m) => !m.played && ((m.home && m.home.isUser) || (m.away && m.away.isUser))) || null;
    }
    if (state.stage === "SF") {
      return b.sf.find((m) => !m.played && ((m.home && m.home.isUser) || (m.away && m.away.isUser))) || null;
    }
    if (state.stage === "FINAL" && !b.final.played) {
      return b.final;
    }
    return null;
  }

  function getOpponentFromSlot(slot) {
    if (!slot) return null;
    const oppRef = slot.home && slot.home.isUser ? slot.away : slot.home;
    if (!oppRef) return null;
    return RIVALS.find((r) => r.id === oppRef.id) || RIVALS[0];
  }

  function advanceKnockoutBracketAfterUserMatch(slot, userWon, userGoals, oppGoals, penNote) {
    const b = state.bracket;
    const userRef = slot.home && slot.home.isUser ? slot.home : slot.away;
    const oppRef = slot.home && slot.home.isUser ? slot.away : slot.home;

    slot.played = true;
    if (slot.home && slot.home.isUser) {
      slot.homeScore = userGoals;
      slot.awayScore = oppGoals;
    } else {
      slot.homeScore = oppGoals;
      slot.awayScore = userGoals;
    }
    slot.penNote = penNote || "";
    slot.winner = userWon ? userRef : oppRef;

    const logsOut = [];

    if (state.stage === "PLAYOFF") {
      b.qf[0].away = slot.winner;
      if (userWon) {
        state.stage = "QF";
      } else {
        state.eliminated = true;
        state.eliminatedStage = state.stage;
        b.qf.forEach((m) => {
          const res = simulateAiKnockoutMatch(m);
          if (res) logsOut.push(`${res.label}: ${res.home.shortName} ${res.homeScore}-${res.awayScore} ${res.penNote} ${res.away.shortName}`);
        });
        b.sf[0].home = b.qf[0].winner;
        b.sf[0].away = b.qf[1].winner;
        b.sf[1].home = b.qf[2].winner;
        b.sf[1].away = b.qf[3].winner;
        b.sf.forEach((m) => {
          const res = simulateAiKnockoutMatch(m);
          if (res) logsOut.push(`${res.label}: ${res.home.shortName} ${res.homeScore}-${res.awayScore} ${res.penNote} ${res.away.shortName}`);
        });
        b.final.home = b.sf[0].winner;
        b.final.away = b.sf[1].winner;
        const finRes = simulateAiKnockoutMatch(b.final);
        if (finRes) {
          b.champion = finRes.winner;
          logsOut.push(`Final RW Cup: ${finRes.home.shortName} ${finRes.homeScore}-${finRes.awayScore} ${finRes.penNote} ${finRes.away.shortName}`);
        }
        state.stage = "DONE";
        state.finished = true;
      }
      return logsOut;
    }

    if (state.stage === "QF") {
      b.qf.forEach((m) => {
        if (!m.played) {
          const res = simulateAiKnockoutMatch(m);
          if (res) {
            logsOut.push(`${res.label}: ${res.home.shortName} ${res.homeScore}-${res.awayScore} ${res.penNote} ${res.away.shortName}`);
          }
        }
      });
      b.sf[0].home = b.qf[0].winner;
      b.sf[0].away = b.qf[1].winner;
      b.sf[1].home = b.qf[2].winner;
      b.sf[1].away = b.qf[3].winner;

      if (userWon) {
        state.stage = "SF";
      } else {
        state.eliminated = true;
        state.eliminatedStage = state.stage;
        b.sf.forEach((m) => {
          const res = simulateAiKnockoutMatch(m);
          if (res) logsOut.push(`${res.label}: ${res.home.shortName} ${res.homeScore}-${res.awayScore} ${res.penNote} ${res.away.shortName}`);
        });
        b.final.home = b.sf[0].winner;
        b.final.away = b.sf[1].winner;
        const finRes = simulateAiKnockoutMatch(b.final);
        if (finRes) {
          b.champion = finRes.winner;
          logsOut.push(`Final RW Cup: ${finRes.home.shortName} ${finRes.homeScore}-${res.awayScore} ${finRes.penNote} ${finRes.away.shortName}`);
        }
        state.stage = "DONE";
        state.finished = true;
      }
      return logsOut;
    }

    if (state.stage === "SF") {
      b.sf.forEach((m) => {
        if (!m.played) {
          const res = simulateAiKnockoutMatch(m);
          if (res) {
            logsOut.push(`${res.label}: ${res.home.shortName} ${res.homeScore}-${res.awayScore} ${res.penNote} ${res.away.shortName}`);
          }
        }
      });
      b.final.home = b.sf[0].winner;
      b.final.away = b.sf[1].winner;

      if (userWon) {
        state.stage = "FINAL";
      } else {
        state.eliminated = true;
        state.eliminatedStage = state.stage;
        const finRes = simulateAiKnockoutMatch(b.final);
        if (finRes) {
          b.champion = finRes.winner;
          logsOut.push(`Final RW Cup: ${finRes.home.shortName} ${finRes.homeScore}-${finRes.awayScore} ${finRes.penNote} ${finRes.away.shortName}`);
        }
        state.stage = "DONE";
        state.finished = true;
      }
      return logsOut;
    }

    if (state.stage === "FINAL") {
      b.champion = slot.winner;
      if (!userWon) {
        state.eliminated = true;
        state.eliminatedStage = "FINAL";
      }
      state.stage = "DONE";
      state.finished = true;
      return logsOut;
    }

    return logsOut;
  }

  function getStartingEleven() {
    const starters = state.players.filter((p) => p.isStarter);
    if (starters.length === 11) return starters;
    const sorted = [...state.players].sort((a, b) => (b.isStarter ? 1 : 0) - (a.isStarter ? 1 : 0) || b.skill - a.skill);
    return sorted.slice(0, 11);
  }

  function getBenchPlayers() {
    const xiIds = new Set(getStartingEleven().map((p) => p.id));
    return state.players.filter((p) => !xiIds.has(p.id));
  }

  function getTeamRating(oppTactic) {
    const xi = getStartingEleven();
    const redIds = (typeof liveMatch !== "undefined" && liveMatch && Array.isArray(liveMatch.redCardPlayerIds))
      ? liveMatch.redCardPlayerIds
      : [];
    const redCount = (typeof liveMatch !== "undefined" && liveMatch && typeof liveMatch.redCardCount === "number")
      ? liveMatch.redCardCount
      : 0;
    const active = xi.filter((p) => !p.injured && !redIds.includes(p.id));
    if (active.length === 0) return 45;
    const avgSkill = active.reduce((acc, p) => acc + p.skill, 0) / xi.length;
    const avgStam = getAvgStarterStamina();
    const moraleBonus = (state.morale - 70) * 0.14;
    const stamFactor = avgStam < 45 ? -7 : avgStam < 65 ? -2.5 : avgStam > 80 ? 1 : 0;
    const redPenalty = redCount * 3.5;
    const tacticBonus = oppTactic ? evaluateTacticMatchup(state.tactic, oppTactic).bonus : evaluateTacticCondition(state.tactic).penalty;
    return Number((avgSkill + moraleBonus + stamFactor + tacticBonus - redPenalty).toFixed(1));
  }

  function isAugustTournamentActive() {
    return state && state.monthIdx === 7 && !state.finished;
  }

  function getCalendarShortLabel() {
    if (!state) return "Jan 2027 • W1";
    const mShort = MONTHS_ID[state.monthIdx].slice(0, 3);
    return `${mShort} ${state.year} • W${state.weekInMonth}`;
  }

  function showWeeklyRecapModal(recap) {
    const moraleColor = recap.moraleDelta < 0 ? "#f87171" : recap.moraleDelta > 0 ? "#34d399" : "#94a3b8";
    const moraleSign = recap.moraleDelta > 0 ? "+" : "";
    const ovrSign = recap.userOvrDelta > 0 ? "+" : "";
    const ovrColor = recap.userOvrDelta > 0 ? "#34d399" : recap.userOvrDelta < 0 ? "#f87171" : "#94a3b8";

    let monthlyHtml = "";
    if (recap.isNewMonth && recap.monthlyOvrList && recap.monthlyOvrList.length) {
      const rows = recap.monthlyOvrList
        .map((item) => {
          const dSign = item.delta > 0 ? "+" : "";
          const dCol = item.delta > 0 ? "#34d399" : item.delta < 0 ? "#f87171" : "#94a3b8";
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:3px 6px;border-radius:5px;background:${item.isUser ? "rgba(16,185,129,0.14)" : "rgba(15,23,42,0.55)"};font-size:10.5px;">
              <span style="font-weight:${item.isUser ? "800" : "600"};color:${item.isUser ? "#fde047" : "#e2e8f0"};">
                ${item.shortName} ${item.isUser ? "(Kita)" : ""}
              </span>
              <span>
                <strong>OVR ${item.newOvr.toFixed(1)}</strong>
                <span style="color:${dCol};font-weight:700;margin-left:4px;">(${dSign}${item.delta.toFixed(2)})</span>
              </span>
            </div>
          `;
        })
        .join("");

      monthlyHtml = `
        <div style="margin-top:8px;padding:7px;border-radius:8px;background:rgba(30,41,59,0.85);border:1px solid #475569;">
          <div style="font-size:10.5px;font-weight:800;color:#fde047;margin-bottom:5px;">
            Update Overall Bulanan Semua RW (${recap.newMonthName} ${recap.newYear})
          </div>
          <div style="display:flex;flex-direction:column;gap:3px;max-height:138px;overflow-y:auto;">
            ${rows}
          </div>
        </div>
      `;
    }

    const augustAlert = recap.isAugustStart
      ? `<div style="margin-top:8px;padding:7px;border-radius:8px;background:rgba(245,158,11,0.18);border:1px solid #f59e0b;color:#fde047;font-size:11px;font-weight:800;text-align:center;">
           AGUSTUS ${recap.newYear} TIBA! Turnamen Resmi RW Cup Resmi Dimulai!
         </div>`
      : "";

    const badgeLabel = recap.allActivitiesDone ? "SEMUA AKTIVITAS TUNTAS" : "LAPORAN PEKANAN";

    showModal(`
      <div style="text-align:center;margin-bottom:8px;">
        <div class="badge" style="margin-bottom:4px;font-size:10px;padding:2px 8px;">${badgeLabel}</div>
        <h3 style="font-size:15px;color:#fff;">Rekap Pekanan • ${recap.newMonthName} ${recap.newYear} (W${recap.newWeek})</h3>
        <p style="font-size:10.5px;color:var(--muted);">Keterangan & efek aktivitas minggu lalu</p>
      </div>

      <div style="display:flex;flex-direction:column;gap:5px;background:var(--bg);padding:9px;border-radius:9px;border:1px solid var(--border);font-size:11.5px;">
        <div style="display:flex;justify-content:space-between;">
          <span style="color:var(--muted);">Pemasukan Sponsor:</span>
          <strong style="color:#34d399;">+${formatRp(recap.sponsorIncome)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span style="color:var(--muted);">Pemulihan Stamina:</span>
          <strong style="color:#38bdf8;">+${recap.stamRec}%</strong>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span style="color:var(--muted);">Overall ${state.userShortRw}:</span>
          <strong style="color:${ovrColor};">${recap.newUserOvr.toFixed(1)} (${ovrSign}${recap.userOvrDelta.toFixed(2)})</strong>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span style="color:var(--muted);">Perubahan Moral:</span>
          <strong style="color:${moraleColor};">${state.morale}% (${moraleSign}${recap.moraleDelta}%)</strong>
        </div>
        <div style="font-size:10px;color:${recap.allActivitiesDone ? "#6ee7b7" : recap.isIdleSkip ? "#fca5a5" : "#fde047"};margin-top:2px;line-height:1.35;border-top:1px dashed #334155;padding-top:4px;">
          ${recap.moraleReason}
        </div>
      </div>

      ${monthlyHtml}
      ${augustAlert}

      <button class="btn" style="margin-top:10px;" id="btnCloseWeeklyRecap">Siap Lanjutkan!</button>
    `);

    const btnClose = document.getElementById("btnCloseWeeklyRecap");
    if (btnClose) btnClose.onclick = closeModal;
  }

  function getCurrentWeekKey() {
    if (!state) return "2027-6-1";
    return `${state.year}-${state.monthIdx}-${state.weekInMonth}`;
  }

  function ensureWeeklyActivityTracker() {
    if (!state) return { weekKey: getCurrentWeekKey(), usedIds: [] };
    const wk = getCurrentWeekKey();
    if (!state.weeklyActivityLog || state.weeklyActivityLog.weekKey !== wk) {
      state.weeklyActivityLog = {
        weekKey: wk,
        usedIds: []
      };
    }
    return state.weeklyActivityLog;
  }

  function markWeeklyActivityUsed(actId) {
    const tracker = ensureWeeklyActivityTracker();
    if (!tracker.usedIds.includes(actId)) {
      tracker.usedIds.push(actId);
    }
  }

  function hasUsedWeeklyActivity(actId) {
    const tracker = ensureWeeklyActivityTracker();
    return tracker.usedIds.includes(actId);
  }

  function areAllSixActivitiesUsedThisWeek() {
    const required = ["train", "fundraise", "kopi", "drink", "massage", "event"];
    const tracker = ensureWeeklyActivityTracker();
    return required.every((id) => tracker.usedIds.includes(id));
  }

  function advanceCalendarWeek(options = {}) {
    if (!state) return;
    const isIdleSkip = Boolean(options.isIdleSkip);
    const showRecap = Boolean(options.showRecap);
    const allActivitiesDone = Boolean(options.allActivitiesDone);

    const prevOvr = getBaseSquadOverall();
    const sponsorIncome = state.facilities.sponsor * 35000;
    state.cash += sponsorIncome;

    const stamRec = 6 + state.facilities.poskamling * 3;
    state.players.forEach((p) => {
      p.stamina = Math.min(100, p.stamina + stamRec);
      if (p.injured && Math.random() < 0.35) p.injured = false;
    });

    if (!state.rivalRatings) state.rivalRatings = initRivalRatings();
    RIVALS.forEach((r) => {
      const cur = getRivalRating(r.id);
      const aiWeeklyGain = 0.02 + Math.random() * 0.03;
      state.rivalRatings[r.id] = Number(Math.min(72.5, cur + aiWeeklyGain).toFixed(2));
    });

    let moraleDelta = 0;
    let moraleReason = "";
    if (allActivitiesDone) {
      const bonus = 6;
      moraleDelta = bonus;
      state.morale = Math.min(100, state.morale + bonus);
      state.players.forEach((p) => {
        if (p.wage === 0) {
          p.skill = Number(Math.min(85.0, (p.skill || 66) + 0.05).toFixed(2));
        }
        p.stamina = Math.min(100, p.stamina + 4);
      });
      moraleReason = `Semua 6 aktivitas & cari dana minggu ini sudah dipencet semua! Efek: Moral +${bonus}%, Stamina ekstra +4%, dan Skill lokal +0.05.`;
    } else if (isIdleSkip) {
      const drop = 6;
      moraleDelta = -drop;
      state.morale = Math.max(15, state.morale - drop);
      state.players.forEach((p) => {
        p.stamina = Math.max(20, p.stamina - 3);
      });
      moraleReason = `Tidak ada aktivitas yang dipencet minggu ini! Efek: Moral turun -${drop}% karena skuad kurang gerak & Stamina -3%.`;
    } else {
      moraleDelta = 2;
      state.morale = Math.min(100, state.morale + 2);
      moraleReason = `Sebagian aktivitas minggu ini sudah dijalankan. Efek: Moral +2% & persiapan tim terjaga.`;
    }

    state.weeklyTrainedCount = 0;

    Object.keys(state.bonBids || {}).forEach((bId) => {
      const bid = state.bonBids[bId];
      if (bid && !bid.userHired && !bid.lockedByRival) {
        if (Math.random() < 0.28) {
          bid.rivalOffer += 15000;
        } else if (Math.random() < 0.14) {
          bid.lockedByRival = true;
        }
      }
    });

    let isNewMonth = false;
    let isAugustStart = false;
    let monthlyOvrList = [];

    state.dynamicFeedPosts = [];
    likedPostIds = {};
    state.weekInMonth += 1;
    if (state.weekInMonth > 4) {
      state.weekInMonth = 1;
      state.monthIdx += 1;
      isNewMonth = true;
      if (state.monthIdx > 11) {
        state.monthIdx = 0;
        state.year += 1;
      }

      monthlyOvrList = applyMonthlyOverallFluctuation();

      if (state.monthIdx === 7) {
        isAugustStart = true;
        const userTeamObj = { id: "user", shortName: state.userShortRw, name: state.userTeamName, isUser: true };
        state.bracket = buildTournamentBracket(userTeamObj);
        state.stage = "PLAYOFF";
        state.eliminated = false;
        state.eliminatedStage = "";
        state.finished = false;
        state.showChampCelebration = false;
        state.topScorers = [];
        state.topAssists = [];
      } else {
        state.stage = "PRESEASON";
        state.finished = false;
        state.eliminated = false;
        state.eliminatedStage = "";
        state.showChampCelebration = false;
        state.bonBids = generateBonMarketBids(state.userShortRw);
      }
    }

    applyWeeklyIssueAndFeedEffects();

    const nextOpp = RIVALS[Math.floor(Math.random() * RIVALS.length)];
    state.friendlyOppId = nextOpp.id;

    const newUserOvr = getBaseSquadOverall();
    const userOvrDelta = Number((newUserOvr - prevOvr).toFixed(2));

    if (showRecap) {
      showWeeklyRecapModal({
        newMonthName: MONTHS_ID[state.monthIdx],
        newYear: state.year,
        newWeek: state.weekInMonth,
        sponsorIncome,
        stamRec,
        moraleDelta,
        moraleReason,
        isIdleSkip,
        allActivitiesDone,
        newUserOvr,
        userOvrDelta,
        isNewMonth,
        isAugustStart,
        monthlyOvrList
      });
    } else if (isAugustStart) {
      showToast(`AGUSTUS ${state.year} TIBA! Turnamen Resmi RW Cup Dimulai!`);
    } else {
      showToast(`${MONTHS_ID[state.monthIdx]} ${state.year} W${state.weekInMonth} (+${formatRp(sponsorIncome)})`);
    }
  }

  function updateHeader() {
    const topStats = document.getElementById("topStats");
    const bottomNav = document.getElementById("bottomNav");
    const subEl = document.getElementById("headerSub");
    const headerActions = document.querySelector(".header-actions");
    if (!state || currentScene !== "GAME") {
      topStats.classList.add("hidden");
      bottomNav.classList.add("hidden");
      if (headerActions) headerActions.classList.add("hidden");
      subEl.textContent = "Piala Agustusan Antar-RW • By Gamer ID 62";
      return;
    }
    if (headerActions) headerActions.classList.remove("hidden");
    topStats.classList.remove("hidden");
    bottomNav.classList.remove("hidden");

    subEl.textContent = `${state.userTeamName} • OVR ${getBaseSquadOverall().toFixed(1)}`;
    const cashEl = document.getElementById("statCash");
    cashEl.textContent = formatRp(state.cash);
    cashEl.className = "stat-val " + (state.cash < 0 ? "text-red" : "text-green");

    const moraleEl = document.getElementById("statMorale");
    moraleEl.textContent = `${state.morale}%`;
    moraleEl.className = "stat-val " + (state.morale < 45 ? "text-red" : "text-amber");

    const weekLabelEl = document.querySelector("#statWeek").previousElementSibling;
    if (weekLabelEl) weekLabelEl.textContent = isAugustTournamentActive() ? "RW Cup" : "Kalender";
    document.getElementById("statWeek").textContent = isAugustTournamentActive()
      ? getStageShortLabel(state.stage)
      : getCalendarShortLabel();
  }

  function showModal(html) {
    const overlay = document.getElementById("modalOverlay");
    const box = document.getElementById("modalBox");
    box.innerHTML = html;
    overlay.style.zIndex = "80";
    overlay.classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modalOverlay").classList.add("hidden");
  }

  function renderVectorGameLogoSvg() {
    return `
      <svg width="290" height="175" viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" style="display:block;max-width:100%;height:auto;filter:drop-shadow(0 8px 16px rgba(0,0,0,0.45));">
        <path d="M160 12 L252 34 L240 116 C234 150 198 172 160 182 C122 172 86 150 80 116 L68 34 Z"
              fill="#064e3b" stroke="#0f172a" stroke-width="5" stroke-linejoin="round"/>
        <path d="M160 20 L242 40 L231 113 C226 142 194 162 160 171 C126 162 94 142 89 113 L78 40 Z"
              fill="#10b981" stroke="#fde047" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="160" cy="54" r="22" fill="#ffffff" stroke="#0f172a" stroke-width="3.5"/>
        <polygon points="160,41 171,49 167,62 153,62 149,49" fill="#0f172a"/>
        <line x1="160" y1="32" x2="160" y2="41" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="181" y1="47" x2="171" y2="49" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="174" y1="71" x2="167" y2="62" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="146" y1="71" x2="153" y2="62" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="139" y1="47" x2="149" y2="49" stroke="#0f172a" stroke-width="2.5"/>
        <polygon points="114,50 117,56 124,56 118,60 120,67 114,63 108,67 110,60 104,56 111,56" fill="#fde047" stroke="#0f172a" stroke-width="2"/>
        <polygon points="206,50 209,56 216,56 210,60 212,67 206,63 200,67 202,60 196,56 203,56" fill="#fde047" stroke="#0f172a" stroke-width="2"/>
        <rect x="24" y="80" width="272" height="42" rx="10" fill="#0f172a" stroke="#fde047" stroke-width="3.5"/>
        <text x="160" y="108" text-anchor="middle" fill="#ffffff" font-size="25" font-weight="900" font-family="sans-serif" letter-spacing="1.5">TARWE FOOTBALL</text>
        <rect x="74" y="118" width="172" height="26" rx="7" fill="#f59e0b" stroke="#0f172a" stroke-width="3"/>
        <text x="160" y="136" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="900" font-family="sans-serif" letter-spacing="4">MANAGER</text>
        <rect x="114" y="149" width="92" height="18" rx="9" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
        <text x="160" y="161" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900" font-family="sans-serif" letter-spacing="1">RW CUP 2D</text>
      </svg>
    `;
  }

  function openTitleSettingsModal() {
    const curSpeed = state ? state.textSpeedMs : defaultTextSpeedMs;
    showModal(`
      <h3 style="margin-bottom:6px;font-size:15px;">Pengaturan Game</h3>
      <p style="font-size:11px;color:var(--muted);margin-bottom:10px;">
        Atur kekuatan suara keras (SFX + BGM), kecepatan jalannya teks pertandingan, dan kelola data tersimpan.
      </p>

      <div style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:8px;margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:11.5px;color:#fde047;">Audio Keras (SFX + BGM)</strong>
          <button type="button" class="btn btn-sm ${audioPrefs.muted ? "btn-danger" : ""}" id="btnModalToggleAudio">
            ${audioPrefs.muted ? "MATI" : "NYALA"}
          </button>
        </div>
        <label style="font-size:10px;color:var(--muted);display:block;margin-bottom:2px;">
          Kekuatan SFX: <strong id="lblSfxBoost">${Math.round(audioPrefs.sfxBoost * 100)}%</strong>
        </label>
        <input type="range" id="rngSfxBoost" min="100" max="300" step="10" value="${Math.round(audioPrefs.sfxBoost * 100)}" style="width:100%;margin-bottom:6px;" />
        <label style="font-size:10px;color:var(--muted);display:block;margin-bottom:2px;">
          Volume BGM: <strong id="lblBgmGain">${Math.round(audioPrefs.bgmGain * 100)}%</strong>
        </label>
        <input type="range" id="rngBgmGain" min="20" max="200" step="10" value="${Math.round(audioPrefs.bgmGain * 100)}" style="width:100%;" />
      </div>

      <label style="font-size:10.5px;color:var(--muted);display:block;margin-bottom:3px;">Kecepatan Teks Pertandingan</label>
      <select id="selTitleSpeed" style="margin-bottom:10px;">
        ${SPEED_OPTIONS.map((opt) => `<option value="${opt.ms}" ${curSpeed === opt.ms ? "selected" : ""}>${opt.label}</option>`).join("")}
      </select>

      <button class="btn btn-danger" style="margin-bottom:8px;font-size:11px;" id="btnTitleClearSave">Hapus Semua Data Save</button>
      <button class="btn" id="btnCloseTitleSettings">Simpan & Tutup</button>
    `);

    const btnModAudio = document.getElementById("btnModalToggleAudio");
    if (btnModAudio) {
      btnModAudio.onclick = () => {
        toggleMuteAudio();
        openTitleSettingsModal();
      };
    }

    const rngSfx = document.getElementById("rngSfxBoost");
    if (rngSfx) {
      rngSfx.oninput = (e) => {
        const val = Number(e.target.value) / 100;
        audioPrefs.sfxBoost = val;
        saveAudioPrefs();
        if (sfxBus && audioCtx && !audioPrefs.muted) sfxBus.gain.setValueAtTime(val, audioCtx.currentTime);
        const lbl = document.getElementById("lblSfxBoost");
        if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
      };
      rngSfx.onchange = () => SFX.goal();
    }

    const rngBgm = document.getElementById("rngBgmGain");
    if (rngBgm) {
      rngBgm.oninput = (e) => {
        const val = Number(e.target.value) / 100;
        audioPrefs.bgmGain = val;
        saveAudioPrefs();
        if (bgmBus && audioCtx && !audioPrefs.muted) bgmBus.gain.setValueAtTime(val, audioCtx.currentTime);
        const lbl = document.getElementById("lblBgmGain");
        if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
      };
    }

    document.getElementById("selTitleSpeed").onchange = (e) => {
      defaultTextSpeedMs = Number(e.target.value);
      if (state) {
        state.textSpeedMs = defaultTextSpeedMs;
        saveGame();
      }
    };

    document.getElementById("btnTitleClearSave").onclick = () => {
      if (confirm("Hapus seluruh data simpanan game ini?")) {
        localStorage.removeItem(SAVE_KEY);
        localStorage.removeItem(MANUAL_SAVE_KEY);
        state = null;
        closeModal();
        render();
        showToast("Semua data save berhasil dihapus!");
      }
    };

    document.getElementById("btnCloseTitleSettings").onclick = () => {
      SFX.click();
      closeModal();
      showToast("Pengaturan disimpan");
    };
  }

  function getLastManualSaveInfo() {
    try {
      const rawManual = localStorage.getItem(MANUAL_SAVE_KEY);
      if (!rawManual) return "Belum ada save manual";
      const parsed = JSON.parse(rawManual);
      return parsed && parsed.savedAt ? `Terakhir disimpan pukul ${parsed.savedAt}` : "Save manual tersimpan";
    } catch (e) {
      return "Belum ada save manual";
    }
  }

  function closeInGameSettingsAndResumeIfNeeded() {
    closeModal();
    if (wasMatchRunningBeforeSettings && liveMatch) {
      wasMatchRunningBeforeSettings = false;
      liveMatch.paused = false;
      renderLiveMatch();
      if (!liveMatch.kickoffPaused) {
        if (liveMatch.phase === "FIRST_HALF") runFirstHalf();
        else if (liveMatch.phase === "SECOND_HALF") runSecondHalfLoop();
      }
    }
  }

  function openInGameSettingsModal(preservePauseFlag = false) {
    if (!preservePauseFlag) {
      wasMatchRunningBeforeSettings = Boolean(
        liveMatch &&
        !liveMatch.paused &&
        (liveMatch.phase === "FIRST_HALF" || liveMatch.phase === "SECOND_HALF")
      );
      if (wasMatchRunningBeforeSettings) {
        liveMatch.paused = true;
        if (matchTimer) clearInterval(matchTimer);
        if (kickoffResumeTimer) clearTimeout(kickoffResumeTimer);
        renderLiveMatch();
      }
    }

    const curSpeed = state ? getTickMs() : defaultTextSpeedMs;

    showModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="font-size:15px;margin:0;">Pengaturan</h3>
        <span class="badge">${state ? state.userShortRw : "TFM"}</span>
      </div>

      <div style="background:var(--bg);border:1px solid var(--border);border-radius:9px;padding:9px;margin-bottom:9px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:11.5px;color:#fde047;">Pengaturan Suara (SFX + BGM)</strong>
          <button type="button" class="btn btn-sm ${audioPrefs.muted ? "btn-danger" : ""}" id="btnInGameToggleAudio">
            ${audioPrefs.muted ? "MATI" : "NYALA"}
          </button>
        </div>
        <label style="font-size:10px;color:var(--muted);display:block;margin-bottom:2px;">
          Kekuatan SFX: <strong id="lblInGameSfxBoost">${Math.round(audioPrefs.sfxBoost * 100)}%</strong>
        </label>
        <input type="range" id="rngInGameSfxBoost" min="100" max="300" step="10" value="${Math.round(audioPrefs.sfxBoost * 100)}" style="width:100%;margin-bottom:6px;" />
        <label style="font-size:10px;color:var(--muted);display:block;margin-bottom:2px;">
          Volume BGM: <strong id="lblInGameBgmGain">${Math.round(audioPrefs.bgmGain * 100)}%</strong>
        </label>
        <input type="range" id="rngInGameBgmGain" min="20" max="200" step="10" value="${Math.round(audioPrefs.bgmGain * 100)}" style="width:100%;margin-bottom:6px;" />

        <label style="font-size:10px;color:var(--muted);display:block;margin-bottom:2px;">Kecepatan Teks Pertandingan</label>
        <select id="selInGameSpeed" style="margin-bottom:0;">
          ${SPEED_OPTIONS.map((opt) => `<option value="${opt.ms}" ${curSpeed === opt.ms ? "selected" : ""}>${opt.label}</option>`).join("")}
        </select>
      </div>

      <div style="background:var(--bg);border:1px solid var(--border);border-radius:9px;padding:9px;margin-bottom:9px;display:flex;flex-direction:column;gap:7px;">
        <div>
          <button type="button" class="btn" id="btnPopupSave" ${liveMatch ? "disabled" : ""}>
            ${liveMatch ? "Save Game (Terkunci Saat Laga)" : "Save Game"}
          </button>
          <div id="lblPopupSaveStatus" style="font-size:10px;color:#6ee7b7;text-align:center;margin-top:3px;">
            ${getLastManualSaveInfo()}
          </div>
        </div>
        <button type="button" class="btn btn-amber" id="btnPopupMainMenu">Menu Utama</button>
      </div>

      <button type="button" class="btn btn-sec" id="btnCloseInGameSettings">Tutup</button>
    `);

    const btnToggle = document.getElementById("btnInGameToggleAudio");
    if (btnToggle) {
      btnToggle.onclick = () => {
        toggleMuteAudio();
        openInGameSettingsModal(true);
      };
    }

    const rngSfx = document.getElementById("rngInGameSfxBoost");
    if (rngSfx) {
      rngSfx.oninput = (e) => {
        const val = Number(e.target.value) / 100;
        audioPrefs.sfxBoost = val;
        saveAudioPrefs();
        if (sfxBus && audioCtx && !audioPrefs.muted) sfxBus.gain.setValueAtTime(val, audioCtx.currentTime);
        const lbl = document.getElementById("lblInGameSfxBoost");
        if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
      };
      rngSfx.onchange = () => SFX.goal();
    }

    const rngBgm = document.getElementById("rngInGameBgmGain");
    if (rngBgm) {
      rngBgm.oninput = (e) => {
        const val = Number(e.target.value) / 100;
        audioPrefs.bgmGain = val;
        saveAudioPrefs();
        if (bgmBus && audioCtx && !audioPrefs.muted) bgmBus.gain.setValueAtTime(val, audioCtx.currentTime);
        const lbl = document.getElementById("lblInGameBgmGain");
        if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
      };
    }

    const selInGameSpeed = document.getElementById("selInGameSpeed");
    if (selInGameSpeed) {
      selInGameSpeed.onchange = (e) => {
        SFX.click();
        const newMs = Number(e.target.value);
        defaultTextSpeedMs = newMs;
        if (state) {
          state.textSpeedMs = newMs;
          saveGame();
        }
      };
    }

    const btnSavePopup = document.getElementById("btnPopupSave");
    if (btnSavePopup && !liveMatch) {
      btnSavePopup.onclick = () => {
        SFX.upgrade();
        manualSaveGame();
        const statusLbl = document.getElementById("lblPopupSaveStatus");
        if (statusLbl) statusLbl.textContent = getLastManualSaveInfo();
      };
    }

    const btnMainMenu = document.getElementById("btnPopupMainMenu");
    if (btnMainMenu) {
      btnMainMenu.onclick = () => {
        SFX.click();
        if (confirm("Kembali ke Menu Utama? Pastikan progres sudah di-Save.")) {
          if (matchTimer) clearInterval(matchTimer);
          if (kickoffResumeTimer) clearTimeout(kickoffResumeTimer);
          if (animFrameId) cancelAnimationFrame(animFrameId);
          wasMatchRunningBeforeSettings = false;
          closeModal();
          liveMatch = null;
          currentTab = "home";
          currentScene = "TITLE";
          render();
        }
      };
    }

    const btnClose = document.getElementById("btnCloseInGameSettings");
    if (btnClose) {
      btnClose.onclick = () => {
        SFX.click();
        closeInGameSettingsAndResumeIfNeeded();
      };
    }
  }

  function renderTitleScreen() {
    updateHeader();
    const main = document.getElementById("mainContent");
    const hasSave = Boolean(localStorage.getItem(MANUAL_SAVE_KEY) || localStorage.getItem(SAVE_KEY));

    main.innerHTML = `
      <div class="title-screen-wrap">
        <div class="title-vector-hero">
          ${renderVectorGameLogoSvg()}
        </div>

        <div class="title-menu-stack">
          <button type="button" class="btn-title-main btn-title-new" id="btnTitleNewGame">
            NEW GAME
          </button>
          <button type="button" class="btn-title-main btn-title-load" id="btnTitleLoadGame">
            LOAD ${hasSave ? "" : "(Kosong)"}
          </button>
          <button type="button" class="btn-title-main btn-title-settings" id="btnTitleSettings">
            PENGATURAN
          </button>
        </div>

        <div class="title-footer-credit">By Gamer ID 62</div>
      </div>
    `;

    document.getElementById("btnTitleNewGame").onclick = () => {
      SFX.click();
      currentScene = "SETUP";
      render();
    };

    document.getElementById("btnTitleLoadGame").onclick = () => {
      SFX.click();
      manualLoadGame();
    };

    document.getElementById("btnTitleSettings").onclick = () => {
      SFX.click();
      openTitleSettingsModal();
    };
  }

  function renderSetup() {
    updateHeader();
    const main = document.getElementById("mainContent");

    let draftKit = {
      primary: "#1e293b",
      secondary: "#16a34a",
      collar: "#fde047",
      stripe: "solid"
    };
    let customCollarPicked = false;

    main.innerHTML = `
      <div class="setup-logo-card" style="padding:9px 10px;">
        <div style="display:flex;align-items:center;gap:9px;">
          <div class="logo-emblem" style="width:36px;height:36px;font-size:11px;font-weight:900;margin-bottom:0;">TFM</div>
          <div style="text-align:left;">
            <div class="logo-main-text" style="font-size:17px;">TARWE FOOTBALL</div>
            <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
              <span class="logo-sub-text" style="margin-top:0;font-size:9.5px;letter-spacing:3px;padding-left:0;">MANAGER</span>
              <span style="background:#0f172a;color:#fde047;border:1px solid rgba(255,255,255,0.3);font-size:8.5px;font-weight:800;padding:1px 6px;border-radius:999px;">9 TIM RW CUP</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card card-grow" style="justify-content:space-between;overflow-y:auto;">
        <div>
          <div class="card-title" style="margin-bottom:5px;">Pendaftaran Tim RW & Kustom Jersey</div>

          <div class="grid-2" style="gap:6px;">
            <div>
              <label style="font-size:9.5px;color:var(--muted);display:block;margin-bottom:1px;">Nama Manajer</label>
              <input type="text" id="inpManager" placeholder="Contoh: Bang Krisna" value="Krisna" style="margin-bottom:5px;padding:5px 7px;" />
            </div>
            <div>
              <label style="font-size:9.5px;color:var(--muted);display:block;margin-bottom:1px;">Nomor RW (Opsional 1–9)</label>
              <select id="selRwOptional" style="margin-bottom:5px;padding:5px 7px;font-size:11px;">
                <option value="">Tanpa Angka RW</option>
                <option value="1">RW 01</option>
                <option value="2">RW 02</option>
                <option value="3">RW 03</option>
                <option value="4" selected>RW 04</option>
                <option value="5">RW 05</option>
                <option value="6">RW 06</option>
                <option value="7">RW 07</option>
                <option value="8">RW 08</option>
                <option value="9">RW 09</option>
              </select>
            </div>
          </div>

          <label style="font-size:9.5px;color:var(--muted);display:block;margin-bottom:1px;">Julukan Kampung</label>
          <input type="text" id="inpVillage" placeholder="Contoh: Kampung Pojok" value="Tunas Muda" style="margin-bottom:7px;padding:5px 7px;" />

          <div class="custom-preview-box">
            <div style="display:flex;flex-direction:column;align-items:center;gap:3px;">
              <div id="setupJerseyPreview">${renderJerseySvg(draftKit, "kit")}</div>
              <span style="font-size:9px;color:var(--muted);font-weight:700;">JERSEY UTAMA TIM</span>
            </div>
          </div>

          <label style="font-size:9.5px;color:var(--muted);display:block;margin-bottom:2px;">Model Motif Jersey</label>
          <select id="selJerseyModel" style="margin-bottom:6px;padding:5px 7px;font-size:11px;">
            ${JERSEY_MODELS.map((m) => `<option value="${m.id}" ${m.id === draftKit.stripe ? "selected" : ""}>${m.label}</option>`).join("")}
          </select>

          <div class="grid-2" style="gap:6px;margin-bottom:6px;">
            <div>
              <label style="font-size:9.5px;color:var(--muted);display:block;margin-bottom:2px;">Warna Utama</label>
              <div class="swatch-row" id="swatchPrimary">
                ${JERSEY_COLORS.map((c) => `<button type="button" class="color-swatch ${c.hex === draftKit.primary ? "active" : ""}" data-prim="${c.hex}" title="${c.name}" style="background:${c.hex};"></button>`).join("")}
              </div>
            </div>
            <div>
              <label style="font-size:9.5px;color:var(--muted);display:block;margin-bottom:2px;">Warna Motif / Lis</label>
              <div class="swatch-row" id="swatchSecondary">
                ${JERSEY_COLORS.map((c) => `<button type="button" class="color-swatch ${c.hex === draftKit.secondary ? "active" : ""}" data-sec="${c.hex}" title="${c.name}" style="background:${c.hex};"></button>`).join("")}
              </div>
            </div>
          </div>

          <div>
            <label style="font-size:9.5px;color:var(--muted);display:block;margin-bottom:2px;">Kustom Warna Kerah</label>
            <div class="swatch-row" id="swatchCollar">
              ${JERSEY_COLORS.map((c) => `<button type="button" class="color-swatch ${c.hex === draftKit.collar ? "active" : ""}" data-collar="${c.hex}" title="${c.name}" style="background:${c.hex};"></button>`).join("")}
            </div>
          </div>
        </div>

        <div class="grid-2" style="margin-top:8px;">
          <button type="button" class="btn btn-sec" id="btnBackToTitle">Layar Utama</button>
          <button type="button" class="btn" id="btnStartGame">Mulai Musim 2027</button>
        </div>
      </div>
    `;

    const getSelectedRwCode = () => {
      const val = document.getElementById("selRwOptional").value;
      if (!val) return "";
      const n = Math.max(1, Math.min(9, Number(val)));
      return String(n).padStart(2, "0");
    };

    const refreshPreview = () => {
      document.getElementById("setupJerseyPreview").innerHTML = renderJerseySvg(draftKit, "setup_preview");
    };

    document.getElementById("selJerseyModel").onchange = (e) => {
      SFX.click();
      draftKit.stripe = e.target.value;
      refreshPreview();
    };

    document.querySelectorAll("[data-prim]").forEach((btn) => {
      btn.onclick = () => {
        SFX.click();
        draftKit.primary = btn.getAttribute("data-prim");
        document.querySelectorAll("[data-prim]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        refreshPreview();
      };
    });

    document.querySelectorAll("[data-sec]").forEach((btn) => {
      btn.onclick = () => {
        SFX.click();
        draftKit.secondary = btn.getAttribute("data-sec");
        if (!customCollarPicked) {
          draftKit.collar = draftKit.secondary === "#eab308" ? "#ffffff" : "#fde047";
          document.querySelectorAll("[data-collar]").forEach((cb) => {
            cb.classList.toggle("active", cb.getAttribute("data-collar") === draftKit.collar);
          });
        }
        document.querySelectorAll("[data-sec]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        refreshPreview();
      };
    });

    document.querySelectorAll("[data-collar]").forEach((btn) => {
      btn.onclick = () => {
        SFX.click();
        draftKit.collar = btn.getAttribute("data-collar");
        customCollarPicked = true;
        document.querySelectorAll("[data-collar]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        refreshPreview();
      };
    });

    document.getElementById("btnBackToTitle").onclick = () => {
      SFX.click();
      currentScene = "TITLE";
      render();
    };

    document.getElementById("btnStartGame").onclick = () => {
      SFX.whistle(false);
      const mgr = document.getElementById("inpManager").value.trim() || "Krisna";
      const rw = getSelectedRwCode();
      const vil = document.getElementById("inpVillage").value.trim() || "Tunas Muda";
      state = createNewState(mgr, rw, vil, { ...draftKit });
      state.textSpeedMs = defaultTextSpeedMs;
      currentScene = "GAME";
      saveGame();
      render();
    };
  }

  function stopEndTourneyPitchAnimation() {
    if (endPitchAnimId) {
      cancelAnimationFrame(endPitchAnimId);
      endPitchAnimId = null;
    }
  }

  function startEndTourneyPitchAnimation(isChamp) {
    stopEndTourneyPitchAnimation();
    const canvas = document.getElementById("endTourneyPitchCanvas");
    if (!canvas) return;

    const kit = (state && state.userKit) || { primary: "#dc2626", secondary: "#ffffff", collar: "#fde047" };
    const squad = (state && Array.isArray(state.players) && state.players.length > 0)
      ? getStartingEleven()
      : [];

    const confettiColors = ["#fde047", "#34d399", "#38bdf8", "#f43f5e", "#a855f7", "#fb923c"];
    const particles = [];
    for (let i = 0; i < (isChamp ? 34 : 26); i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        speed: isChamp ? (0.004 + Math.random() * 0.006) : (0.014 + Math.random() * 0.01),
        drift: isChamp ? ((Math.random() - 0.5) * 0.004) : -0.002,
        rot: Math.random() * Math.PI * 2,
        rotSpd: (Math.random() - 0.5) * 0.14,
        color: confettiColors[i % confettiColors.length]
      });
    }

    // 11 starting players gathered on pitch
    const champSpots = [
      { nx: 0.50, ny: 0.54, captain: true, phase: 0.0 },
      { nx: 0.38, ny: 0.56, captain: false, phase: 0.7 },
      { nx: 0.62, ny: 0.56, captain: false, phase: 1.4 },
      { nx: 0.27, ny: 0.50, captain: false, phase: 2.1 },
      { nx: 0.73, ny: 0.50, captain: false, phase: 2.8 },
      { nx: 0.43, ny: 0.41, captain: false, phase: 3.5 },
      { nx: 0.57, ny: 0.41, captain: false, phase: 4.2 },
      { nx: 0.32, ny: 0.35, captain: false, phase: 4.9 },
      { nx: 0.68, ny: 0.35, captain: false, phase: 5.6 },
      { nx: 0.19, ny: 0.66, captain: false, phase: 1.1 },
      { nx: 0.81, ny: 0.66, captain: false, phase: 3.9 }
    ];

    const sadSpots = [
      { nx: 0.50, ny: 0.58, kneel: true, phase: 0.0 },
      { nx: 0.37, ny: 0.62, kneel: true, phase: 0.9 },
      { nx: 0.63, ny: 0.60, kneel: false, phase: 1.8 },
      { nx: 0.25, ny: 0.53, kneel: false, phase: 2.5 },
      { nx: 0.75, ny: 0.54, kneel: true, phase: 3.1 },
      { nx: 0.42, ny: 0.44, kneel: false, phase: 3.9 },
      { nx: 0.58, ny: 0.43, kneel: false, phase: 4.6 },
      { nx: 0.30, ny: 0.37, kneel: false, phase: 5.2 },
      { nx: 0.70, ny: 0.38, kneel: false, phase: 5.8 },
      { nx: 0.17, ny: 0.68, kneel: false, phase: 1.4 },
      { nx: 0.84, ny: 0.69, kneel: false, phase: 4.1 }
    ];

    let tick = 0;
    const renderFrame = () => {
      const el = document.getElementById("endTourneyPitchCanvas");
      if (!el || !state || !state.finished || currentScene !== "GAME" || currentTab !== "home") {
        endPitchAnimId = null;
        return;
      }

      const dpr = window.devicePixelRatio || 1;
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const tw = Math.round(rect.width * dpr);
        const th = Math.round(rect.height * dpr);
        if (el.width !== tw || el.height !== th) {
          el.width = tw;
          el.height = th;
        }
      }

      const ctx = el.getContext("2d");
      const w = el.width;
      const h = el.height;
      tick += 0.055;

      ctx.clearRect(0, 0, w, h);

      // Sky & stadium atmosphere
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.28);
      if (isChamp) {
        skyGrad.addColorStop(0, "#1e1b4b");
        skyGrad.addColorStop(1, "#78350f");
      } else {
        skyGrad.addColorStop(0, "#090d16");
        skyGrad.addColorStop(1, "#1e293b");
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Stadium spotlight beams for champion
      if (isChamp) {
        ctx.save();
        const beamPulse = 0.12 + Math.sin(tick * 1.4) * 0.05;
        ctx.fillStyle = `rgba(253, 224, 71, ${beamPulse.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.12);
        ctx.lineTo(w * 0.34, h * 0.78);
        ctx.lineTo(w * 0.56, h * 0.78);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(w * 0.88, h * 0.12);
        ctx.lineTo(w * 0.44, h * 0.78);
        ctx.lineTo(w * 0.66, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 2.5D Pitch surface
      const tl = projectPitch25D(0, 0, w, h);
      const tr = projectPitch25D(1, 0, w, h);
      const br = projectPitch25D(1, 1, w, h);
      const bl = projectPitch25D(0, 1, w, h);

      // Perimeter banner
      ctx.fillStyle = isChamp ? "#b45309" : "#334155";
      ctx.fillRect(tl.sx, tl.sy - dpr * 8, tr.sx - tl.sx, dpr * 8);

      // Grass stripes
      const stripes = 10;
      for (let i = 0; i < stripes; i++) {
        const nx0 = i / stripes;
        const nx1 = (i + 1) / stripes;
        const p00 = projectPitch25D(nx0, 0, w, h);
        const p10 = projectPitch25D(nx1, 0, w, h);
        const p11 = projectPitch25D(nx1, 1, w, h);
        const p01 = projectPitch25D(nx0, 1, w, h);
        ctx.beginPath();
        ctx.moveTo(p00.sx, p00.sy);
        ctx.lineTo(p10.sx, p10.sy);
        ctx.lineTo(p11.sx, p11.sy);
        ctx.lineTo(p01.sx, p01.sy);
        ctx.closePath();
        if (isChamp) {
          ctx.fillStyle = i % 2 === 0 ? "#15803d" : "#166534";
        } else {
          ctx.fillStyle = i % 2 === 0 ? "#14532d" : "#0f3d21";
        }
        ctx.fill();
      }

      // Pitch lines
      ctx.strokeStyle = isChamp ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.45)";
      ctx.lineWidth = Math.max(1.2, dpr * 1.2);
      ctx.beginPath();
      ctx.moveTo(tl.sx, tl.sy);
      ctx.lineTo(tr.sx, tr.sy);
      ctx.lineTo(br.sx, br.sy);
      ctx.lineTo(bl.sx, bl.sy);
      ctx.closePath();
      ctx.stroke();

      const midTop = projectPitch25D(0.5, 0, w, h);
      const midBot = projectPitch25D(0.5, 1, w, h);
      ctx.beginPath();
      ctx.moveTo(midTop.sx, midTop.sy);
      ctx.lineTo(midBot.sx, midBot.sy);
      ctx.stroke();

      const center = projectPitch25D(0.5, 0.5, w, h);
      ctx.beginPath();
      ctx.ellipse(center.sx, center.sy, w * 0.08, h * 0.09, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Draw mini 2D vector player
      const drawPitchPlayer = (px, py, scale, opts) => {
        const s = scale * dpr;
        ctx.save();
        ctx.translate(px, py);

        // Ground shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
        ctx.beginPath();
        ctx.ellipse(0, 2 * s, 7.5 * s, 3.2 * s, 0, 0, Math.PI * 2);
        ctx.fill();

        const jumpY = opts.jumpY || 0;
        ctx.translate(0, -jumpY * s);

        if (opts.kneel) {
          // Kneeling / slumped posture on grass
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(-5.5 * s, -4.5 * s, 11 * s, 4.5 * s);
          ctx.fillStyle = kit.primary || "#dc2626";
          ctx.beginPath();
          ctx.roundRect(-5.5 * s, -12.5 * s, 11 * s, 8.5 * s, 2.5 * s);
          ctx.fill();
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = Math.max(1, 1.1 * s);
          ctx.stroke();
          ctx.fillStyle = kit.secondary || "#ffffff";
          ctx.fillRect(-2 * s, -12 * s, 4 * s, 7.5 * s);
          // Drooped head
          ctx.fillStyle = "#f1c27d";
          ctx.beginPath();
          ctx.arc(0, -15 * s, 4.2 * s, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#1e293b";
          ctx.beginPath();
          ctx.arc(0, -16.2 * s, 4.1 * s, Math.PI, Math.PI * 2);
          ctx.fill();
        } else {
          // Legs
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(-4.2 * s, -6.5 * s, 3.3 * s, 6.5 * s);
          ctx.fillRect(0.9 * s, -6.5 * s, 3.3 * s, 6.5 * s);
          // Socks
          ctx.fillStyle = kit.secondary || "#ffffff";
          ctx.fillRect(-4.2 * s, -3 * s, 3.3 * s, 2.5 * s);
          ctx.fillRect(0.9 * s, -3 * s, 3.3 * s, 2.5 * s);

          // Torso (Jersey)
          ctx.fillStyle = kit.primary || "#dc2626";
          ctx.beginPath();
          ctx.roundRect(-5.5 * s, -16.5 * s, 11 * s, 10.5 * s, 2.2 * s);
          ctx.fill();
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = Math.max(1, 1.1 * s);
          ctx.stroke();

          // Jersey stripe
          ctx.fillStyle = kit.secondary || "#ffffff";
          ctx.fillRect(-1.8 * s, -16 * s, 3.6 * s, 9.5 * s);

          // Arms
          ctx.strokeStyle = "#f1c27d";
          ctx.lineWidth = Math.max(1.8, 2.4 * s);
          ctx.lineCap = "round";
          if (opts.celebrate) {
            const wave = Math.sin(tick * 2.4 + opts.phase) * 2.2;
            ctx.beginPath();
            ctx.moveTo(-5.5 * s, -14.5 * s);
            ctx.lineTo(-9.5 * s, (-21 + wave) * s);
            ctx.moveTo(5.5 * s, -14.5 * s);
            ctx.lineTo(9.5 * s, (-21 - wave) * s);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.moveTo(-5.5 * s, -14.5 * s);
            ctx.lineTo(-7.2 * s, -7.5 * s);
            ctx.moveTo(5.5 * s, -14.5 * s);
            ctx.lineTo(7.2 * s, -7.5 * s);
            ctx.stroke();
          }

          // Head
          const headOffsetY = opts.celebrate ? -20.5 * s : -19.2 * s;
          ctx.fillStyle = "#f1c27d";
          ctx.beginPath();
          ctx.arc(0, headOffsetY, 4.3 * s, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = Math.max(1, 1.1 * s);
          ctx.stroke();

          // Hair
          ctx.fillStyle = "#1e293b";
          ctx.beginPath();
          ctx.arc(0, headOffsetY - 1.1 * s, 4.2 * s, Math.PI, Math.PI * 2);
          ctx.fill();

          // Trophy held aloft by captain!
          if (opts.hasTrophy) {
            const ty = -29.5 * s;
            ctx.fillStyle = "rgba(253, 224, 71, 0.35)";
            ctx.beginPath();
            ctx.arc(0, ty - 2 * s, 10 * s, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "#f59e0b";
            ctx.lineWidth = Math.max(1.4, 1.8 * s);
            ctx.beginPath();
            ctx.arc(-4.5 * s, ty - 3 * s, 2.5 * s, Math.PI * 0.5, Math.PI * 1.5);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(4.5 * s, ty - 3 * s, 2.5 * s, -Math.PI * 0.5, Math.PI * 0.5);
            ctx.stroke();

            ctx.fillStyle = "#fbbf24";
            ctx.strokeStyle = "#0f172a";
            ctx.lineWidth = Math.max(1, 1.1 * s);
            ctx.beginPath();
            ctx.moveTo(-4.8 * s, ty - 6.5 * s);
            ctx.lineTo(4.8 * s, ty - 6.5 * s);
            ctx.lineTo(3.2 * s, ty + 0.5 * s);
            ctx.lineTo(-3.2 * s, ty + 0.5 * s);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#d97706";
            ctx.fillRect(-1.4 * s, ty + 0.5 * s, 2.8 * s, 3 * s);
            ctx.fillStyle = "#1e293b";
            ctx.fillRect(-4 * s, ty + 3.5 * s, 8 * s, 2.2 * s);
          }
        }

        if (opts.label) {
          ctx.font = `bold ${Math.max(7, Math.round(7.2 * s))}px sans-serif`;
          ctx.textAlign = "center";
          ctx.fillStyle = opts.hasTrophy ? "#fde047" : "rgba(248, 250, 252, 0.88)";
          ctx.fillText(opts.label, 0, 10.5 * s);
        }

        ctx.restore();
      };

      const spots = isChamp ? champSpots : sadSpots;
      const ordered = spots
        .map((sp, idx) => ({ ...sp, idx }))
        .sort((a, b) => a.ny - b.ny);

      ordered.forEach((sp) => {
        const proj = projectPitch25D(sp.nx, sp.ny, w, h);
        const playerObj = squad[sp.idx];
        const shortLabel = (sp.idx === 0 || sp.idx === 1 || sp.idx === 2) && playerObj
          ? playerObj.name.split(" ")[0]
          : "";

        if (isChamp) {
          const bounce = Math.abs(Math.sin(tick * 2.1 + sp.phase)) * (sp.captain ? 5.5 : 4.2);
          drawPitchPlayer(proj.sx, proj.sy, proj.scale * 1.08, {
            celebrate: true,
            hasTrophy: sp.captain,
            jumpY: bounce,
            phase: sp.phase,
            label: sp.captain ? `${shortLabel || "Kapten"} 🏆` : shortLabel
          });
        } else {
          const sighY = Math.sin(tick * 0.9 + sp.phase) * 0.5;
          drawPitchPlayer(proj.sx, proj.sy, proj.scale * 1.05, {
            celebrate: false,
            kneel: sp.kneel,
            jumpY: sighY,
            phase: sp.phase,
            label: shortLabel
          });
        }
      });

      // Particles: Confetti for Champion vs Light Drizzle Rain for Elimination
      particles.forEach((pt) => {
        if (isChamp) {
          pt.y += pt.speed;
          pt.x += pt.drift + Math.sin(tick + pt.rot) * 0.0015;
          pt.rot += pt.rotSpd;
          if (pt.y > 1.05) {
            pt.y = -0.05;
            pt.x = Math.random();
          }
          ctx.save();
          ctx.translate(pt.x * w, pt.y * h);
          ctx.rotate(pt.rot);
          ctx.fillStyle = pt.color;
          ctx.fillRect(-3 * dpr, -2 * dpr, 6 * dpr, 4 * dpr);
          ctx.restore();
        } else {
          pt.y += pt.speed;
          pt.x += pt.drift;
          if (pt.y > 1.05) {
            pt.y = -0.05;
            pt.x = Math.random();
          }
          if (pt.x < 0) pt.x += 1;
          ctx.strokeStyle = "rgba(148, 163, 184, 0.34)";
          ctx.lineWidth = Math.max(1, dpr * 1);
          ctx.beginPath();
          ctx.moveTo(pt.x * w, pt.y * h);
          ctx.lineTo((pt.x - 0.008) * w, (pt.y + 0.045) * h);
          ctx.stroke();
        }
      });

      // Bottom pitch caption strip
      const stripH = 19 * dpr;
      ctx.fillStyle = isChamp ? "rgba(6, 78, 59, 0.88)" : "rgba(127, 29, 29, 0.88)";
      ctx.fillRect(0, h - stripH, w, stripH);
      ctx.fillStyle = isChamp ? "#fde047" : "#fecaca";
      ctx.font = `bold ${Math.round(9.5 * dpr)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        isChamp
          ? `SKUAD ${state.userShortRw.toUpperCase()} ANGKAT PIALA DI TENGAH LAPANGAN!`
          : `SKUAD ${state.userShortRw.toUpperCase()} TERTUNDUK LESU DI LAPANGAN...`,
        w / 2,
        h - stripH / 2
      );

      endPitchAnimId = requestAnimationFrame(renderFrame);
    };

    endPitchAnimId = requestAnimationFrame(renderFrame);
  }

  const SPANDUK_STORAGE_KEY = "tarwe_spanduk_iklan_v1";

  function readSpandukStorage() {
    if (window.__SPANDUK_IKLAN_DATA__) return window.__SPANDUK_IKLAN_DATA__;
    try {
      const raw = localStorage.getItem(SPANDUK_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeSpandukStorage(data) {
    try {
      if (data && data.gambar) {
        localStorage.setItem(SPANDUK_STORAGE_KEY, JSON.stringify(data));
      }
    } catch (e) {}
  }

  let spandukIklanCache = readSpandukStorage();

  function renderSpandukIklanBox() {
    return `<div class="spanduk-iklan-card" id="spandukIklanBox"></div>`;
  }

  function applySpandukIklanToDom() {
    const box = document.getElementById("spandukIklanBox");
    if (!box) return;

    const live = window.__SPANDUK_IKLAN_DATA__ || null;
    const data = (live && live.gambar) ? live : (spandukIklanCache || readSpandukStorage());
    const active = Boolean(data && data.gambar && (data.aktif === undefined || data.aktif === true || data.aktif === 1 || data.aktif === "true"));

    if (!active) {
      box.classList.remove("active");
      box.innerHTML = "";
      box.onclick = null;
      return;
    }

    spandukIklanCache = data;
    writeSpandukStorage(data);

    box.classList.add("active");
    box.innerHTML = `
      <img src="${data.gambar}" alt="Spanduk Iklan" onerror="this.parentElement.classList.remove('active')">
      <span class="spanduk-iklan-badge">IKLAN</span>
    `;

    box.onclick = () => {
      if (data.tautan) {
        SFX.click();
        window.open(data.tautan, "_blank", "noopener,noreferrer");
      }
    };
  }

  window.syncSpandukIklan = function (data) {
    if (data && data.gambar) {
      spandukIklanCache = data;
      writeSpandukStorage(data);
    } else if (!spandukIklanCache) {
      spandukIklanCache = data || null;
    }
    applySpandukIklanToDom();

    const issueBoxEl = document.getElementById("rwIssueBox");
    if (issueBoxEl) {
      issueBoxEl.onclick = () => {
        SFX.click();
        openAllRwIssuesModal();
      };
    }
  };

  function renderHome() {
    const main = document.getElementById("mainContent");

    if (state.finished) {
      const isChamp = state.bracket.champion && state.bracket.champion.isUser;
      const champName = state.bracket.champion ? state.bracket.champion.shortName : "RW 01";
      const gokilText = state.lastChampQuote || CHAMPION_GOKIL_QUOTES[0];

      const elimStageLabel = state.eliminatedStage ? getStageShortLabel(state.eliminatedStage) : "Babak Gugur";
      if (isChamp) {
        main.innerHTML = `
          <div class="champ-celebration-wrap">
            <div style="z-index:2;width:100%;">
              <div class="badge" style="background:#f59e0b;color:#0f172a;font-size:10px;padding:3px 10px;">KONVOI JUARA RW CUP ${state.year}</div>
              <h2 style="font-size:17px;font-weight:900;color:#fde047;margin-top:4px;text-shadow:0 2px 8px rgba(0,0,0,0.6);">
                ${state.userTeamName.toUpperCase()} JUARA!
              </h2>
            </div>

            <div class="end-pitch-stage">
              <canvas id="endTourneyPitchCanvas"></canvas>
            </div>

            <div class="gokil-quote-box">
              ${gokilText}
              <div style="margin-top:4px;color:#6ee7b7;font-weight:800;font-size:10px;">
                Koleksi Trofi Kampung: ${state.trophies.length} Piala • Kas RW: ${formatRp(state.cash)}
              </div>
            </div>

            <div class="grid-2" style="width:100%;z-index:2;">
              <button class="btn btn-sec" id="btnViewBracketEnd">Lihat Bagan</button>
              <button class="btn btn-amber" id="btnContinueNextMonth">Lanjut September ${state.year}</button>
            </div>
          </div>
        `;
      } else {
        main.innerHTML = `
          <div class="elim-sad-wrap">
            <div style="z-index:2;width:100%;">
              <div class="badge" style="background:#7f1d1d;color:#fca5a5;font-size:10px;padding:3px 10px;">GUGUR DI ${elimStageLabel.toUpperCase()}</div>
              <h2 style="font-size:16px;font-weight:900;color:#fca5a5;margin-top:4px;text-shadow:0 2px 8px rgba(0,0,0,0.6);">
                LANGKAH ${state.userShortRw.toUpperCase()} TERHENTI!
              </h2>
            </div>

            <div class="end-pitch-stage">
              <canvas id="endTourneyPitchCanvas"></canvas>
            </div>

            <div class="elim-quote-box">
              <strong>${state.userTeamName}</strong> tersingkir di ${elimStageLabel}. Juara RW Cup ${state.year} diraih oleh <strong>${champName}</strong>.
              <div style="margin-top:4px;color:#6ee7b7;font-weight:700;font-size:10px;">
                Evaluasi skuad & balas dendam di RW Cup ${state.year + 1}!
              </div>
            </div>

            <div class="grid-2" style="width:100%;z-index:2;">
              <button class="btn btn-sec" id="btnViewBracketEnd">Lihat Bagan</button>
              <button class="btn" id="btnContinueNextMonth">Lanjut September ${state.year}</button>
            </div>
          </div>
        `;
      }

      startEndTourneyPitchAnimation(isChamp);

      document.getElementById("btnViewBracketEnd").onclick = () => {
        SFX.click();
        stopEndTourneyPitchAnimation();
        currentTab = "table";
        render();
      };
      document.getElementById("btnContinueNextMonth").onclick = () => {
        SFX.click();
        stopEndTourneyPitchAnimation();
        state.monthIdx = 8;
        state.weekInMonth = 1;
        state.stage = "PRESEASON";
        state.finished = false;
        state.eliminated = false;
        state.eliminatedStage = "";
        state.showChampCelebration = false;
        state.bonBids = generateBonMarketBids(state.userShortRw);
        applyMonthlyOverallFluctuation();
        saveGame();
        render();
        showToast(`Memasuki September ${state.year} — Persiapan Musim ${state.year + 1}!`);
      };
      return;
    }

    const isTourneyMonth = isAugustTournamentActive();
    const tourneySlot = isTourneyMonth ? getUserCurrentMatchSlot() : null;
    const tourneyOpp = isTourneyMonth ? getOpponentFromSlot(tourneySlot) : null;
    const stageShort = isTourneyMonth ? getStageShortLabel(state.stage) : "";

    const monthName = MONTHS_ID[state.monthIdx];
    const monthsToAug = state.monthIdx < 7 ? 7 - state.monthIdx : 12 - state.monthIdx + 7;
    const activeMatchOpp = isTourneyMonth && tourneyOpp
      ? tourneyOpp
      : (RIVALS.find((r) => r.id === state.friendlyOppId) || RIVALS[1]);
    const friendlyOpp = activeMatchOpp;
    const userOvr = getBaseSquadOverall();
    const oppOvr = getRivalRating(activeMatchOpp.id);
    const avgStam = getAvgStarterStamina();
    const oppNum = activeMatchOpp.shortName.replace(/\D/g, "") || "02";

    const pitchCost = state.facilities.pitch * 180000;
    const sponsorCost = state.facilities.sponsor * 200000;
    const posCost = state.facilities.poskamling * 160000;
    const currentWeekKey = `${state.year}-${state.monthIdx}-${state.weekInMonth}`;
    const friendlyDoneThisWeek = state.friendlyPlayedWeekKey === currentWeekKey;
    ensureWeeklyActivityTracker();
    const actTrainDone = hasUsedWeeklyActivity("train");
    const actFundDone = hasUsedWeeklyActivity("fundraise");
    const actKopiDone = hasUsedWeeklyActivity("kopi");
    const actDrinkDone = hasUsedWeeklyActivity("drink");
    const actMassageDone = hasUsedWeeklyActivity("massage");
    const actEventDone = hasUsedWeeklyActivity("event");
    const allSixDone = areAllSixActivitiesUsedThisWeek();
    const anyActivityDone = (state.weeklyActivityLog && state.weeklyActivityLog.usedIds.length > 0) || friendlyDoneThisWeek;

    const getActBtnStyle = (done) =>
      done
        ? "padding:5px 7px;font-size:10px;opacity:0.38;filter:brightness(0.68);cursor:not-allowed;"
        : "padding:5px 7px;font-size:10px;";

    main.innerHTML = `
      <div class="card card-grow" style="justify-content:flex-start;gap:4px;overflow-y:auto;">
        <div>
          <div class="cal-strip">
            <span><strong>${monthName} ${state.year}</strong> • ${isTourneyMonth ? "Babak " + stageShort : "Minggu ke-" + state.weekInMonth + "/4"}</span>
            <span class="cal-pill">${isTourneyMonth ? "RW CUP BERLANGSUNG" : monthsToAug + " Bln ke RW Cup"}</span>
          </div>

          <div class="card-title" style="margin-bottom:4px;">
            <span>${isTourneyMonth ? `RW Cup ${state.year}` : "Laga Persahabatan & Pemanasan"}</span>
            <span class="badge">OVR ${userOvr.toFixed(1)} • Stm ${avgStam}%</span>
          </div>

          <div class="jersey-matchup-box" style="padding:6px 8px;margin-bottom:5px;">
            <div class="jersey-row">
              <div class="jersey-side">
                ${renderJerseySvg(state.userKit, "user_home")}
                <div class="jersey-team-name">${state.userShortRw}</div>
                <div class="jersey-team-sub">OVR ${userOvr.toFixed(1)}</div>
              </div>
              <div class="vs-center-col">
                <div class="vs-badge">VS</div>
                <div class="vs-week-pill">${isTourneyMonth && stageShort ? stageShort : "Uji Coba"}</div>
              </div>
              <div class="jersey-side">
                ${renderJerseySvg(friendlyOpp.kit, `fr_${oppNum}`)}
                <div class="jersey-team-name">${friendlyOpp.shortName}</div>
                <div class="jersey-team-sub">OVR ${oppOvr.toFixed(1)}</div>
              </div>
            </div>
            <div class="next-match-sub">${isTourneyMonth && tourneyOpp ? `${stageShort} • Lawan: ${friendlyOpp.shortName} (OVR ${oppOvr.toFixed(1)})` : `Lawan: ${friendlyOpp.shortName} (OVR ${oppOvr.toFixed(1)})`}</div>
          </div>

          ${isTourneyMonth && tourneyOpp ? `
            <div style="margin-bottom:6px;">
              <button type="button" class="btn" style="padding:7px 8px;font-size:11px;" id="btnKickOff">
                Tanding ${stageShort} vs ${tourneyOpp.shortName}
              </button>
            </div>
          ` : `
            <div class="grid-2" style="margin-bottom:6px;">
              <button type="button" class="btn ${friendlyDoneThisWeek ? "btn-sec" : ""}" style="padding:7px 8px;font-size:11px;${friendlyDoneThisWeek ? "opacity:0.42;filter:brightness(0.75);" : ""}" id="btnFriendlyMatch" ${friendlyDoneThisWeek ? "disabled" : ""}>${friendlyDoneThisWeek ? "Uji Coba Selesai" : "Main Uji Coba (-Rp 25rb)"}</button>
              <button type="button" class="btn btn-amber" style="padding:7px 8px;font-size:11px;" id="btnNextWeek">Lanjut Minggu Depan</button>
            </div>
          `}

          <div class="card-title" style="margin-bottom:4px;">
            <span>Upgrade Fasilitas Kampung</span>
            <span class="badge">${state.trophies.length} Trofi</span>
          </div>
          <div class="facility-grid" style="margin-bottom:4px;">
            <div class="fac-card">
              <div class="fac-title">Lapangan</div>
              <div class="fac-lvl">Lv.${state.facilities.pitch} (+Skill)</div>
              <button class="fac-btn" id="btnUpPitch">Up ${formatRp(pitchCost)}</button>
            </div>
            <div class="fac-card">
              <div class="fac-title">Sponsor</div>
              <div class="fac-lvl">Lv.${state.facilities.sponsor} (+Kas/W)</div>
              <button class="fac-btn" id="btnUpSponsor">Up ${formatRp(sponsorCost)}</button>
            </div>
            <div class="fac-card">
              <div class="fac-title">Poskamling</div>
              <div class="fac-lvl">Lv.${state.facilities.poskamling} (+Stm)</div>
              <button class="fac-btn" id="btnUpPos">Up ${formatRp(posCost)}</button>
            </div>
          </div>

          ${renderRwIssueBox()}
          ${renderSpandukIklanBox()}
        </div>

        <div>
          <div class="card-title" style="margin-bottom:4px;">
            <span>Aktivitas & Cari Dana (6 Opsi)</span>
            <span class="badge">${state.weeklyActivityLog.usedIds.length}/6</span>
          </div>
          <div class="grid-2">
            <button type="button" class="btn btn-sec" style="${getActBtnStyle(actTrainDone)}" id="btnTrainSquad" ${actTrainDone ? "disabled" : ""}>
              Latihan Sore Tim<br>
              <span style="font-size:8.5px;color:${actTrainDone ? "#94a3b8" : "#38bdf8"};">${actTrainDone ? "Sudah Dipakai Minggu Ini" : "-Rp 20rb (+0.08% OVR)"}</span>
            </button>
            <button type="button" class="btn btn-sec" style="${getActBtnStyle(actFundDone)}" id="btnFundraise" ${actFundDone ? "disabled" : ""}>
              Bazar & Jimpitan<br>
              <span style="font-size:8.5px;color:${actFundDone ? "#94a3b8" : "#6ee7b7"};">${actFundDone ? "Sudah Dipakai Minggu Ini" : "+Kas Warga"}</span>
            </button>
            <button type="button" class="btn btn-sec" style="${getActBtnStyle(actKopiDone)}" id="btnKopi" ${actKopiDone ? "disabled" : ""}>
              Ngopi Bareng Warga<br>
              <span style="font-size:8.5px;color:${actKopiDone ? "#94a3b8" : "var(--muted)"};">${actKopiDone ? "Sudah Dipakai Minggu Ini" : "-Rp 50rb (+12% Moral)"}</span>
            </button>
            <button type="button" class="btn btn-sec" style="${getActBtnStyle(actDrinkDone)}" id="btnDrink" ${actDrinkDone ? "disabled" : ""}>
              Beli Air Dus<br>
              <span style="font-size:8.5px;color:${actDrinkDone ? "#94a3b8" : "var(--muted)"};">${actDrinkDone ? "Sudah Dipakai Minggu Ini" : "-Rp 40rb (+15 Stamina)"}</span>
            </button>
            <button type="button" class="btn btn-sec" style="${getActBtnStyle(actMassageDone)}" id="btnMassagePre" ${actMassageDone ? "disabled" : ""}>
              Panggil Tukang Urut<br>
              <span style="font-size:8.5px;color:${actMassageDone ? "#94a3b8" : "var(--muted)"};">${actMassageDone ? "Sudah Dipakai Minggu Ini" : "-Rp 75rb (Sembuh Cedera)"}</span>
            </button>
            <button type="button" class="btn btn-sec" style="${getActBtnStyle(actEventDone)}" id="btnEvent" ${actEventDone ? "disabled" : ""}>
              Cek Situasi Kampung<br>
              <span style="font-size:8.5px;color:${actEventDone ? "#94a3b8" : "#fde047"};">${actEventDone ? "Sudah Dipakai Minggu Ini" : "Event Acak Gokil"}</span>
            </button>
          </div>
        </div>
      </div>
    `;

    const btnFriendlyEl = document.getElementById("btnFriendlyMatch");
    if (btnFriendlyEl) {
      btnFriendlyEl.onclick = () => {
        if (friendlyDoneThisWeek) return;
        if (state.cash < 25000) return alert("Kas RW kurang buat sewa bola & air uji coba (Rp 25.000)!");
        startMatch(friendlyOpp, null, true);
      };
    }

    const btnNextWeekEl = document.getElementById("btnNextWeek");
    if (btnNextWeekEl) {
      btnNextWeekEl.onclick = () => {
        SFX.click();
        playActivityLoading("event", () => {
          advanceCalendarWeek({
            isIdleSkip: !anyActivityDone,
            showRecap: true,
            allActivitiesDone: allSixDone
          });
          saveGame();
          render();
        });
      };
    }

    document.getElementById("btnTrainSquad").onclick = () => {
      if (actTrainDone) return;
      if (state.cash < 20000) return alert("Kas RW kurang buat beli air & rompi latihan (Rp 20.000)!");
      if (avgStam < 35) return alert("Stamina pemain terlalu lelah untuk latihan fisik!");
      SFX.upgrade();
      playActivityLoading("train", () => {
        state.cash -= 20000;
        state.weeklyTrainedCount = 1;
        markWeeklyActivityUsed("train");
        const microGain = Number((0.06 + state.facilities.pitch * 0.015 + Math.random() * 0.025).toFixed(2));
        state.players.forEach((p) => {
          if (p.wage === 0) {
            p.skill = Number(Math.min(85.0, (p.skill || 66) + microGain).toFixed(2));
          }
          p.stamina = Math.max(20, p.stamina - 6);
        });
        state.morale = Math.min(100, state.morale + 3);
        pushDynamicFeedPost({
          tag: "Latihan Skuad",
          text: `Sesi latihan ${state.userTeamName} tuntas! Skill lokal naik +${microGain.toFixed(2)} poin (OVR ${getBaseSquadOverall().toFixed(1)}) dan moral +3%.`,
          likes: 21,
          comments: 5
        });
        saveGame();
        render();
        showToast(`Latihan sukses! Overall tim naik +${microGain.toFixed(2)} poin (OVR ${getBaseSquadOverall().toFixed(1)})`);
      });
    };

    document.getElementById("btnFundraise").onclick = () => {
      if (actFundDone) return;
      SFX.upgrade();
      playActivityLoading("event", () => {
        const gain = 95000 + state.facilities.sponsor * 30000 + Math.floor(Math.random() * 45000);
        state.cash += gain;
        state.morale = Math.min(100, state.morale + 5);
        markWeeklyActivityUsed("fundraise");
        pushDynamicFeedPost({
          tag: "Cari Dana RW",
          text: `Bazar & jimpitan warga ${state.userShortRw} berjalan lancar! Kas RW bertambah +${formatRp(gain)} dan moral tim naik +5%.`,
          likes: 27,
          comments: 6
        });
        saveGame();
        render();
        showToast(`Bazar & Jimpitan Warga sukses! Kas +${formatRp(gain)} & Moral +5%`);
      });
    };

    document.getElementById("btnUpPitch").onclick = () => {
      if (state.cash < pitchCost) return alert("Kas RW belum cukup untuk renovasi lapangan!");
      state.cash -= pitchCost;
      state.facilities.pitch += 1;
      state.players.forEach((p) => {
        if (p.wage === 0) p.skill = Number(Math.min(85.0, (p.skill || 66) + 0.15).toFixed(2));
      });
      SFX.upgrade();
      saveGame();
      render();
      showToast(`Lapangan Latihan naik ke Lv.${state.facilities.pitch}! Overall lokal +0.15!`);
    };

    document.getElementById("btnUpSponsor").onclick = () => {
      if (state.cash < sponsorCost) return alert("Kas RW belum cukup untuk buka lapak sponsor!");
      state.cash -= sponsorCost;
      state.facilities.sponsor += 1;
      SFX.upgrade();
      saveGame();
      render();
      showToast(`Warung Sponsor naik ke Lv.${state.facilities.sponsor}! Pemasukan mingguan naik!`);
    };

    document.getElementById("btnUpPos").onclick = () => {
      if (state.cash < posCost) return alert("Kas RW belum cukup untuk upgrade poskamling!");
      state.cash -= posCost;
      state.facilities.poskamling += 1;
      state.players.forEach((p) => (p.stamina = Math.min(100, p.stamina + 10)));
      SFX.upgrade();
      saveGame();
      render();
      showToast(`Poskamling Pemulihan naik ke Lv.${state.facilities.poskamling}! Pemulihan stamina makin cepat!`);
    };

    document.getElementById("btnDrink").onclick = () => {
      if (actDrinkDone) return;
      if (state.cash < 40000) return alert("Kas RW kurang buat beli air mineral!");
      SFX.upgrade();
      playActivityLoading("drink", () => {
        state.cash -= 40000;
        markWeeklyActivityUsed("drink");
        state.players.forEach((p) => (p.stamina = Math.min(100, p.stamina + 15)));
        pushDynamicFeedPost({
          tag: "Logistik Air",
          text: `Stok air mineral dus mendarat di markas ${state.userShortRw}! Stamina seluruh pemain pulih +15% siap digeber.`,
          likes: 19,
          comments: 3
        });
        saveGame();
        render();
        showToast("Stamina seluruh skuad bertambah +15!");
      });
    };

    document.getElementById("btnKopi").onclick = () => {
      if (actKopiDone) return;
      if (state.cash < 50000) return alert("Kas RW kurang buat traktir kopi & gorengan!");
      SFX.upgrade();
      playActivityLoading("kopi", () => {
        state.cash -= 50000;
        markWeeklyActivityUsed("kopi");
        state.morale = Math.min(100, state.morale + 12);
        pushDynamicFeedPost({
          tag: "Kopi & Gorengan",
          text: `Nongkrong kopi & gorengan bareng warga bikin suasana ${state.userShortRw} makin guyub! Moral skuad naik +12%.`,
          likes: 33,
          comments: 9
        });
        saveGame();
        render();
        showToast("Moral & kekompakan warga naik +12%!");
      });
    };

    document.getElementById("btnMassagePre").onclick = () => {
      if (actMassageDone) return;
      const injuredCount = state.players.filter((p) => p.injured).length;
      if (injuredCount === 0) return alert("Nggak ada pemain yang keseleo saat ini.");
      if (state.cash < 75000) return alert("Kas RW nggak cukup bayar tukang urut!");
      SFX.upgrade();
      playActivityLoading("massage", () => {
        state.cash -= 75000;
        markWeeklyActivityUsed("massage");
        state.players.forEach((p) => (p.injured = false));
        pushDynamicFeedPost({
          tag: "Tukang Urut",
          text: `Tukang urut langganan ${state.userShortRw} sudah turun tangan! Pemain yang keseleo kini pulih dan siap merumput lagi.`,
          likes: 24,
          comments: 4
        });
        saveGame();
        render();
        showToast("Pemain keseleo sudah pulih & siap tanding!");
      });
    };

    document.getElementById("btnEvent").onclick = () => {
      if (actEventDone) return;
      SFX.click();
      playActivityLoading("event", () => {
        markWeeklyActivityUsed("event");
        pushDynamicFeedPost({
          tag: "Event Kampung",
          text: `Ada kejutan event kampung seru di sekitar ${state.userShortRw} pekan ini! Warga ikut meramaikan dinamika tim.`,
          likes: 29,
          comments: 7
        });
        saveGame();
        triggerRandomEvent();
      });
    };

    const btnKickOffEl = document.getElementById("btnKickOff");
    if (btnKickOffEl) {
      btnKickOffEl.disabled = false;
      btnKickOffEl.onclick = () => {
        if (liveMatch || btnKickOffEl.dataset.starting === "1") return;
        const slot = tourneySlot || getUserCurrentMatchSlot() || (state.bracket && !state.bracket.playoff.played ? state.bracket.playoff : null);
        let opp = tourneyOpp || getOpponentFromSlot(slot);
        if (!opp && slot) {
          const oppRef = (slot.home && slot.home.isUser) ? slot.away : slot.home;
          if (oppRef) opp = RIVALS.find((r) => r.id === oppRef.id) || RIVALS[0];
        }
        if (!opp) return;
        btnKickOffEl.dataset.starting = "1";
        btnKickOffEl.disabled = true;
        startMatch(opp, slot, false);
      };
    }

    applySpandukIklanToDom();

    const issueBoxEl = document.getElementById("rwIssueBox");
    if (issueBoxEl) {
      issueBoxEl.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        SFX.click();
        openAllRwIssuesModal();
      };
    }
  }

  function triggerRandomEvent() {
    const ev = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
    const optsHtml = ev.options
      .map(
        (o, idx) =>
          `<button class="btn ${idx === 0 ? "" : "btn-sec"}" style="margin-top:8px;" data-ev-idx="${idx}">${o.text}</button>`
      )
      .join("");

    showModal(`
      <h3 style="margin-bottom:8px;font-size:15px;">${ev.title}</h3>
      <p style="font-size:12.5px;color:var(--muted);line-height:1.45;margin-bottom:10px;">${ev.desc}</p>
      ${optsHtml}
    `);

    document.querySelectorAll("[data-ev-idx]").forEach((btn) => {
      btn.onclick = () => {
        SFX.click();
        const chosen = ev.options[Number(btn.getAttribute("data-ev-idx"))];
        state.cash += chosen.cash || 0;
        state.morale = Math.max(10, Math.min(100, state.morale + (chosen.morale || 0)));
        if (chosen.staminaDelta) {
          state.players.forEach((p) => {
            p.stamina = Math.max(20, p.stamina + chosen.staminaDelta);
          });
        }
        if (chosen.skillDelta) {
          state.players.forEach((p) => {
            if (p.wage === 0) {
              p.skill = Number(Math.min(85.0, (p.skill || 66) + chosen.skillDelta).toFixed(2));
            }
          });
        }
        saveGame();
        closeModal();
        render();
      };
    });
  }

  function createVisualState() {
    const xi = getStartingEleven();
    const starter = xi.find((p) => p.role === "STRIKER") || xi[0] || { name: "Agus Knalpot" };
    return {
      ball: {
        x: 0.5,
        y: 0.5,
        fromX: 0.5,
        fromY: 0.5,
        targetX: 0.5,
        targetY: 0.5,
        arcHeight: 0,
        progress: 1,
        spin: 0
      },
      arrow: {
        active: false,
        x1: 0.5,
        y1: 0.5,
        x2: 0.5,
        y2: 0.5,
        color: "#34d399"
      },
      holderText: `Kick-Off! Bola di kaki ${starter.name} (${state.userShortRw})`,
      holderTeam: "USER",
      flashText: "",
      flashTimer: 0
    };
  }

  function updateBallVisual(m, opts) {
    if (!m || !m.visual) return;
    const v = m.visual;
    v.ball.fromX = v.ball.x;
    v.ball.fromY = v.ball.y;
    v.ball.targetX = Math.max(0.03, Math.min(0.97, opts.tx));
    v.ball.targetY = Math.max(0.08, Math.min(0.92, opts.ty));
    v.ball.arcHeight = opts.arc || 14;
    v.ball.progress = 0;

    v.arrow.active = opts.showArrow !== false;
    v.arrow.x1 = v.ball.fromX;
    v.arrow.y1 = v.ball.fromY;
    v.arrow.x2 = v.ball.targetX;
    v.arrow.y2 = v.ball.targetY;
    v.arrow.color = opts.arrowColor || (opts.team === "OPP" ? "#f87171" : "#34d399");

    v.holderText = opts.caption;
    v.holderTeam = opts.team || "USER";

    if (opts.flash) {
      v.flashText = opts.flash;
      v.flashTimer = 55;
    }
  }

  function triggerGoalKickOff(m, concedingTeam) {
    if (!m) return;
    m.kickoffPaused = true;
    m.kickoffTeam = concedingTeam;
    if (matchTimer) {
      clearInterval(matchTimer);
      matchTimer = null;
    }
    if (kickoffResumeTimer) {
      clearTimeout(kickoffResumeTimer);
      kickoffResumeTimer = null;
    }

    const isUserKickoff = concedingTeam === "USER";
    const teamLabel = isUserKickoff ? state.userShortRw : m.opp.shortName;

    if (m.visual) {
      m.visual.ball.x = 0.5;
      m.visual.ball.y = 0.5;
      m.visual.ball.fromX = 0.5;
      m.visual.ball.fromY = 0.5;
      m.visual.ball.targetX = 0.5;
      m.visual.ball.targetY = 0.5;
      m.visual.ball.arcHeight = 6;
      m.visual.ball.progress = 1;
      m.visual.arrow.active = false;
      m.visual.holderText = "Kick-Off";
      m.visual.holderTeam = isUserKickoff ? "USER" : "OPP";
      m.visual.flashText = "Kick-Off";
      m.visual.flashTimer = 60;
    }

    m.logs.unshift(`<span class="log-half">${m.minute}' KICK-OFF (${teamLabel})!</span>`);
    SFX.whistle(false);
    renderLiveMatch();

    const waitMs = Math.max(1200, Math.round(getTickMs() * 0.9));
    kickoffResumeTimer = setTimeout(() => {
      kickoffResumeTimer = null;
      if (!liveMatch || liveMatch !== m || liveMatch.paused) return;
      if (liveMatch.phase !== "FIRST_HALF" && liveMatch.phase !== "SECOND_HALF") return;

      m.kickoffPaused = false;
      updateBallVisual(m, {
        tx: isUserKickoff ? 0.62 : 0.38,
        ty: 0.5,
        arc: 6,
        showArrow: true,
        team: isUserKickoff ? "USER" : "OPP",
        arrowColor: isUserKickoff ? "#34d399" : "#f87171",
        caption: "Kick-Off"
      });
      renderLiveMatch();

      if (m.phase === "FIRST_HALF") runFirstHalf();
      else if (m.phase === "SECOND_HALF") runSecondHalfLoop();
    }, waitMs);
  }

  function projectPitch25D(nx, ny, w, h) {
    const topY = h * 0.16;
    const botY = h * 0.77;
    const sy = topY + ny * (botY - topY);

    const topHalfW = w * 0.37;
    const botHalfW = w * 0.465;
    const halfW = topHalfW + ny * (botHalfW - topHalfW);
    const sx = w * 0.5 + (nx - 0.5) * 2 * halfW;
    const scale = 0.78 + ny * 0.34;
    return { sx, sy, scale };
  }

  function drawArrow25D(ctx, x1, y1, x2, y2, color, dpr) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist < dpr * 8) return;

    const angle = Math.atan2(dy, dx);
    const headLen = Math.max(8, dpr * 9);

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(2.2, dpr * 2.4);
    ctx.setLineDash([dpr * 6, dpr * 4]);
    ctx.lineDashOffset = -(performance.now() * 0.04) % 40;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - Math.cos(angle) * (headLen * 0.7), y2 - Math.sin(angle) * (headLen * 0.7));
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function startPitchAnimation() {
    if (animFrameId) cancelAnimationFrame(animFrameId);

    const step = () => {
      const canvas = document.getElementById("pitchCanvas");
      if (!canvas || !liveMatch || !liveMatch.visual) {
        animFrameId = null;
        return;
      }

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const targetW = Math.round(rect.width * dpr);
        const targetH = Math.round(rect.height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
      }

      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;
      const v = liveMatch.visual;

      if (!liveMatch.paused && v.ball.progress < 1) {
        v.ball.progress = Math.min(1, v.ball.progress + 0.025);
        const ease = 1 - Math.pow(1 - v.ball.progress, 3);
        v.ball.x = v.ball.fromX + (v.ball.targetX - v.ball.fromX) * ease;
        v.ball.y = v.ball.fromY + (v.ball.targetY - v.ball.fromY) * ease;
        v.ball.spin += 0.18;
      }

      ctx.clearRect(0, 0, w, h);

      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.22);
      skyGrad.addColorStop(0, "#090d16");
      skyGrad.addColorStop(1, "#1e293b");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      const tl = projectPitch25D(0, 0, w, h);
      const tr = projectPitch25D(1, 0, w, h);
      const br = projectPitch25D(1, 1, w, h);
      const bl = projectPitch25D(0, 1, w, h);

      ctx.fillStyle = "#334155";
      ctx.fillRect(tl.sx, tl.sy - dpr * 10, tr.sx - tl.sx, dpr * 10);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(tl.sx, tl.sy - dpr * 10, tr.sx - tl.sx, dpr * 4.5);
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(tl.sx, tl.sy - dpr * 5.5, tr.sx - tl.sx, dpr * 4.5);

      ctx.beginPath();
      ctx.moveTo(bl.sx, bl.sy);
      ctx.lineTo(br.sx, br.sy);
      ctx.lineTo(br.sx, br.sy + dpr * 9);
      ctx.lineTo(bl.sx, bl.sy + dpr * 9);
      ctx.closePath();
      ctx.fillStyle = "#3f2e21";
      ctx.fill();

      const stripes = 10;
      for (let i = 0; i < stripes; i++) {
        const nx0 = i / stripes;
        const nx1 = (i + 1) / stripes;
        const p00 = projectPitch25D(nx0, 0, w, h);
        const p10 = projectPitch25D(nx1, 0, w, h);
        const p11 = projectPitch25D(nx1, 1, w, h);
        const p01 = projectPitch25D(nx0, 1, w, h);

        ctx.beginPath();
        ctx.moveTo(p00.sx, p00.sy);
        ctx.lineTo(p10.sx, p10.sy);
        ctx.lineTo(p11.sx, p11.sy);
        ctx.lineTo(p01.sx, p01.sy);
        ctx.closePath();
        ctx.fillStyle = i % 2 === 0 ? "#15803d" : "#166534";
        ctx.fill();
      }

      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = Math.max(1.5, dpr * 1.5);
      ctx.beginPath();
      ctx.moveTo(tl.sx, tl.sy);
      ctx.lineTo(tr.sx, tr.sy);
      ctx.lineTo(br.sx, br.sy);
      ctx.lineTo(bl.sx, bl.sy);
      ctx.closePath();
      ctx.stroke();

      const midTop = projectPitch25D(0.5, 0, w, h);
      const midBot = projectPitch25D(0.5, 1, w, h);
      ctx.beginPath();
      ctx.moveTo(midTop.sx, midTop.sy);
      ctx.lineTo(midBot.sx, midBot.sy);
      ctx.stroke();

      const center = projectPitch25D(0.5, 0.5, w, h);
      ctx.beginPath();
      ctx.ellipse(center.sx, center.sy, w * 0.085, h * 0.095, 0, 0, Math.PI * 2);
      ctx.stroke();

      const drawPenaltyBox = (isLeft) => {
        const xStart = isLeft ? 0 : 0.84;
        const xEnd = isLeft ? 0.16 : 1;
        const b00 = projectPitch25D(xStart, 0.22, w, h);
        const b10 = projectPitch25D(xEnd, 0.22, w, h);
        const b11 = projectPitch25D(xEnd, 0.78, w, h);
        const b01 = projectPitch25D(xStart, 0.78, w, h);

        ctx.beginPath();
        ctx.moveTo(b00.sx, b00.sy);
        ctx.lineTo(b10.sx, b10.sy);
        ctx.lineTo(b11.sx, b11.sy);
        ctx.lineTo(b01.sx, b01.sy);
        ctx.closePath();
        ctx.stroke();
      };
      drawPenaltyBox(true);
      drawPenaltyBox(false);

      const drawGoal3D = (isLeft) => {
        const gx = isLeft ? 0 : 1;
        const dir = isLeft ? -1 : 1;
        const postTop = projectPitch25D(gx, 0.38, w, h);
        const postBot = projectPitch25D(gx, 0.62, w, h);
        const goalH = dpr * 16;
        const depth = dpr * 11 * dir;

        ctx.save();
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = Math.max(1.8, dpr * 1.8);

        ctx.fillStyle = "rgba(255,255,255,0.14)";
        ctx.beginPath();
        ctx.moveTo(postTop.sx, postTop.sy - goalH);
        ctx.lineTo(postTop.sx + depth, postTop.sy - goalH * 0.75);
        ctx.lineTo(postBot.sx + depth, postBot.sy - goalH * 0.75);
        ctx.lineTo(postBot.sx, postBot.sy - goalH);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(postTop.sx, postTop.sy);
        ctx.lineTo(postTop.sx, postTop.sy - goalH);
        ctx.lineTo(postBot.sx, postBot.sy - goalH);
        ctx.lineTo(postBot.sx, postBot.sy);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(postTop.sx, postTop.sy);
        ctx.lineTo(postTop.sx + depth, postTop.sy - goalH * 0.75);
        ctx.moveTo(postBot.sx, postBot.sy);
        ctx.lineTo(postBot.sx + depth, postBot.sy - goalH * 0.75);
        ctx.stroke();
        ctx.restore();
      };
      drawGoal3D(true);
      drawGoal3D(false);

      if (v.arrow.active) {
        const aStart = projectPitch25D(v.arrow.x1, v.arrow.y1, w, h);
        const aEnd = projectPitch25D(v.arrow.x2, v.arrow.y2, w, h);
        drawArrow25D(ctx, aStart.sx, aStart.sy, aEnd.sx, aEnd.sy, v.arrow.color, dpr);
      }

      const ballProj = projectPitch25D(v.ball.x, v.ball.y, w, h);
      const bounceOffset = Math.sin(v.ball.progress * Math.PI) * (v.ball.arcHeight * dpr * 0.55);
      const ballRadius = Math.max(5.5, dpr * 6.2 * ballProj.scale);

      ctx.beginPath();
      ctx.ellipse(
        ballProj.sx,
        ballProj.sy + dpr * 2,
        ballRadius * (1 - (bounceOffset / (dpr * 45)) * 0.35),
        ballRadius * 0.5,
        0,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
      ctx.fill();

      const bx = ballProj.sx;
      const by = ballProj.sy - bounceOffset;
      ctx.beginPath();
      ctx.arc(bx, by, ballRadius, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.lineWidth = Math.max(1.3, dpr * 1.4);
      ctx.strokeStyle = "#0f172a";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(bx + Math.cos(v.ball.spin) * (ballRadius * 0.3), by + Math.sin(v.ball.spin) * (ballRadius * 0.3), ballRadius * 0.32, 0, Math.PI * 2);
      ctx.fillStyle = "#1e293b";
      ctx.fill();

      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.font = `bold ${Math.round(dpr * 9.5)}px sans-serif`;
      ctx.textAlign = "left";
      ctx.fillText(`◀ Gawang ${state.userShortRw}`, tl.sx + dpr * 4, tl.sy - dpr * 15);
      ctx.textAlign = "right";
      ctx.fillText(`Gawang ${liveMatch.opp.shortName} ▶`, tr.sx - dpr * 4, tr.sy - dpr * 15);

      if (v.flashTimer > 0 && v.flashText) {
        if (!liveMatch.paused) v.flashTimer--;
        ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
        const boxW2 = Math.min(w * 0.65, dpr * 185);
        const boxH2 = dpr * 24;
        ctx.fillRect(w / 2 - boxW2 / 2, dpr * 6, boxW2, boxH2);
        ctx.fillStyle = "#fde047";
        ctx.font = `bold ${Math.round(dpr * 11)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(v.flashText, w / 2, dpr * 6 + boxH2 / 2);
      }

      const barY = h * 0.835;
      const barH = h * 0.145;
      ctx.fillStyle = v.holderTeam === "OPP" ? "rgba(127, 29, 29, 0.92)" : "rgba(6, 78, 59, 0.92)";
      ctx.fillRect(w * 0.03, barY, w * 0.94, barH);
      ctx.strokeStyle = v.holderTeam === "OPP" ? "#f87171" : "#34d399";
      ctx.lineWidth = Math.max(1, dpr * 1.2);
      ctx.strokeRect(w * 0.03, barY, w * 0.94, barH);

      ctx.fillStyle = "#f8fafc";
      ctx.font = `bold ${Math.round(dpr * 11)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const rawCaption = String(v.holderText || "");
      const isKickOffCaption = rawCaption.trim().toLowerCase() === "kick-off";
      const statusPrefix = !isKickOffCaption && liveMatch.paused ? "[PAUSE] " : "";
      ctx.fillText(`${statusPrefix}${rawCaption}`, w / 2, barY + barH / 2, w * 0.90);

      animFrameId = requestAnimationFrame(step);
    };

    animFrameId = requestAnimationFrame(step);
  }

  function setMatchSpeed(newMs) {
    SFX.click();
    state.textSpeedMs = Math.max(1000, Math.min(3000, Number(newMs)));
    saveGame();
    if (!liveMatch) return;
    if (!liveMatch.paused && !liveMatch.kickoffPaused) {
      if (liveMatch.phase === "FIRST_HALF") runFirstHalf();
      else if (liveMatch.phase === "SECOND_HALF") runSecondHalfLoop();
    }
    renderLiveMatch();
  }

  function openPauseModal() {
    if (!liveMatch || liveMatch.phase === "FULL_TIME") return;
    SFX.click();
    liveMatch.paused = true;
    if (matchTimer) clearInterval(matchTimer);
    if (kickoffResumeTimer) {
      clearTimeout(kickoffResumeTimer);
      kickoffResumeTimer = null;
    }
    selectedSubOutId = null;
    renderPauseModalContent();
  }

  function resumeMatchFromPause() {
    if (!liveMatch) return;
    SFX.click();
    liveMatch.paused = false;
    closeModal();
    if (liveMatch.kickoffPaused) {
      triggerGoalKickOff(liveMatch, liveMatch.kickoffTeam || "OPP");
      return;
    }
    renderLiveMatch();
    if (liveMatch.phase === "FIRST_HALF") runFirstHalf();
    else if (liveMatch.phase === "SECOND_HALF") runSecondHalfLoop();
  }

  function renderPauseModalContent() {
    const opp = liveMatch.opp;
    const oppTacObj = TACTICS[opp.tactic] || TACTICS.POSSESSION;
    const matchup = evaluateTacticMatchup(state.tactic, opp.tactic);
    const starters = getStartingEleven();
    const bench = getBenchPlayers();

    let subSectionHtml = "";
    if (liveMatch.subsUsed >= liveMatch.maxSubs) {
      subSectionHtml = `<p style="font-size:11px;color:#fbbf24;padding:8px;background:var(--bg);border-radius:7px;">Kuota pergantian pemain (3/3) sudah habis.</p>`;
    } else if (!selectedSubOutId) {
      subSectionHtml = `
        <div style="font-size:10.5px;color:var(--muted);margin-bottom:4px;">Tarik keluar pemain di lapangan (Sisa ganti: ${liveMatch.maxSubs - liveMatch.subsUsed}):</div>
        <div class="pause-sub-list">
          ${starters
            .map((p) => {
              const yCount = (liveMatch && liveMatch.yellowCards && liveMatch.yellowCards[p.id]) || 0;
              const isRed = Boolean(liveMatch && Array.isArray(liveMatch.redCardPlayerIds) && liveMatch.redCardPlayerIds.includes(p.id));
              const nameColor = isRed ? "#f87171" : yCount > 0 ? "#facc15" : "#f8fafc";
              const cardBadge = isRed
                ? `<span class="badge" style="background:#7f1d1d;color:#fca5a5;">KARTU MERAH</span>`
                : yCount > 0
                ? `<span class="badge" style="background:#451a03;color:#facc15;">KARTU KUNING</span>`
                : "";
              return `
            <div class="sub-slot">
              <div>
                <strong style="color:${nameColor};">${p.name}</strong> <span class="badge">${p.role}</span> ${cardBadge}
                <div style="font-size:9.5px;color:var(--muted);">OVR ${Number(p.skill).toFixed(1)} • Stamina <strong style="color:${p.stamina < 45 ? "#ef4444" : "#10b981"}">${p.stamina}%</strong></div>
              </div>
              ${
                isRed
                  ? `<button class="btn btn-sm btn-sec" disabled>Keluar</button>`
                  : `<button class="btn btn-sm btn-danger" data-sub-out="${p.id}">Tarik Keluar</button>`
              }
            </div>
          `;
            })
            .join("")}
        </div>
      `;
    } else {
      const outPlayer = starters.find((p) => p.id === selectedSubOutId);
      subSectionHtml = `
        <div style="font-size:10.5px;color:#fca5a5;margin-bottom:5px;display:flex;justify-content:space-between;align-items:center;">
          <span>Keluar: <strong>${outPlayer ? outPlayer.name : "-"}</strong></span>
          <button class="btn btn-sm btn-sec" id="btnCancelSubSelect">Batal Pilih</button>
        </div>
        <div class="pause-sub-list">
          ${
            bench.length === 0
              ? `<p style="font-size:11px;color:var(--muted);">Tidak ada pemain cadangan tersisa.</p>`
              : bench
                  .map((b) => {
                    const yCount = (liveMatch && liveMatch.yellowCards && liveMatch.yellowCards[b.id]) || 0;
                    const isRed = Boolean(liveMatch && Array.isArray(liveMatch.redCardPlayerIds) && liveMatch.redCardPlayerIds.includes(b.id));
                    const nameColor = isRed ? "#f87171" : yCount > 0 ? "#facc15" : "#f8fafc";
                    const cardBadge = isRed
                      ? `<span class="badge" style="background:#7f1d1d;color:#fca5a5;">KARTU MERAH</span>`
                      : yCount > 0
                      ? `<span class="badge" style="background:#451a03;color:#facc15;">KARTU KUNING</span>`
                      : "";
                    const cantEnter = Boolean(b.injured || isRed);
                    return `
                <div class="sub-slot">
                  <div>
                    <strong style="color:${nameColor};">${b.name}</strong> <span class="badge">${b.role}</span> ${cardBadge}
                    ${b.injured ? '<span class="badge" style="background:#7f1d1d;color:#fca5a5;">KESELEO</span>' : ""}
                    <div style="font-size:9.5px;color:${cantEnter ? "#fca5a5" : "#6ee7b7"};">OVR ${Number(b.skill).toFixed(1)} • Stamina ${b.stamina}%</div>
                  </div>
                  <button class="btn btn-sm ${cantEnter ? "btn-sec" : ""}" data-sub-in="${b.id}" ${cantEnter ? "disabled" : ""}>
                    ${isRed ? "Kartu Merah" : b.injured ? "Keseleo" : "Masukkan"}
                  </button>
                </div>
              `;
                  })
                  .join("")
          }
        </div>
      `;
    }

    showModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="font-size:14.5px;">Jeda Taktik & Pergantian (${liveMatch.minute}')</h3>
        <span class="badge">Ganti: ${liveMatch.subsUsed}/${liveMatch.maxSubs}</span>
      </div>

      <label style="font-size:10.5px;color:var(--muted);display:block;margin-bottom:2px;">Ubah Taktik (Lawan: ${oppTacObj.short} • Moral ${state.morale}% • Stm ${getAvgStarterStamina()}%)</label>
      <select id="selPauseTactic">
        ${Object.values(TACTICS).map((t) => `<option value="${t.id}" ${state.tactic === t.id ? "selected" : ""}>${t.label}</option>`).join("")}
      </select>
      <div class="tactic-hint ${matchup.cond.ok ? "" : "warn-state"}" style="margin-bottom:8px;">
        <strong>${matchup.label}</strong>
      </div>

      <div style="font-size:11.5px;font-weight:700;margin-bottom:4px;">Pergantian Pemain</div>
      ${subSectionHtml}

      <button class="btn" id="btnResumeMatch">LANJUTKAN PERTANDINGAN</button>
    `);

    document.getElementById("selPauseTactic").onchange = (e) => {
      SFX.click();
      const oldTac = TACTICS[state.tactic].short;
      state.tactic = e.target.value;
      const newTac = TACTICS[state.tactic].short;
      const newMatchup = evaluateTacticMatchup(state.tactic, opp.tactic);
      saveGame();
      liveMatch.logs.unshift(
        `<span class="log-half">${liveMatch.minute}' Taktik diubah dari ${oldTac} ke ${newTac}. (${newMatchup.label})</span>`
      );
      renderPauseModalContent();
    };

    document.querySelectorAll("[data-sub-out]").forEach((btn) => {
      btn.onclick = () => {
        SFX.click();
        selectedSubOutId = Number(btn.getAttribute("data-sub-out"));
        renderPauseModalContent();
      };
    });

    const btnCancelSub = document.getElementById("btnCancelSubSelect");
    if (btnCancelSub) {
      btnCancelSub.onclick = () => {
        SFX.click();
        selectedSubOutId = null;
        renderPauseModalContent();
      };
    }

    document.querySelectorAll("[data-sub-in]").forEach((btn) => {
      btn.onclick = () => {
        SFX.click();
        const inId = Number(btn.getAttribute("data-sub-in"));
        const pOut = state.players.find((p) => p.id === selectedSubOutId);
        const pIn = state.players.find((p) => p.id === inId);
        if (pOut && pIn && !pIn.injured && liveMatch.subsUsed < liveMatch.maxSubs) {
          pOut.isStarter = false;
          pIn.isStarter = true;
          if (pIn.wage > 0 && liveMatch.usedBonIds) {
            liveMatch.usedBonIds.add(pIn.id);
          }
          liveMatch.subsUsed += 1;
          saveGame();
          liveMatch.logs.unshift(
            `<span class="log-half">${liveMatch.minute}' PERGANTIAN PEMAIN! ${pIn.name} (${pIn.role}, Stm ${pIn.stamina}%) masuk menggantikan ${pOut.name}.</span>`
          );
          selectedSubOutId = null;
          renderPauseModalContent();
        }
      };
    });

    const logistikHtml = `
      <div style="margin-top:8px;padding:7px;border-radius:8px;background:rgba(15,23,42,0.7);border:1px solid var(--border);">
        <div style="font-size:10px;font-weight:800;color:#38bdf8;margin-bottom:5px;display:flex;justify-content:space-between;">
          <span>Logistik & Tambah Stamina Skuad</span>
          <span style="color:#34d399;">Kas: ${formatRp(state.cash)}</span>
        </div>
        <div class="grid-2">
          <button type="button" class="btn btn-sm btn-sec" id="btnMatchEsTeh">Es Teh & Gorengan<br><span style="font-size:9px;color:#38bdf8;">-Rp 25rb (+10 Stm)</span></button>
          <button type="button" class="btn btn-sm btn-sec" id="btnMatchAirDus">Beli Air Dus<br><span style="font-size:9px;color:#6ee7b7;">-Rp 40rb (+15 Stm)</span></button>
        </div>
      </div>
    `;

    const resumeBtnEl = document.getElementById("btnResumeMatch");
    if (resumeBtnEl && !document.getElementById("btnMatchAirDus")) {
      resumeBtnEl.insertAdjacentHTML("beforebegin", logistikHtml);
    }

    const btnEsTeh = document.getElementById("btnMatchEsTeh");
    if (btnEsTeh) {
      btnEsTeh.onclick = () => {
        if (state.cash < 25000) return alert("Kas RW kurang buat beli es teh & gorengan (Rp 25.000)!");
        SFX.upgrade();
        state.cash -= 25000;
        state.players.forEach((p) => {
          p.stamina = Math.min(100, p.stamina + 10);
        });
        liveMatch.logs.unshift(`<span class="log-half">${liveMatch.minute}' Logistik pinggir lapangan: Es teh & gorengan dibagikan (+10 Stamina skuad)!</span>`);
        if (typeof updateHeader === "function") updateHeader();
        saveGame();
        renderPauseModalContent();
        showToast("Stamina seluruh skuad bertambah +10!");
      };
    }

    const btnAirDus = document.getElementById("btnMatchAirDus");
    if (btnAirDus) {
      btnAirDus.onclick = () => {
        if (state.cash < 40000) return alert("Kas RW kurang buat beli air dus (Rp 40.000)!");
        SFX.upgrade();
        state.cash -= 40000;
        state.players.forEach((p) => {
          p.stamina = Math.min(100, p.stamina + 15);
        });
        liveMatch.logs.unshift(`<span class="log-half">${liveMatch.minute}' Logistik pinggir lapangan: Air mineral dus dibagikan (+15 Stamina skuad)!</span>`);
        if (typeof updateHeader === "function") updateHeader();
        saveGame();
        renderPauseModalContent();
        showToast("Stamina seluruh skuad bertambah +15!");
      };
    }

    document.getElementById("btnResumeMatch").onclick = resumeMatchFromPause;
  }

  function startMatch(opp, bracketSlot, isFriendly) {
    if (!opp) return;
    SFX.whistle(false);
    if (!Array.isArray(state.prepaidBonIds)) state.prepaidBonIds = [];
    const prepaidSet = new Set(state.prepaidBonIds);
    const bonWageTotal = isFriendly
      ? 0
      : state.players.reduce((s, p) => s + ((p.wage > 0 && !prepaidSet.has(p.id)) ? p.wage : 0), 0);
    const matchCost = (isFriendly ? 25000 : 0) + bonWageTotal;
    state.cash = Math.max(0, state.cash - matchCost);
    if (!isFriendly) {
      state.prepaidBonIds = [];
    }
    saveGame();

    const matchup = evaluateTacticMatchup(state.tactic, opp.tactic);
    const oppTacObj = TACTICS[opp.tactic] || TACTICS.POSSESSION;
    const titleLabel = isFriendly ? `Uji Coba (${MONTHS_ID[state.monthIdx]} W${state.weekInMonth})` : getStageShortLabel(state.stage);
    const fullBanner = isFriendly
      ? `LAGA PERSAHABATAN PRA-MUSIM • ${MONTHS_ID[state.monthIdx]} ${state.year} Week ${state.weekInMonth}`
      : `${getStageFullLabel(state.stage)} (${state.year})`;

    const initialStarterIds = getStartingEleven().map((p) => p.id);

    liveMatch = {
      opp,
      bracketSlot,
      isFriendly: Boolean(isFriendly),
      initialStarterIds,
      usedBonIds: new Set(initialStarterIds.filter((id) => {
        const pl = state.players.find((x) => x.id === id);
        return pl && pl.wage > 0;
      })),
      stageLabel: titleLabel,
      minute: 0,
      half: 1,
      phase: "FIRST_HALF",
      paused: false,
      kickoffPaused: false,
      kickoffTeam: null,
      subsUsed: 0,
      maxSubs: 3,
      userScore: 0,
      oppScore: 0,
      yellowCards: {},
      redCardPlayerIds: [],
      redCardCount: 0,
      visual: createVisualState(),
      logs: (() => {
        const pitchConditions = [
          "Kondisi lapangan berangin sepoi dari arah sawah, bola lambung bisa sedikit melenceng!",
          "Permukaan lapangan agak berdebu di tengah, umpan datar nyusut tanah bakal lari kencang!",
          "Suasana pinggir lapangan ramai suporter warga bawa kentongan & terompet!",
          "Sore cerah bersahabat, rumput tepi lapangan agak licin bekas embun sore!",
          "Lapangan tarkam penuh gengsi—salah sedikit langsung disoraki satu kampung!"
        ];
        const condNote = pitchConditions[Math.floor(Math.random() * pitchConditions.length)];
        return [
          `<span class="log-half">0' ${fullBanner}</span>`,
          `<span class="log-half">0' Analisa Taktik: ${state.userShortRw} (OVR ${getBaseSquadOverall().toFixed(1)} • ${TACTICS[state.tactic].short}) vs ${opp.shortName} (OVR ${getRivalRating(opp.id).toFixed(1)} • ${oppTacObj.short}) → ${matchup.label}</span>`,
          `0' PRIITTT!! Kick-off babak pertama dimulai! ${isFriendly ? "Ajang pemanasan & cari saweran penonton!" : "Sistem gugur, wajib menang!"}`,
          `0' INFO LAPANGAN: ${condNote}`
        ];
      })()
    };

    renderLiveMatch();
    runFirstHalf();
  }

  function runFirstHalf() {
    if (matchTimer) clearInterval(matchTimer);
    matchTimer = setInterval(() => {
      if (!liveMatch || liveMatch.phase !== "FIRST_HALF" || liveMatch.paused || liveMatch.kickoffPaused) {
        if (!liveMatch || liveMatch.phase !== "FIRST_HALF") clearInterval(matchTimer);
        return;
      }

      liveMatch.minute += 1;
      const scoredGoal = simulateMinute(liveMatch);

      if (liveMatch.minute >= 45) {
        liveMatch.phase = "HALF_TIME";
        liveMatch.kickoffPaused = false;
        if (kickoffResumeTimer) {
          clearTimeout(kickoffResumeTimer);
          kickoffResumeTimer = null;
        }
        getStartingEleven().forEach((p) => {
          if (!p.injured) {
            p.stamina = Math.min(100, p.stamina + 5);
          }
        });
        SFX.whistle(false);
        clearInterval(matchTimer);
        updateBallVisual(liveMatch, {
          tx: 0.5,
          ty: 0.5,
          arc: 6,
          showArrow: false,
          team: "NEUTRAL",
          caption: `Half Time (45') — Turun Minum`,
          flash: "HALF TIME"
        });
        liveMatch.logs.unshift(
          `<span class="log-half">45' HALF TIME! Turun minum — stamina inti pulih +5% sambil nenggak es teh plastik & makan pisang.</span>`
        );
        renderLiveMatch();
        return;
      }

      if (!scoredGoal) {
        renderLiveMatch();
      }
    }, getTickMs());
  }

  function runSecondHalfLoop() {
    if (matchTimer) {
      clearInterval(matchTimer);
      matchTimer = null;
    }
    const tickDelay = Math.max(250, Number(getTickMs()) || 1500);
    matchTimer = setInterval(() => {
      if (!liveMatch || liveMatch.phase !== "SECOND_HALF") {
        if (matchTimer) {
          clearInterval(matchTimer);
          matchTimer = null;
        }
        return;
      }
      if (liveMatch.paused) {
        return;
      }
      if (liveMatch.kickoffPaused) {
        if (!kickoffResumeTimer) {
          liveMatch.kickoffPaused = false;
        } else {
          return;
        }
      }

      liveMatch.minute = Math.min(90, liveMatch.minute + 1);
      const scoredGoal = simulateMinute(liveMatch);

      if (liveMatch.minute >= 90) {
        liveMatch.phase = "FULL_TIME";
        liveMatch.kickoffPaused = false;
        if (kickoffResumeTimer) {
          clearTimeout(kickoffResumeTimer);
          kickoffResumeTimer = null;
        }
        if (matchTimer) {
          clearInterval(matchTimer);
          matchTimer = null;
        }
        SFX.whistle(true);
        finishMatch(liveMatch);
        updateBallVisual(liveMatch, {
          tx: 0.5,
          ty: 0.5,
          arc: 5,
          showArrow: false,
          team: "USER",
          caption: `Peluit Panjang (90') — Laga ${state.userShortRw} vs ${liveMatch.opp.shortName} Usai!`,
          flash: "FULL TIME"
        });
        renderLiveMatch();
        return;
      }

      if (!scoredGoal) {
        renderLiveMatch();
      }
    }, tickDelay);
  }

  function startSecondHalf() {
    if (!liveMatch || liveMatch.phase !== "HALF_TIME") return;
    SFX.whistle(false);
    const oppStarter = liveMatch.opp.roster[0] || "Penyerang Lawan";
    liveMatch.half = 2;
    liveMatch.phase = "SECOND_HALF";
    liveMatch.paused = false;
    liveMatch.kickoffPaused = false;
    updateBallVisual(liveMatch, {
      tx: 0.5,
      ty: 0.5,
      arc: 6,
      showArrow: false,
      team: "OPP",
      arrowColor: "#f87171",
      caption: "Kick-Off",
      flash: "Kick-Off"
    });
    liveMatch.logs.unshift(
      `<span class="log-half">46' KICK-OFF BABAK KEDUA DIMULAI! Habis nenggak es teh plastik, tenaga pemain langsung ngecas lagi!</span>`
    );
    renderLiveMatch();
    runSecondHalfLoop();
  }

  function simulateMinute(m) {
    if (m.minute > 0 && m.minute % 5 === 0) {
      const baseDrain =
        state.tactic === "HIGH_PRESS" ? 3 :
        state.tactic === "LOW_BLOCK" ? 1 : 2;
      const activeXi = getStartingEleven().filter((p) => {
        const isRed = m.redCardPlayerIds && m.redCardPlayerIds.includes(p.id);
        return !p.injured && !isRed;
      });
      activeXi.forEach((p) => {
        const extraDrain = p.id === 101 ? 0 : (Math.random() < 0.45 ? 1 : 0);
        p.stamina = Math.max(25, p.stamina - (baseDrain + extraDrain));
      });
    }

    const myRating = getTeamRating(m.opp.tactic);
    const oppRating = getRivalRating(m.opp.id);
    const cond = evaluateTacticCondition(state.tactic);
    const tempoMod =
      state.tactic === "HIGH_PRESS" ? 4 :
      state.tactic === "LOW_BLOCK" ? -6 :
      state.tactic === "COUNTER_ATTACK" ? 1 : 2;

    const atkChance = Math.max(0.012, 0.032 + (myRating + tempoMod - oppRating) * 0.0018);
    const defChance = Math.max(0.012, 0.029 + (oppRating - (myRating - (state.tactic === "LOW_BLOCK" ? 5 : 0))) * 0.0018);
    const roll = Math.random();

    const xi = getStartingEleven().filter((p) => !p.injured);
    const outfielders = xi.filter((p) => p.role !== "KIPER");
    const gk = xi.find((p) => p.role === "KIPER") || { name: "Kiper" };
    const p1 = outfielders.length ? outfielders[Math.floor(Math.random() * outfielders.length)].name : "Pemain Warga";
    const p2 = outfielders.length ? outfielders[Math.floor(Math.random() * outfielders.length)].name : "Rekan Setim";
    const oppPlayer = m.opp.roster[Math.floor(Math.random() * m.opp.roster.length)];

    if (roll < atkChance) {
      SFX.goal();
      const krisnaPlayer = xi.find((p) => p.id === 101);
      const scorerName = krisnaPlayer && Math.random() < 0.30 ? krisnaPlayer.name : p1;
      m.userScore++;
      if (!m.isFriendly) {
        recordGoalStat(scorerName, state.userShortRw, 1, 0);
        if (p2 && p2 !== p1) recordGoalStat(p2, state.userShortRw, 0, 1);
      }
      const assisterName = p2 && p2 !== scorerName ? p2 : (outfielders.find((p) => p.name !== scorerName)?.name || "Rekan Setim");
      updateBallVisual(m, {
        tx: 0.98,
        ty: 0.5,
        arc: 22,
        showArrow: true,
        team: "USER",
        arrowColor: "#fde047",
        caption: `Goal!! ${scorerName} (${state.userShortRw})`,
        flash: `Goal!! ${scorerName} (${state.userShortRw})`
      });
      const goalLines = [
        `${m.minute}' GOALLL!! ${scorerName} nendang pake dengkul apa meriam tuh?! Jala ${m.opp.name} sampai mau copot!`,
        `${m.minute}' GOL GOKIL! Umpan ${assisterName} disontek manja sama ${scorerName}, kiper ${m.opp.shortName} cuma melongo liatin es teh plastik!`,
        `${m.minute}' JLEB!! ${scorerName} ngolongin bek lawan lalu nyemes bola ke gawang ${m.opp.name}. Warga langsung joget di pinggir lapangan!`,
        `${m.minute}' GOL BERKELAS! Tendangan pisang ${scorerName} melengkung kayak sendok bakso, masuk telak ke pojok gawang ${m.opp.shortName}!`,
        `${m.minute}' DORRR!! ${scorerName} nyamber bola muntah tanpa ampun, gawang ${m.opp.shortName} bergetar sampai ke tiang bendera!`,
        `${m.minute}' SONTIKAN MAUT! Kerjasama apik bareng ${assisterName} bikin ${scorerName} berdiri bebas dan sukses menceploskan bola!`,
        `${m.minute}' GOL DRAMATIS! Bola sempat mantul tanah sebelum disambar ${scorerName}—suporter ${state.userShortRw} langsung lompat pagar!`
      ];
      m.logs.unshift(`<span class="log-goal">${goalLines[Math.floor(Math.random() * goalLines.length)]}</span>`);
      if ((m.phase === "FIRST_HALF" && m.minute < 45) || (m.phase === "SECOND_HALF" && m.minute < 90)) {
        triggerGoalKickOff(m, "OPP");
        return true;
      }
      return false;
    } else if (roll > 1 - defChance) {
      SFX.concede();
      m.oppScore++;
      if (!m.isFriendly) {
        recordGoalStat(oppPlayer, m.opp.shortName, 1, 0);
        const oppAssister = m.opp.roster[Math.floor(Math.random() * m.opp.roster.length)];
        if (oppAssister && oppAssister !== oppPlayer) recordGoalStat(oppAssister, m.opp.shortName, 0, 1);
      }
      updateBallVisual(m, {
        tx: 0.02,
        ty: 0.5,
        arc: 20,
        showArrow: true,
        team: "OPP",
        arrowColor: "#ef4444",
        caption: `Goal!! ${oppPlayer} (${m.opp.shortName})`,
        flash: `Goal!! ${oppPlayer} (${m.opp.shortName})`
      });
      const reasonText = !cond.ok ? ` (${cond.warningText})` : "";
      const concedeLines = [
        `${m.minute}' WADUH KEBOBOLAN! Bek kita malah ngobrolin cicilan motor, ${oppPlayer} (${m.opp.name}) nyelonong bikin gol${reasonText}!`,
        `${m.minute}' ADUHH! ${oppPlayer} dari ${m.opp.name} nyolong bola pas lini belakang lagi lengah, gawang ${state.userShortRw} jebol!`,
        `${m.minute}' YAH MASUK! Bola mantul batu kerikil lapangan, ${gk.name} kalah langkah sama tembakan ${oppPlayer} (${m.opp.shortName}).`,
        `${m.minute}' KEBOBOLAN NIH! Serangan kilat ${m.opp.name} bikin pertahanan kita kelabakan kayak ketemu satpol PP!`,
        `${m.minute}' SAYANG SEKALI! ${oppPlayer} (${m.opp.shortName}) nyelinap di tiang jauh dan menyundul bola masuk ke gawang ${state.userShortRw}.`,
        `${m.minute}' TERTEMBUS! Bola liar di kotak penalti disambar cepat oleh ${oppPlayer} (${m.opp.shortName}), ${gk.name} sudah berusaha menjangkau!`
      ];
      m.logs.unshift(`<span class="log-danger">${concedeLines[Math.floor(Math.random() * concedeLines.length)]}</span>`);
      if ((m.phase === "FIRST_HALF" && m.minute < 45) || (m.phase === "SECOND_HALF" && m.minute < 90)) {
        triggerGoalKickOff(m, "USER");
        return true;
      }
      return false;
    } else {
      const cardRoll = Math.random();
      if (cardRoll < 0.05) {
        const eligibleUserPlayers = outfielders.filter((p) => !(m.redCardPlayerIds && m.redCardPlayerIds.includes(p.id)));
        const userCand = eligibleUserPlayers.length
          ? eligibleUserPlayers[Math.floor(Math.random() * eligibleUserPlayers.length)]
          : null;
        const isUserCard = Boolean(userCand && Math.random() < 0.65);

        if (isUserCard) {
          if (!m.yellowCards) m.yellowCards = {};
          if (!Array.isArray(m.redCardPlayerIds)) m.redCardPlayerIds = [];
          const prevYellow = Number(m.yellowCards[userCand.id] || 0);
          const rawRed = Math.random() < 0.18;
          const isRed = rawRed || prevYellow >= 1;

          if (isRed) {
            if (!m.redCardPlayerIds.includes(userCand.id)) {
              m.redCardPlayerIds.push(userCand.id);
            }
            m.redCardCount = (m.redCardCount || 0) + 1;
            userCand.isStarter = false;
            state.morale = Math.max(15, state.morale - 8);
            updateBallVisual(m, {
              tx: 0.45 + (Math.random() - 0.5) * 0.2,
              ty: 0.25 + Math.random() * 0.5,
              arc: 6,
              showArrow: false,
              team: "USER",
              caption: `Kartu merah ${userCand.name} (${state.userShortRw})`
            });
            const reasonRed = prevYellow >= 1 && !rawRed
              ? `Kartu kuning kedua untuk ${userCand.name} (${state.userShortRw})`
              : `Kartu merah langsung untuk ${userCand.name} (${state.userShortRw})`;
            SFX.card(true);
            m.logs.unshift(
              `<span class="log-danger">${m.minute}' [KARTU MERAH] ${reasonRed}! Diusir keluar lapangan, Moral -8% & Overall tim turun!</span>`
            );
          } else {
            m.yellowCards[userCand.id] = prevYellow + 1;
            state.morale = Math.max(15, state.morale - 3);
            updateBallVisual(m, {
              tx: 0.45 + (Math.random() - 0.5) * 0.2,
              ty: 0.25 + Math.random() * 0.5,
              arc: 6,
              showArrow: false,
              team: "USER",
              caption: `Kartu kuning ${userCand.name} (${state.userShortRw})`
            });
            SFX.card(false);
            m.logs.unshift(
              `<span class="log-warn">${m.minute}' [KARTU KUNING] ${userCand.name} (${state.userShortRw}) kena kartu kuning! Moral tim turun -3%.</span>`
            );
          }
        } else {
          const isRed = Math.random() < 0.20;
          const cardLabel = isRed ? "Kartu merah" : "Kartu kuning";
          const cardActor = `${oppPlayer} (${m.opp.shortName})`;
          updateBallVisual(m, {
            tx: 0.45 + (Math.random() - 0.5) * 0.2,
            ty: 0.25 + Math.random() * 0.5,
            arc: 6,
            showArrow: false,
            team: "OPP",
            caption: `${cardLabel} ${cardActor}`
          });
          const cardLine = isRed
            ? `${m.minute}' [KARTU MERAH] ${cardActor} tekelnya udah kayak mau motong rumput liar! Wasit langsung ngeluarin kartu merah!`
            : `${m.minute}' [KARTU KUNING] ${cardActor} nyeruduk lawan tanpa permisi, wasit langsung nge-spuit kenceng banget!`;
          SFX.card(isRed);
          m.logs.unshift(`<span class="${isRed ? "log-danger" : "log-warn"}">${cardLine}</span>`);
        }
        return false;
      }

      const scenarios = [
        {
          text: `${m.minute}' ${p1} ngasih umpan datar nyusut tanah ke ${p2}, awas kesandung rumput gajah!`,
          tx: 0.72,
          ty: 0.48,
          arc: 4,
          team: "USER",
          caption: `Umpan datar (${state.userShortRw})`
        },
        {
          text: `${m.minute}' Umpan lambung ${p2} melambung tinggi banget, hampir nyapa layangan anak-anak gang sebelah!`,
          tx: 0.84,
          ty: 0.34,
          arc: 24,
          team: "USER",
          caption: `Umpan lambung (${state.userShortRw})`
        },
        {
          text: `${m.minute}' Umpan pendek santuy dari ${p1} (${state.userShortRw}) kayak lagi oper gorengan di poskamling.`,
          tx: 0.62,
          ty: 0.54,
          arc: 5,
          team: "USER",
          caption: `Umpan pendek (${state.userShortRw})`
        },
        {
          text: `${m.minute}' Umpan jauh ${p2} terbang jauh melintasi lapangan, penonton sampai mendongak bareng-bareng!`,
          tx: 0.88,
          ty: 0.62,
          arc: 26,
          team: "USER",
          caption: `Umpan jauh (${state.userShortRw})`
        },
        {
          text: `${m.minute}' Umpan terobosan tajam ${p1} nembus celah sempit, bek ${m.opp.shortName} sampai muter badan!`,
          tx: 0.86,
          ty: 0.45,
          arc: 8,
          team: "USER",
          caption: `Umpan terobosan (${state.userShortRw})`
        },
        {
          text: `${m.minute}' Serangan berbahaya dari ${state.userShortRw}! Jantung warga di pinggir lapangan langsung deg-degan!`,
          tx: 0.92,
          ty: 0.5,
          arc: 14,
          team: "USER",
          caption: `Serangan berbahaya dari ${state.userShortRw}`
        },
        {
          text: `${m.minute}' Serangan berbahaya dari ${m.opp.shortName}! Awas lini belakang jangan bengong!`,
          tx: 0.08,
          ty: 0.5,
          arc: 14,
          team: "OPP",
          caption: `Serangan berbahaya dari ${m.opp.shortName}`
        },
        {
          text: `${m.minute}' Bola mati buat ${state.userShortRw}! Semua pada pasang kuda-kuda kayak mau adu panco!`,
          tx: 0.78,
          ty: 0.28,
          arc: 16,
          team: "USER",
          caption: `Bola mati (${state.userShortRw})`
        },
        {
          text: `${m.minute}' Sepak pojok buat ${state.userShortRw}! Tukang cilok di pojokan sampai ikut ngecek bola!`,
          tx: 0.96,
          ty: 0.12,
          arc: 22,
          team: "USER",
          caption: `Sepak pojok (${state.userShortRw})`
        },
        {
          text: `${m.minute}' Throw in buat ${m.opp.shortName}! Lemparan ke dalam sambil ancang-ancang tiga langkah!`,
          tx: 0.35,
          ty: 0.04,
          arc: 15,
          team: "OPP",
          caption: `Throw in (${m.opp.shortName})`
        },
        {
          text: `${m.minute}' Bola di kaki ${p1} (${state.userShortRw}), digoyang dikit biar lawan pusing tujuh keliling!`,
          tx: 0.66,
          ty: 0.46,
          arc: 6,
          team: "USER",
          caption: `Bola di kaki ${p1} (${state.userShortRw})`
        },
        {
          text: `${m.minute}' Bola di kaki ${oppPlayer} (${m.opp.shortName}), buruan tutup ruang geraknya sebelum bikin ulah!`,
          tx: 0.34,
          ty: 0.54,
          arc: 6,
          team: "OPP",
          caption: `Bola di kaki ${oppPlayer} (${m.opp.shortName})`
        },
        {
          text: `${m.minute}' Bola sempat nyasar ke pinggir lapangan dekat lapak gorengan, langsung ditendang balik oleh warga!`,
          tx: 0.55,
          ty: 0.14,
          arc: 18,
          team: "USER",
          caption: `Bola balik pinggir`
        },
        {
          text: `${m.minute}' Duel keras perebutan bola antara ${p1} dan ${oppPlayer} (${m.opp.shortName}) di tengah lapangan—wasit meniup peluit peringatan!`,
          tx: 0.5,
          ty: 0.5,
          arc: 7,
          team: "USER",
          caption: `Duel lini tengah`
        },
        {
          text: `${m.minute}' ${gk.name} sigap menangkap bola lambung silang dari ${m.opp.shortName}, lalu langsung lempar cepat ke ${p2}!`,
          tx: 0.65,
          ty: 0.45,
          arc: 12,
          team: "USER",
          caption: `Lemparan cepat ${gk.name}`
        },
        {
          text: `${m.minute}' Tembakan jarak jauh ${p1} (${state.userShortRw}) meluncur deras, tapi masih ditepis tipis oleh kiper ${m.opp.shortName}!`,
          tx: 0.91,
          ty: 0.46,
          arc: 15,
          team: "USER",
          caption: `Tepis kiper ${m.opp.shortName}`
        },
        {
          text: `${m.minute}' ${oppPlayer} (${m.opp.shortName}) menusuk dari sisi sayap, namun ${p2} cepat menutup jalur umpan silangnya!`,
          tx: 0.25,
          ty: 0.72,
          arc: 8,
          team: "USER",
          caption: `Blok sayap ${p2}`
        }
      ];

      const krisnaActive = xi.find((p) => p.id === 101);
      if (krisnaActive && Math.random() < 0.04) {
        if (Math.random() < 0.30) {
          SFX.goal();
          m.userScore++;
          if (!m.isFriendly) {
            recordGoalStat(krisnaActive.name, state.userShortRw, 1, 0);
            if (p2 && p2 !== krisnaActive.name) recordGoalStat(p2, state.userShortRw, 0, 1);
          }
          updateBallVisual(m, {
            tx: 0.98,
            ty: 0.5,
            arc: 22,
            showArrow: true,
            team: "USER",
            arrowColor: "#fde047",
            caption: `Goal!! ${krisnaActive.name} (${state.userShortRw})`,
            flash: `Goal!! ${krisnaActive.name} (${state.userShortRw})`
          });
          m.logs.unshift(`<span class="log-goal">${m.minute}' GOALLL!! Tembakan terukur ${krisnaActive.name} merobek jala gawang ${m.opp.name}!</span>`);
          if (m.minute < 45 && m.minute < 90) {
            triggerGoalKickOff(m, "OPP");
            return true;
          }
          return false;
        } else {
          updateBallVisual(m, {
            tx: 0.96,
            ty: 0.25,
            arc: 18,
            showArrow: true,
            team: "USER",
            caption: `Peluang ${krisnaActive.name} melenceng tipis!`
          });
          m.logs.unshift(`${m.minute}' NYARIS!! Tendangan ${krisnaActive.name} cuma nyerempet mistar gawang ${m.opp.shortName}!`);
          return false;
        }
      }
      const chosen = scenarios[Math.floor(Math.random() * scenarios.length)];
      updateBallVisual(m, {
        tx: chosen.tx + (Math.random() - 0.5) * 0.04,
        ty: chosen.ty + (Math.random() - 0.5) * 0.04,
        arc: chosen.arc,
        showArrow: true,
        team: chosen.team,
        caption: chosen.caption
      });
      m.logs.unshift(chosen.text);
      return false;
    }
  }

  function releasePlayedBonPlayers(m) {
    const usedIds = new Set(m && m.usedBonIds ? Array.from(m.usedBonIds) : []);
    getStartingEleven().forEach((p) => {
      if (p.wage > 0) usedIds.add(p.id);
    });
    if (!usedIds.size) return [];

    const releasedNames = [];
    const remaining = [];
    state.players.forEach((p) => {
      if (p.wage > 0 && usedIds.has(p.id)) {
        releasedNames.push(p.name);
        if (state.bonBids && state.bonBids[p.id]) {
          state.bonBids[p.id].userHired = false;
        }
      } else {
        remaining.push(p);
      }
    });

    if (releasedNames.length) {
      state.players = remaining;
      while (getStartingEleven().length < 11) {
        const cand = state.players.find((pl) => !pl.isStarter && !pl.injured);
        if (!cand) break;
        cand.isStarter = true;
      }
    }
    return releasedNames;
  }

  function finishMatch(m) {
    const releasedBon = releasePlayedBonPlayers(m);
    if (releasedBon.length) {
      m.logs.unshift(`<span class="log-half">90' Kontrak per laga berakhir: pemain bon (${releasedBon.join(", ")}) kini bebas kontrak.</span>`);
    }

    if (m.isFriendly) {
      let prize = 75000;
      if (m.userScore > m.oppScore) {
        prize = 135000;
        state.morale = Math.min(100, state.morale + 8);
        m.logs.unshift(`<span class="log-goal">90' UJI COBA MENANG ${m.userScore}-${m.oppScore}! Penonton puas kasih saweran +${formatRp(prize)} & Moral +8%!</span>`);
      } else if (m.userScore === m.oppScore) {
        prize = 95000;
        state.morale = Math.min(100, state.morale + 3);
        m.logs.unshift(`<span class="log-half">90' UJI COBA IMBANG ${m.userScore}-${m.oppScore}! Kas dapat saweran +${formatRp(prize)} & Moral +3%.</span>`);
      } else {
        prize = 65000;
        state.morale = Math.max(15, state.morale - 2);
        m.logs.unshift(`<span class="log-warn">90' UJI COBA KALAH ${m.userScore}-${m.oppScore}. Evaluasi tipis, kas tetap dapat +${formatRp(prize)} dari lapak warga.</span>`);
      }
      state.cash += prize;
      state.friendlyPlayedWeekKey = `${state.year}-${state.monthIdx}-${state.weekInMonth}`;
      const matchVerdict =
        m.userScore > m.oppScore
          ? `MENANG ${m.userScore}-${m.oppScore}`
          : m.userScore === m.oppScore
          ? `IMBANG ${m.userScore}-${m.oppScore}`
          : `KALAH ${m.userScore}-${m.oppScore}`;
      pushDynamicFeedPost({
        tag: "Laga Uji Coba",
        text: `Hasil laga persahabatan ${state.userTeamName} vs ${m.opp.name}: ${matchVerdict}! Saweran kas masuk +${formatRp(prize)}.`,
        likes: 36,
        comments: 11
      });
      saveGame();
      return;
    }

    let userWon = m.userScore > m.oppScore;
    let penNote = "";
    if (m.userScore === m.oppScore) {
      userWon = Math.random() < 0.52;
      penNote = userWon ? "(P 4-3)" : "(P 3-4)";
      m.logs.unshift(
        `<span class="${userWon ? "log-goal" : "log-danger"}">90' SKOR IMBANG ${m.userScore}-${m.oppScore}! Adu penalti dramatis ${penNote} — ${userWon ? state.userShortRw + " MENANG!" : m.opp.shortName + " MENANG!"}</span>`
      );
    }

    const wonStage = state.stage;
    const stageShort = getStageShortLabel(wonStage);
    let prize = 0;

    if (userWon) {
      prize = wonStage === "FINAL" ? 650000 : wonStage === "SF" ? 320000 : wonStage === "QF" ? 210000 : 150000;
      state.cash += prize;
      state.morale = Math.min(100, state.morale + 10);
      m.logs.unshift(
        `<span class="log-goal">90' MENANG ${m.userScore}-${m.oppScore} ${penNote}! Hadiah turnamen +${formatRp(prize)} masuk Kas RW & Moral +10%!</span>`
      );

      if (wonStage === "FINAL") {
        const quote = CHAMPION_GOKIL_QUOTES[Math.floor(Math.random() * CHAMPION_GOKIL_QUOTES.length)];
        state.trophies.push({ year: state.year, team: state.userTeamName, quote });
        state.showChampCelebration = true;
        state.lastChampQuote = quote;
        SFX.victory();
        pushDynamicFeedPost({
          tag: `Juara RW Cup ${state.year}`,
          text: `JUARA RW CUP ${state.year}! ${state.userTeamName} menaklukkan ${m.opp.shortName} ${m.userScore}-${m.oppScore} ${penNote} di partai puncak! ${quote}`,
          likes: 94,
          comments: 29
        });
      } else {
        pushDynamicFeedPost({
          tag: `RW Cup • ${stageShort}`,
          text: `Hasil ${stageShort} RW Cup ${state.year}: ${state.userShortRw} menang ${m.userScore}-${m.oppScore} ${penNote} atas ${m.opp.shortName}! Hadiah +${formatRp(prize)} masuk Kas RW.`,
          likes: 58,
          comments: 14
        });
      }
    } else {
      prize = 60000;
      state.cash += prize;
      state.morale = Math.max(15, state.morale - 8);
      m.logs.unshift(
        `<span class="log-danger">90' KALAH ${m.userScore}-${m.oppScore} ${penNote}. Kas hiburan +${formatRp(prize)}, Moral -8%. Langkah ${state.userShortRw} terhenti di babak ${stageShort}.</span>`
      );
      pushDynamicFeedPost({
        tag: `RW Cup • ${stageShort}`,
        text: `Langkah ${state.userShortRw} di RW Cup ${state.year} terhenti di babak ${stageShort} setelah kalah ${m.userScore}-${m.oppScore} ${penNote} dari ${m.opp.shortName}. Kas hiburan +${formatRp(prize)} diterima.`,
        likes: 44,
        comments: 16
      });
    }

    const otherResults = advanceKnockoutBracketAfterUserMatch(m.bracketSlot, userWon, m.userScore, m.oppScore, penNote);
    otherResults.forEach((line) => {
      m.logs.unshift(`<span class="log-half">${line}</span>`);
      const parts = line.split(":");
      if (parts.length >= 2) {
        const matchLabel = parts[0].trim();
        const detail = parts.slice(1).join(":").trim();
        const rwMatch = detail.match(/RW\s*\d{2}/);
        const rwTag = rwMatch ? rwMatch[0] : undefined;
        pushDynamicFeedPost({
          rw: rwTag,
          tag: `RW Cup • ${matchLabel}`,
          text: `Update ${matchLabel} RW Cup ${state.year}: ${detail}.`,
          likes: 27,
          comments: 7
        });
      }
    });

    if (!m.isFriendly) {
      state.weeklyTrainedCount = 0;
      if (state.weeklyActivityLog) {
        state.weeklyActivityLog.usedIds = [];
      }
    }

    saveGame();
  }

  function renderLiveMatch() {
    updateHeader();
    const main = document.getElementById("mainContent");
    const m = liveMatch;
    if (!m) return;

    const curSpeed = getTickMs();
    const isPlaying = m.phase === "FIRST_HALF" || m.phase === "SECOND_HALF";

    let actionHtml = "";
    if (m.phase === "HALF_TIME") {
      actionHtml = `
        <div class="ht-panel">
          <div style="font-size:11px;font-weight:800;color:#fbbf24;margin-bottom:5px;text-align:center;">
            TURUN MINUM (45') • Atur Taktik & Ganti Pemain Sebelum Babak 2
          </div>
          <div class="grid-2">
            <button type="button" class="btn btn-sec" style="padding:7px 8px;font-size:11px;" id="btnHtPauseMenu">Taktik & Ganti Pemain</button>
            <button type="button" class="btn" style="padding:7px 8px;font-size:11px;" id="btnStartSecondHalf">Kick-Off Babak 2</button>
          </div>
        </div>
      `;
    } else if (m.phase === "FULL_TIME") {
      actionHtml = `<button class="btn" id="btnFinishMatch">Selesai & Lanjut</button>`;
    } else {
      actionHtml = `
        <div class="live-controls">
          <button type="button" class="btn btn-sec" style="padding:7px 8px;font-size:11px;" id="btnPauseMatch">
            ${m.paused ? "Lanjutkan" : "Taktik & Ganti Pemain"}
          </button>
          <button type="button" class="btn btn-amber" style="padding:7px 8px;font-size:11px;" id="btnOpenSettingsMatch">
            Pengaturan Suara & Teks
          </button>
        </div>
      `;
    }

    main.innerHTML = `
      <div class="card card-grow">
        <div class="scoreboard">
          <div style="flex:1;min-width:0;">
            <div style="font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${state.userShortRw}</div>
            <div style="font-size:9px;color:var(--muted);">${TACTICS[state.tactic].short}</div>
          </div>
          <div style="padding:0 10px;">
            <div class="score-num">${m.userScore} - ${m.oppScore}</div>
            <div style="font-size:10px;color:var(--primary);font-weight:700;">${m.minute}' • ${m.stageLabel}</div>
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${m.opp.shortName}</div>
            <div style="font-size:9px;color:var(--muted);">OVR ${getRivalRating(m.opp.id).toFixed(1)}</div>
          </div>
        </div>

        <canvas id="pitchCanvas"></canvas>

        <div class="speed-bar">
          <span class="speed-label">Kecepatan Teks:</span>
          <div class="speed-group">
            ${SPEED_OPTIONS.map(
              (opt) =>
                `<button type="button" class="speed-btn ${curSpeed === opt.ms ? "active" : ""}" data-speed-ms="${opt.ms}" ${!isPlaying && m.phase !== "HALF_TIME" ? "disabled" : ""}>${opt.ms / 1000} dtk</button>`
            ).join("")}
          </div>
        </div>

        <div class="match-feed" id="matchFeed">
          ${m.logs.map((l) => `<div class="log-item">${l}</div>`).join("")}
        </div>

        ${actionHtml}
      </div>
    `;

    startPitchAnimation();

    document.querySelectorAll("[data-speed-ms]").forEach((btn) => {
      btn.onclick = () => setMatchSpeed(Number(btn.getAttribute("data-speed-ms")));
    });

    const btnPause = document.getElementById("btnPauseMatch");
    if (btnPause) btnPause.onclick = openPauseModal;

    const btnSetMatch = document.getElementById("btnOpenSettingsMatch");
    if (btnSetMatch) btnSetMatch.onclick = () => openInGameSettingsModal(false);

    const btnHtPause = document.getElementById("btnHtPauseMenu");
    if (btnHtPause) btnHtPause.onclick = openPauseModal;

    const btnStart2nd = document.getElementById("btnStartSecondHalf");
    if (btnStart2nd) btnStart2nd.onclick = startSecondHalf;

    const btnFinish = document.getElementById("btnFinishMatch");
    if (btnFinish) {
      btnFinish.onclick = () => {
        SFX.click();
        if (animFrameId) cancelAnimationFrame(animFrameId);
        if (kickoffResumeTimer) {
          clearTimeout(kickoffResumeTimer);
          kickoffResumeTimer = null;
        }
        const wasFriendly = Boolean(m && m.isFriendly);
        const isTourneyFinished = Boolean(state && state.finished);
        state.showChampCelebration = false;
        saveGame();
        liveMatch = null;
        currentTab = wasFriendly || isTourneyFinished ? "home" : "table";
        render();
      };
    }
  }

  function openPlayerDetailModal(playerId) {
    const p = state.players.find((pl) => pl.id === playerId);
    if (!p) return;

    const starters = getStartingEleven();
    const isStarter = starters.some((s) => s.id === p.id);
    const isBon = p.wage > 0;
    const avgStam = getAvgStarterStamina();
    const stamColor = p.stamina < 45 ? "#ef4444" : p.stamina < 70 ? "#f59e0b" : "#10b981";

    const typeLabel = isBon
      ? `Pemain Bon • Upah ${formatRp(p.wage)}/laga`
      : "Pemain Lokal Kampung • Tanpa Upah Laga";

    const descText = isBon
      ? `${p.name} berposisi sebagai ${p.role} dengan julukan "${p.tag}". Skill ${Number(p.skill).toFixed(1)} dan stamina ${p.stamina}%. ${
          p.injured ? "Saat ini sedang mengalami keseleo sehingga belum bisa diturunkan." : "Kondisi fisik siap membantu tim saat dibutuhkan."
        }`
      : `${p.name} (usia ${p.age} th) adalah warga lokal dengan peran ${p.role} (${p.tag}). Skill ${Number(p.skill).toFixed(1)} dan stamina ${p.stamina}%. ${
          p.injured ? "Sedang mengalami keseleo dan perlu dipulihkan tukang urut." : "Siap bermain penuh demi nama baik RW."
        }`;

    const editNameHtml = !isBon
      ? `
        <div style="background:var(--bg);border:1px solid var(--border);border-radius:9px;padding:8px 9px;margin-bottom:10px;">
          <label for="inpLocalPlayerName" style="font-size:10px;color:var(--muted);display:block;margin-bottom:4px;font-weight:700;">
            Edit Nama Pemain Lokal
          </label>
          <div style="display:flex;gap:6px;align-items:center;">
            <input
              type="text"
              id="inpLocalPlayerName"
              maxlength="28"
              value="${escapeAttr(p.name)}"
              placeholder="Masukkan nama baru pemain lokal"
              style="flex:1;min-width:0;padding:6px 8px;border-radius:7px;border:1px solid var(--border);background:var(--card);color:#fff;font-size:12px;"
            />
            <button type="button" class="btn btn-sm" id="btnSaveLocalPlayerName" style="white-space:nowrap;">Simpan Nama</button>
          </div>
        </div>
      `
      : "";

    let actionBtnHtml = "";
    if (isBon && isStarter) {
      actionBtnHtml = `
        <button type="button" class="btn btn-sec" id="btnModalSetBench">Jadikan Cadangan</button>
        <button type="button" class="btn btn-danger" id="btnModalReleaseBon">Putus Kontrak Bon (${p.name})</button>
      `;
    } else if (isBon && !isStarter) {
      actionBtnHtml = `
        <button type="button" class="btn" id="btnModalSetStarter">Jadikan Pemain Inti</button>
        <button type="button" class="btn btn-danger" id="btnModalReleaseBon">Putus Kontrak Bon (${p.name})</button>
      `;
    } else if (isStarter) {
      actionBtnHtml = `
        <button type="button" class="btn btn-sec" id="btnModalSetBench">Jadikan Cadangan</button>
      `;
    } else {
      actionBtnHtml = `
        <button type="button" class="btn" id="btnModalSetStarter">Jadikan Pemain Inti</button>
      `;
    }

    showModal(`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
        <div>
          <span class="badge" style="margin-left:0;margin-bottom:4px;">${p.role} • ${isBon ? "PEMAIN BON" : "WARGA LOKAL"}</span>
          <h3 style="font-size:15.5px;color:#fff;margin-top:2px;">${p.name}</h3>
          <div style="font-size:10.5px;color:#6ee7b7;font-weight:700;margin-top:2px;">${typeLabel}</div>
        </div>
        <button type="button" class="btn btn-sm btn-sec" id="btnClosePlayerModal">Tutup</button>
      </div>

      <div style="background:var(--bg);border:1px solid var(--border);border-radius:9px;padding:9px;margin-bottom:10px;">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;margin-bottom:8px;">
          <div style="background:var(--card);border:1px solid var(--border);border-radius:6px;padding:5px;">
            <div style="font-size:9px;color:var(--muted);">SKILL / OVR</div>
            <div style="font-size:12.5px;font-weight:800;color:#fde047;">${Number(p.skill).toFixed(1)}</div>
          </div>
          <div style="background:var(--card);border:1px solid var(--border);border-radius:6px;padding:5px;">
            <div style="font-size:9px;color:var(--muted);">STAMINA</div>
            <div style="font-size:12.5px;font-weight:800;color:${stamColor};">${p.stamina}%</div>
          </div>
          <div style="background:var(--card);border:1px solid var(--border);border-radius:6px;padding:5px;">
            <div style="font-size:9px;color:var(--muted);">STATUS</div>
            <div style="font-size:11px;font-weight:800;color:${p.injured ? "#f87171" : isStarter ? "#34d399" : "#94a3b8"};">
              ${p.injured ? "KESELEO" : isStarter ? "INTI (XI)" : "CADANGAN"}
            </div>
          </div>
        </div>

        <p style="font-size:11.5px;color:#cbd5e1;line-height:1.45;">
          ${descText}
        </p>
      </div>

      ${editNameHtml}

      <div style="display:flex;flex-direction:column;gap:6px;">
        ${actionBtnHtml}
      </div>
    `);

    const btnSaveName = document.getElementById("btnSaveLocalPlayerName");
    const inpName = document.getElementById("inpLocalPlayerName");
    if (btnSaveName && inpName && !isBon) {
      const applyRename = () => {
        const nextName = inpName.value.trim().replace(/\s+/g, " ");
        if (!nextName) {
          alert("Nama pemain lokal tidak boleh kosong!");
          inpName.focus();
          return;
        }
        if (nextName === p.name) {
          closeModal();
          return;
        }
        const oldName = p.name;
        p.name = nextName;
        if (Array.isArray(state.topScorers)) {
          state.topScorers.forEach((row) => {
            if (row.name === oldName && row.team === state.userShortRw) row.name = nextName;
          });
        }
        if (Array.isArray(state.topAssists)) {
          state.topAssists.forEach((row) => {
            if (row.name === oldName && row.team === state.userShortRw) row.name = nextName;
          });
        }
        SFX.click();
        saveGame();
        closeModal();
        renderSquad();
        showToast(`Nama pemain diubah menjadi ${nextName}`);
      };

      btnSaveName.onclick = applyRename;
      inpName.onkeydown = (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          applyRename();
        }
      };
    }

    document.getElementById("btnClosePlayerModal").onclick = () => {
      SFX.click();
      closeModal();
    };

    const btnBench = document.getElementById("btnModalSetBench");
    if (btnBench) {
      btnBench.onclick = () => {
        if (starters.length <= 11) {
          return alert("Minimal harus ada 11 pemain inti di lapangan! Pilih pemain cadangan lain untuk dijadikan inti terlebih dahulu.");
        }
        SFX.click();
        p.isStarter = false;
        saveGame();
        closeModal();
        renderSquad();
        showToast(`${p.name} dipindahkan ke bangku cadangan`);
      };
    }

    const btnStarter = document.getElementById("btnModalSetStarter");
    if (btnStarter) {
      btnStarter.onclick = () => {
        if (p.injured) return alert("Pemain yang sedang keseleo tidak bisa dipasang sebagai pemain inti!");
        SFX.click();
        if (starters.length >= 11) {
          const removableStarter =
            [...starters].reverse().find((s) => s.id !== p.id && s.role !== "KIPER") ||
            starters.find((s) => s.id !== p.id);
          if (removableStarter) {
            removableStarter.isStarter = false;
          }
        }
        p.isStarter = true;
        saveGame();
        closeModal();
        renderSquad();
        showToast(`${p.name} dijadikan pemain inti!`);
      };
    }

    const btnRelease = document.getElementById("btnModalReleaseBon");
    if (btnRelease) {
      btnRelease.onclick = () => {
        if (!confirm(`Putus kontrak pemain bon ${p.name}?`)) return;
        SFX.click();
        if (p.isStarter) {
          p.isStarter = false;
          const nextLocal = state.players.find((pl) => pl.id !== p.id && !pl.injured);
          if (nextLocal) nextLocal.isStarter = true;
        }
        if (state.bonBids && state.bonBids[p.id]) {
          state.bonBids[p.id].userHired = false;
        }
        state.players = state.players.filter((pl) => pl.id !== p.id);
        saveGame();
        closeModal();
        renderSquad();
        showToast(`Kontrak bon ${p.name} diputus`);
      };
    }
  }
  function renderSquad() {
    const main = document.getElementById("mainContent");
    const starters = getStartingEleven();
    const starterIds = new Set(starters.map((s) => s.id));
    const avgStam = getAvgStarterStamina();
    const sortedPlayers = [...state.players].sort((a, b) => {
      const aStart = starterIds.has(a.id) ? 1 : 0;
      const bStart = starterIds.has(b.id) ? 1 : 0;
      if (aStart !== bStart) return bStart - aStart;
      return b.skill - a.skill;
    });

    main.innerHTML = `
      <div class="card card-grow">
        <div class="card-title">
          <span>Skuad (${starters.length}/11 Inti • Total ${state.players.length})</span>
          <span class="badge">Stm Inti: ${avgStam}%</span>
        </div>
        <div style="font-size:10px;color:var(--muted);margin-bottom:6px;">
          Klik kotak nama pemain untuk melihat detail & mengatur status inti/cadangan atau putus bon.
        </div>
        <div class="squad-list">
          ${sortedPlayers
            .map((p) => {
              const isStart = starterIds.has(p.id);
              const isBon = p.wage > 0;
              const stamColor = p.stamina < 45 ? "#ef4444" : p.stamina < 70 ? "#f59e0b" : "#10b981";
              return `
                <div class="player-row" data-player-card="${p.id}">
                  <div class="player-info">
                    <h4>
                      ${p.name}
                      <span class="badge">${p.role}</span>
                      ${isStart ? '<span class="badge" style="background:#064e3b;color:#6ee7b7;">INTI</span>' : '<span class="badge" style="background:#1e293b;color:#94a3b8;">CAD</span>'}
                      ${isBon ? `<span class="badge" style="background:#451a03;color:#fbbf24;">BON</span>` : ""}
                      ${p.injured ? `<span class="badge" style="background:#7f1d1d;color:#fca5a5;">KESELEO</span>` : ""}
                    </h4>
                    <p>
                      Skill ${Number(p.skill).toFixed(1)} • Stm <strong style="color:${stamColor}">${p.stamina}%</strong> • ${p.tag}
                    </p>
                  </div>
                  <span style="font-size:11px;color:#94a3b8;font-weight:700;">›</span>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    document.querySelectorAll("[data-player-card]").forEach((row) => {
      row.onclick = () => {
        SFX.click();
        const pid = Number(row.getAttribute("data-player-card"));
        openPlayerDetailModal(pid);
      };
    });
  }

  function openBonLobbyModal(bonId) {
    const b = BON_MARKET.find((item) => item.id === bonId);
    if (!b) return;
    if (!state.bonBids) state.bonBids = generateBonMarketBids(state.userShortRw);
    const bid = state.bonBids[b.id] || {
      rivalId: RIVALS[0].id,
      rivalName: RIVALS[0].shortName,
      rivalOffer: b.wage,
      lockedByRival: false,
      userHired: false
    };
    state.bonBids[b.id] = bid;

    const alreadyHired = state.players.some((p) => p.id === b.id);
    const minOffer = Math.max(b.wage, bid.rivalOffer + 15000);

    showModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <h3 style="font-size:15px;">Lobi Kontrak Pemain Bon</h3>
        <span class="badge">${b.role} • Skill ${b.skill}</span>
      </div>
      <p style="font-size:11.5px;color:#e2e8f0;margin-bottom:4px;">
        <strong>${b.name}</strong> — <em>"${b.tag}"</em>
      </p>
      <p style="font-size:10.5px;color:var(--muted);margin-bottom:8px;">
        Tarif dasar: <strong>${formatRp(b.wage)}</strong> • Kas RW saat ini: <strong style="color:#34d399;">${formatRp(state.cash)}</strong>
      </p>

      <div class="lobby-bid-box">
        <div style="font-size:10.5px;font-weight:800;color:#fde047;margin-bottom:4px;">Status Persaingan Antar-RW</div>
        ${
          alreadyHired || bid.userHired
            ? `<div style="font-size:11px;color:#34d399;font-weight:700;">Pemain ini sudah resmi membela ${state.userShortRw}!</div>`
            : bid.lockedByRival
            ? `<div style="font-size:11px;color:#f87171;font-weight:700;">Sudah dikunci oleh ${bid.rivalName} seharga ${formatRp(bid.rivalOffer)}!</div>`
            : `<div style="font-size:11px;color:#fca5a5;">
                 <strong>${bid.rivalName}</strong> menawar <strong>${formatRp(bid.rivalOffer)}</strong>!
               </div>`
        }
      </div>

      ${
        alreadyHired || bid.userHired || bid.lockedByRival
          ? `<button class="btn btn-sec" id="btnCloseBonLobby">Tutup</button>`
          : `
        <label style="font-size:10.5px;color:var(--muted);display:block;margin-bottom:3px;">
          Ajukan Tawaran Kas RW (Minimal ${formatRp(minOffer)})
        </label>
        <input type="number" id="inpBidAmount" value="${minOffer}" step="15000" min="${minOffer}" style="margin-bottom:8px;" />
        <div class="grid-2">
          <button class="btn btn-sec" id="btnCloseBonLobby">Batal</button>
          <button class="btn btn-amber" id="btnConfirmBonBid">Tawar & Rekrut</button>
        </div>
      `
      }
    `);

    document.getElementById("btnCloseBonLobby").onclick = () => {
      SFX.click();
      closeModal();
    };

    const btnConfirm = document.getElementById("btnConfirmBonBid");
    if (btnConfirm) {
      btnConfirm.onclick = () => {
        const offer = Number(document.getElementById("inpBidAmount").value || 0);
        if (offer < minOffer) {
          return alert(`Tawaran minimal harus ${formatRp(minOffer)} untuk mengalahkan ${bid.rivalName}!`);
        }
        if (state.cash < offer) {
          return alert("Kas RW tidak mencukupi untuk tawaran ini!");
        }

        state.cash = Math.max(0, state.cash - offer);
        bid.userHired = true;
        bid.rivalOffer = offer;
        if (!Array.isArray(state.prepaidBonIds)) state.prepaidBonIds = [];
        if (!state.prepaidBonIds.includes(b.id)) state.prepaidBonIds.push(b.id);

        state.players.push({
          id: b.id,
          name: b.name,
          role: b.role,
          age: 26,
          skill: b.skill,
          stamina: b.stamina,
          wage: offer,
          tag: `${b.tag} (Bon ${formatRp(offer)})`,
          injured: false,
          isStarter: false
        });

        SFX.upgrade();
        if (typeof updateHeader === "function") updateHeader();
        saveGame();
        closeModal();
        renderBon();
        showToast(`Berhasil memenangkan lobi ${b.name} (${formatRp(offer)})! Kas RW berkurang.`);
      };
    }
  }

  function renderBon() {
    const main = document.getElementById("mainContent");
    if (!state.bonBids) state.bonBids = generateBonMarketBids(state.userShortRw);

    main.innerHTML = `
      <div class="card card-grow">
        <div class="card-title">
          <span>Bursa Pemain Bon (Lobi Antar-RW)</span>
          <span class="badge">Kas: ${formatRp(state.cash)}</span>
        </div>
        <p style="font-size:10px;color:var(--muted);margin-bottom:6px;">
          RW tetangga juga mengincar pemain bon! Masuk ke lobi dan ajukan tawaran lebih tinggi untuk merekrutnya.
        </p>
        <div class="bon-list-compact">
          ${BON_MARKET.map((b) => {
            const hired = state.players.some((p) => p.id === b.id);
            const bid = state.bonBids[b.id] || { rivalName: "RW 01", rivalOffer: b.wage, lockedByRival: false };
            const canAffordBase = state.cash >= Math.max(b.wage, bid.rivalOffer + 15000);
            return `
              <div class="bon-card-item">
                <div style="min-width:0;flex:1;">
                  <div style="font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${b.name} <span class="badge">${b.role} • Skill ${b.skill}</span>
                  </div>
                  <div style="font-size:9.5px;color:var(--muted);margin-top:1px;">
                    Dasar ${formatRp(b.wage)} • ${b.tag}
                  </div>
                  ${
                    hired
                      ? `<span class="badge" style="background:#064e3b;color:#6ee7b7;margin-left:0;margin-top:3px;">SUDAH DI SKUAD</span>`
                      : bid.lockedByRival
                      ? `<span class="bon-rival-alert">Diambil ${bid.rivalName} (${formatRp(bid.rivalOffer)})</span>`
                      : `<span class="bon-rival-alert">Diincar ${bid.rivalName}: ${formatRp(bid.rivalOffer)}</span>`
                  }
                </div>
                <button class="btn btn-sm ${hired ? "btn-sec" : canAffordBase ? "btn-amber" : "btn-sec"}" data-open-bon-lobby="${b.id}" ${hired || bid.lockedByRival ? "disabled" : ""}>
                  ${hired ? "Direkrut" : bid.lockedByRival ? "Ditutup" : "Masuk Lobi"}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    document.querySelectorAll("[data-open-bon-lobby]").forEach((btn) => {
      btn.onclick = () => {
        SFX.click();
        openBonLobbyModal(Number(btn.getAttribute("data-open-bon-lobby")));
      };
    });
  }

  function renderBracketMatchCard(slot, extraClass = "") {
    if (!slot) return "";
    const hName = slot.home ? slot.home.shortName : "TBD";
    const aName = slot.away ? slot.away.shortName : "TBD";
    const hIsUser = Boolean(slot.home && slot.home.isUser);
    const aIsUser = Boolean(slot.away && slot.away.isUser);
    const hasUser = hIsUser || aIsUser;
    const hWin = Boolean(slot.played && slot.winner && slot.home && slot.winner.shortName === slot.home.shortName);
    const aWin = Boolean(slot.played && slot.winner && slot.away && slot.winner.shortName === slot.away.shortName);
    const hScore = slot.played ? slot.homeScore : "-";
    const aScore = slot.played ? slot.awayScore : "-";

    return `
      <div class="bracket-match-card ${extraClass} ${hasUser ? "user-match" : ""}">
        <div class="b-tag">
          <span>${slot.label}</span>
          <span>${slot.penNote || (slot.played ? "FT" : "")}</span>
        </div>
        <div class="b-team-row ${hWin ? "winner" : ""} ${hIsUser ? "is-user" : ""}">
          <span>${hName}</span>
          <span class="b-score">${hScore}</span>
        </div>
        <div class="b-team-row ${aWin ? "winner" : ""} ${aIsUser ? "is-user" : ""}">
          <span>${aName}</span>
          <span class="b-score">${aScore}</span>
        </div>
      </div>
    `;
  }

  function renderStatLeaderboardBox(titleText, listData, unitLabel) {
    const sorted = [...(listData || [])].sort((a, b) => b.count - a.count).slice(0, 3);
    if (!sorted.length) {
      return `
        <div class="leader-box">
          <div class="leader-title">${titleText}</div>
          <div style="font-size:10px;color:var(--muted);padding:6px 0;text-align:center;">
            Belum ada catatan di RW Cup ${state.year}.
          </div>
        </div>
      `;
    }

    return `
      <div class="leader-box">
        <div class="leader-title">${titleText}</div>
        ${sorted
          .map((item, idx) => {
            const isUserRow = item.team === state.userShortRw;
            return `
              <div class="stat-leader-row">
                <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:${isUserRow ? "#fde047" : "#e2e8f0"};font-weight:${isUserRow ? "800" : "600"};">
                  #${idx + 1} ${item.name} <span style="color:var(--muted);font-weight:500;">(${item.team})</span>
                </span>
                <span style="font-weight:800;color:#34d399;white-space:nowrap;">${item.count} ${unitLabel}</span>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderTable() {
    const main = document.getElementById("mainContent");
    const b = state.bracket;
    const champLabel = b.champion ? b.champion.shortName : "Belum Ada";

    main.innerHTML = `
      <div class="card card-grow" style="overflow-y:auto;gap:8px;">
        <div class="card-title" style="margin-bottom:0;">
          <span>Bagan Gugur 9 Tim • RW Cup ${state.year}</span>
          <span class="badge">${isAugustTournamentActive() ? getStageShortLabel(state.stage) : MONTHS_ID[state.monthIdx]}</span>
        </div>

        <div class="bracket-wrap">
          <div class="bracket-grid">
            <div class="bracket-col">
              ${renderBracketMatchCard(b.qf[0])}
              ${renderBracketMatchCard(b.qf[1])}
              ${renderBracketMatchCard(b.sf[0])}
            </div>

            <div class="bracket-center-hub">
              ${renderBracketMatchCard(b.playoff, "playoff-card")}
              <div class="trophy-showcase">
                ${renderRwCupTrophySvg()}
                <div class="trophy-title">PIALA RW CUP</div>
                <div class="trophy-champ">Juara: ${champLabel}</div>
              </div>
              ${renderBracketMatchCard(b.final)}
            </div>

            <div class="bracket-col">
              ${renderBracketMatchCard(b.qf[2])}
              ${renderBracketMatchCard(b.qf[3])}
              ${renderBracketMatchCard(b.sf[1])}
            </div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;">
          ${renderStatLeaderboardBox("Top Skor RW Cup", state.topScorers, "Gol")}
          ${renderStatLeaderboardBox("Top Assist RW Cup", state.topAssists, "Ast")}
        </div>
      </div>
    `;
  }

  let activeFeedFilter = "ALL";
  let likedPostIds = {};

  const RW_ALL_ISSUES = [
    {
      id: "iss_rw01",
      rw: "RW 01",
      title: "Komplek Elite Sewa Pelatih Kebugaran & Rompi GPS",
      summary: "Warga RW 01 patungan beli rompi pelacak lari dan sesi pemanasan pagi.",
      detail: "Pengurus RW 01 (Komplek Elite) mendatangkan pelatih fisik akhir pekan ini untuk memantau sprint pemain. Namun beberapa warga mengeluhkan jadwal latihan yang memakai lapangan utama jam 07.00 pagi sehingga anak-anak harus mengalah.",
      impact: "Tiki-Taka RW 01 makin rapi, tapi rawan kelelahan jika dipaksa main tempo tinggi."
    },
    {
      id: "iss_rw02",
      rw: "RW 02",
      title: "Kebon Bambu Benahi Drainase Pinggir Lapangan",
      summary: "Genangan air di sisi timur lapangan mulai disurvei karang taruna RW 02.",
      detail: "Pemuda Karang Taruna RW 02 (Kebon Bambu) menggali parit kecil di pinggir lapangan agar bola tidak nyangkut saat hujan gerimis. Bambu bekas pagar sementara ditumpuk di dekat gawang utara.",
      impact: "Lari sayap RW 02 lebih kencang di pinggir lapangan."
    },
    {
      id: "iss_rw03",
      rw: "RW 03",
      title: "Kampung Kulon Fokus Latihan Sapuan & Bola Mati",
      summary: "Bek tengah RW 03 mempertebal lini pertahanan jelang laga antar-RW.",
      detail: "Sesi sore RW 03 (Kampung Kulon) difokuskan pada komunikasi lini belakang, sapuan bola jauh, dan disiplin menjaga kotak penalti. Warga juga menyiapkan posko air minum di sudut lapangan.",
      impact: "Blok pertahanan RW 03 solid menghadapi serangan balik langsung."
    },
    {
      id: "iss_rw05",
      rw: "RW 05",
      title: "Pasar Lama Perketat Pressing & Perebutan Bola",
      summary: "Skuad RW 05 menggeber drill pressing tinggi usai jam buka lapak pasar.",
      detail: "Pemain RW 05 (Pasar Lama) berlatih menekan pembawa bola sejak sepertiga lapangan lawan. Suasana latihan cukup panas dan penuh teriakan penyemangat dari pedagang sekitar.",
      impact: "Tekanan awal RW 05 agresif, namun stamina bisa cepat terkuras di babak kedua."
    },
    {
      id: "iss_rw06",
      rw: "RW 06",
      title: "Pinggir Kali Asah Umpan Pendek & Pergerakan Tanpa Bola",
      summary: "Pemuda RW 06 memperbanyak rondo kecil di area lapang terbuka.",
      detail: "Karang Taruna RW 06 (Pinggir Kali) menggelar latihan operan satu-dua sentuhan untuk menjaga alur bola tetap mengalir meski angin sore cukup kencang dari arah kali.",
      impact: "Aliran bola pendek RW 06 cukup licin saat ruang terbuka."
    },
    {
      id: "iss_rw07",
      rw: "RW 07",
      title: "Gang Senggol Panaskan Persaingan Gengsi Antar-Gang",
      summary: "Suporter Gang Senggol mulai menyiapkan yel-yel & spanduk kampung.",
      detail: "Warga RW 07 (Gang Senggol) mulai merapikan spanduk dukungan dan latihan chant bersama di pos ronda. Persaingan antar-RW makin terasa hangat menjelang jadwal tanding.",
      impact: "Semangat dan tekanan suporter RW 07 tinggi di laga-laga krusial."
    },
    {
      id: "iss_rw08",
      rw: "RW 08",
      title: "Stasiun Lama Rapikan Koordinasi Bertahan & Transisi",
      summary: "Skuad RW 08 menyusun ulang jarak antar-lini saat kehilangan bola.",
      detail: "Tim RW 08 (Stasiun Lama) berlatih menutup celah di depan kotak penalti dan mengatur posisi gelandang bertahan agar tidak mudah ditembus umpan terobosan.",
      impact: "Disiplin posisi bertahan RW 08 cukup rapat saat menghadapi direct ball."
    },
    {
      id: "iss_rw09",
      rw: "RW 09",
      title: "Perumahan Baru Uji Transisi Cepat dari Lini Kedua",
      summary: "Pemain RW 09 mengasah lari diagonal saat merebut bola.",
      detail: "Skuad RW 09 (Perumahan Baru) berlatih memindahkan bola cepat ke ruang kosong begitu lawan kehilangan penguasaan bola, disertai evaluasi akurasi umpan panjang.",
      impact: "Serangan balik RW 09 berbahaya jika lini belakang lawan lambat turun."
    }
  ];

  const KARANG_TARUNA_FEED = [
    {
      id: "kt_1",
      rw: "RW 01",
      account: "Karang Taruna RW 01",
      handle: "@kt.rw01_komplek",
      color: "#2563eb",
      time: "18 mnt lalu",
      tag: "Latihan & Taktik",
      text: "Alhamdulillah drill umpan pendek dan penguasaan bola pagi ini kelar. Teman-teman tetap jaga rendah hati, semua RW punya kekuatan masing-masing di lapangan.",
      likes: 24,
      comments: 5
    },
    {
      id: "kt_2",
      rw: "RW 02",
      account: "Karang Taruna RW 02",
      handle: "@kt.rw02_kebonbambu",
      color: "#16a34a",
      time: "42 mnt lalu",
      tag: "Kerja Bakti",
      text: "Sore tadi bareng warga bersihin rumput liar sama parit sisi timur lapangan. Matur nuwun buat bapak-bapak yang udah nyumbang kopi panas buat tim kerja bakti!",
      likes: 31,
      comments: 8
    },
    {
      id: "kt_3",
      rw: "RW 03",
      account: "Karang Taruna RW 03",
      handle: "@kt.rw03_kulon",
      color: "#ca8a04",
      time: "1 jam lalu",
      tag: "Info Skuad",
      text: "Lini belakang RW 03 lagi fokus latihan sapuan bersih dan komunikasi antar-bek. Jangan lupa pemanasan yang cukup ya rek sebelum mulai lari keliling lapangan.",
      likes: 19,
      comments: 3
    },
    {
      id: "kt_4",
      rw: "RW 05",
      account: "Karang Taruna RW 05",
      handle: "@kt.rw05_pasarlama",
      color: "#ea580c",
      time: "2 jam lalu",
      tag: "Kabar Warga",
      text: "Habis beres-beres lapak pasar, anak-anak lanjut latihan pressing dan perebutan bola. Tetap jaga sportivitas ya, menang kalah di lapangan yang penting silaturahmi antar-RW tetap guyub.",
      likes: 28,
      comments: 6
    },
    {
      id: "kt_5",
      rw: "RW 06",
      account: "Karang Taruna RW 06",
      handle: "@kt.rw06_pinggirkali",
      color: "#0d9488",
      time: "3 jam lalu",
      tag: "Catatan Latihan",
      text: "Angin pinggir kali lumayan kencang sore ini, jadi latihan operan pendek dirapetin jaraknya. Semangat buat semua tim RW yang lagi nyiapin skuad!",
      likes: 22,
      comments: 4
    },
    {
      id: "kt_6",
      rw: "RW 07",
      account: "Karang Taruna RW 07",
      handle: "@kt.rw07_gangsenggol",
      color: "#7c3aed",
      time: "4 jam lalu",
      tag: "Suporter RW",
      text: "Spanduk dan yel-yel Karang Taruna RW 07 sudah mulai dijahit ulang. Kita dukung tim kampung dengan tertib dan penuh semangat!",
      likes: 35,
      comments: 9
    },
    {
      id: "kt_7",
      rw: "RW 08",
      account: "Karang Taruna RW 08",
      handle: "@kt.rw08_stasiun",
      color: "#475569",
      time: "5 jam lalu",
      tag: "Evaluasi Tim",
      text: "Fokus latihan hari ini: transisi bertahan dan jaga jarak antar-pemain biar nggak gampang ketarik keluar posisi. Tetap solid!",
      likes: 17,
      comments: 2
    },
    {
      id: "kt_8",
      rw: "RW 09",
      account: "Karang Taruna RW 09",
      handle: "@kt.rw09_perumahan",
      color: "#0284c7",
      time: "6 jam lalu",
      tag: "Agenda Pekan",
      text: "Warga RW 09 ramai nonton latihan sore dan patungan air mineral buat pemain. Terima kasih dukungannya buat seluruh skuad!",
      likes: 26,
      comments: 5
    }
  ];

  function getWeekSeedIndex() {
    if (!state) return 0;
    const totalWeeks = ((state.year || 2027) * 48) + ((state.monthIdx || 0) * 4) + ((state.weekInMonth || 1) - 1);
    return Math.abs(totalWeeks);
  }

  function getActiveRwIssue() {
    if (!state) return RW_ALL_ISSUES[0];
    const idx = getWeekSeedIndex() % RW_ALL_ISSUES.length;
    return RW_ALL_ISSUES[idx];
  }

  function applyWeeklyIssueAndFeedEffects() {
    if (!state) return;
    const issue = getActiveRwIssue();
    const seed = getWeekSeedIndex();
    const leadPost = KARANG_TARUNA_FEED[seed % KARANG_TARUNA_FEED.length];

    // Efek langsung dari Issue RW pekan ini
    if (issue.id === "iss_rw01" || issue.id === "iss_rw06") {
      state.players.forEach((p) => {
        if (p.wage === 0) p.skill = Number(Math.min(85.0, (p.skill || 66) + 0.04).toFixed(2));
      });
    } else if (issue.id === "iss_rw02" || issue.id === "iss_rw03") {
      state.players.forEach((p) => {
        p.stamina = Math.min(100, p.stamina + 3);
      });
    } else if (issue.id === "iss_rw05" || issue.id === "iss_rw07") {
      state.morale = Math.min(100, state.morale + 3);
    } else if (issue.id === "iss_rw08" || issue.id === "iss_rw09") {
      state.cash += 15000;
    }

    // Efek tambahan dari kabar Karang Taruna / Feed pekan ini
    if (leadPost) {
      if (leadPost.id === "kt_2" || leadPost.id === "kt_8") {
        state.cash += 20000;
      } else if (leadPost.id === "kt_1" || leadPost.id === "kt_5") {
        state.players.forEach((p) => {
          if (p.wage === 0) p.skill = Number(Math.min(85.0, (p.skill || 66) + 0.03).toFixed(2));
        });
      } else {
        state.morale = Math.min(100, state.morale + 2);
      }
    }
  }

  function openAllRwIssuesModal() {
    if (!state) return;
    const featured = getActiveRwIssue();
    const userRwLabel = state.userShortRw || "RW Kita";
    const userIssueItem = {
      id: "iss_user",
      rw: userRwLabel,
      title: `${userRwLabel} Matangkan Persiapan & Kas Skuad`,
      summary: `Manajer ${state.managerName} mengawal kondisi fisik, moral (${state.morale}%), dan kas tim.`,
      detail: `Di ${state.userTeamName}, karang taruna dan warga terus memantau kesiapan skuad (OVR ${getBaseSquadOverall().toFixed(1)}, stamina inti ${getAvgStarterStamina()}%) serta pengelolaan kas (${formatRp(state.cash)}).`,
      impact: `Taktik aktif saat ini: ${TACTICS[state.tactic] ? TACTICS[state.tactic].short : state.tactic}.`
    };
    const allItems = [userIssueItem, ...RW_ALL_ISSUES];

    showModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <h3 style="font-size:14.5px;color:#fde047;">Issue Semua RW</h3>
        <span class="badge">${allItems.length} RW</span>
      </div>
      <p style="font-size:10.5px;color:var(--muted);margin-bottom:8px;">
        Ringkasan isu & dinamika terkini dari seluruh RW sebelum & saat kompetisi berlangsung.
      </p>

      <div style="background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.45);border-radius:8px;padding:8px;margin-bottom:8px;">
        <div style="font-size:9px;font-weight:900;color:#fde047;margin-bottom:2px;">ISSUE UTAMA PEKAN INI • ${featured.rw}</div>
        <div style="font-size:12px;font-weight:800;color:#fff;margin-bottom:3px;">${featured.title}</div>
        <div style="font-size:10.5px;color:#e2e8f0;line-height:1.38;margin-bottom:4px;">${featured.detail}</div>
        <div style="font-size:9.5px;color:#6ee7b7;font-weight:700;">Dampak: ${featured.impact}</div>
      </div>

      <div style="max-height:215px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
        ${allItems
          .map(
            (it) => `
          <div style="background:var(--bg);border:1px solid var(--border);border-radius:7px;padding:7px 8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <strong style="font-size:11px;color:#fde047;">${it.rw}</strong>
              <span style="font-size:9px;color:var(--muted);">${it.summary}</span>
            </div>
            <div style="font-size:10.5px;color:#cbd5e1;line-height:1.35;margin-top:3px;">${it.title} — ${it.detail}</div>
            <div style="font-size:9.5px;color:#34d399;margin-top:2px;">${it.impact}</div>
          </div>
        `
          )
          .join("")}
      </div>

      <button type="button" class="btn" id="btnCloseRwIssuesModal">Tutup</button>
    `);

    document.getElementById("btnCloseRwIssuesModal").onclick = () => {
      SFX.click();
      closeModal();
    };
  }

  function renderRwIssueBox() {
    const issue = getActiveRwIssue();
    return `
      <div class="rw-issue-card" id="rwIssueBox" title="Klik untuk melihat keterangan lengkap issue semua RW">
        <div class="rw-issue-top">
          <span class="rw-issue-tag">ISSUE SEMUA RW • ${issue.rw}</span>
          <span class="rw-issue-hint">Klik detail ›</span>
        </div>
        <div class="rw-issue-headline">${issue.title}</div>
        <div class="rw-issue-sub">${issue.summary}</div>
      </div>
    `;
  }

  function pushDynamicFeedPost({ tag, text, timeLabel, likes = 18, comments = 4, rw, account, handle, color }) {
    if (!state) return;
    if (!Array.isArray(state.dynamicFeedPosts)) state.dynamicFeedPosts = [];
    const userRwLabel = state.userShortRw || "RW 04";
    const postRw = rw || userRwLabel;
    const matchedRival = RIVALS.find((r) => r.shortName === postRw);
    const postColor = color
      || (postRw === userRwLabel && state.userKit && state.userKit.primary)
      || (matchedRival && matchedRival.kit && matchedRival.kit.primary)
      || "#10b981";
    const post = {
      id: `dyn_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      rw: postRw,
      account: account || `Karang Taruna ${postRw}`,
      handle: handle || `@kt.${postRw.toLowerCase().replace(/[^a-z0-9]/g, "")}`,
      color: postColor,
      time: timeLabel || `${getCalendarShortLabel()} • Baru saja`,
      tag: tag || "Update Skuad",
      text,
      likes,
      comments
    };
    state.dynamicFeedPosts.unshift(post);
    if (state.dynamicFeedPosts.length > 40) {
      state.dynamicFeedPosts = state.dynamicFeedPosts.slice(0, 40);
    }
  }

  function renderFeed() {
    const main = document.getElementById("mainContent");
    const userRwLabel = state.userShortRw || "RW 04";
    const userPost = {
      id: "kt_user",
      rw: userRwLabel,
      account: `Karang Taruna ${userRwLabel}`,
      handle: `@kt.${userRwLabel.toLowerCase().replace(/\s+/g, "")}`,
      color: (state.userKit && state.userKit.primary) || "#10b981",
      time: "Baru saja",
      tag: "Markas Kita",
      text: `Salam kompak dari Karang Taruna ${userRwLabel} (${state.userTeamName})! Moral tim ${state.morale}%, stamina inti ${getAvgStarterStamina()}%, siap gas terus di bawah arahan Manajer ${state.managerName}.`,
      likes: 40,
      comments: 11
    };

    const rotOffset = getWeekSeedIndex() % KARANG_TARUNA_FEED.length;
    const rotatedFeed = [
      ...KARANG_TARUNA_FEED.slice(rotOffset),
      ...KARANG_TARUNA_FEED.slice(0, rotOffset)
    ].map((item, idx) => ({
      ...item,
      time: idx === 0 ? `${getCalendarShortLabel()} • Terbaru` : `${(idx + 1) * 2} jam lalu • ${getCalendarShortLabel()}`
    }));
    const tourneyBulletinPosts = [];
    if (isAugustTournamentActive() && state.bracket) {
      const curStageLabel = state.finished ? "Selesai" : getStageShortLabel(state.stage);
      const nextSlot = getUserCurrentMatchSlot();
      const nextOpp = nextSlot ? getOpponentFromSlot(nextSlot) : null;
      const champShort = state.bracket.champion ? state.bracket.champion.shortName : null;

      tourneyBulletinPosts.push({
        id: `tourney_live_${state.year}_${state.stage}`,
        rw: userRwLabel,
        account: `Panitia RW Cup ${state.year}`,
        handle: `@panitia.rwcup${state.year}`,
        color: "#f59e0b",
        time: `${getCalendarShortLabel()} • Turnamen`,
        tag: `RW Cup ${state.year}`,
        text: champShort
          ? `Turnamen RW Cup ${state.year} tuntas! ${champShort} resmi menyabet gelar juara tahun ini.`
          : nextOpp
          ? `Agenda RW Cup ${state.year} (${curStageLabel}): ${userRwLabel} dijadwalkan bentrok melawan ${nextOpp.shortName} (OVR ${getRivalRating(nextOpp.id).toFixed(1)}).`
          : `Babak ${curStageLabel} RW Cup ${state.year} sedang berlangsung di lapangan kampung.`,
        likes: 52,
        comments: 13
      });

      const completedAi = [
        ...(Array.isArray(state.bracket.qf) ? state.bracket.qf : []),
        ...(Array.isArray(state.bracket.sf) ? state.bracket.sf : []),
        ...(state.bracket.final ? [state.bracket.final] : [])
      ].filter((sl) => sl && sl.played && sl.home && sl.away);

      completedAi.slice(-3).forEach((sl, idx) => {
        const winShort = sl.winner ? sl.winner.shortName : "";
        const rwTag = winShort && winShort.startsWith("RW") ? winShort : userRwLabel;
        tourneyBulletinPosts.push({
          id: `tourney_slot_${state.year}_${sl.id}_${idx}`,
          rw: rwTag,
          account: `Panitia RW Cup ${state.year}`,
          handle: `@panitia.rwcup${state.year}`,
          color: "#0284c7",
          time: `${getCalendarShortLabel()} • Hasil Bagan`,
          tag: `RW Cup • ${sl.label}`,
          text: `${sl.label}: ${sl.home.shortName} ${sl.homeScore} - ${sl.awayScore} ${sl.away.shortName}${sl.penNote ? " " + sl.penNote : ""}.`,
          likes: 31,
          comments: 6
        });
      });
    }

    const dynPosts = Array.isArray(state.dynamicFeedPosts) ? state.dynamicFeedPosts : [];
    const allPosts = [userPost, ...tourneyBulletinPosts, ...dynPosts, ...rotatedFeed];
    const rwFilters = ["ALL", userRwLabel, ...RIVALS.map((r) => r.shortName)];
    const uniqueFilters = [...new Set(rwFilters)];
    const filteredPosts =
      activeFeedFilter === "ALL"
        ? allPosts
        : allPosts.filter((p) => p.rw === activeFeedFilter);

    main.innerHTML = `
      <div class="card card-grow">
        <div class="card-title">
          <span>Feed Karang Taruna (${getCalendarShortLabel()})</span>
          <span class="badge">${filteredPosts.length} Kiriman</span>
        </div>

        <div style="font-size:10px;color:#6ee7b7;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);border-radius:7px;padding:5px 7px;margin-bottom:6px;">
          <strong>Efek Pekan Ini (${getActiveRwIssue().rw}):</strong> ${getActiveRwIssue().impact}
        </div>
        <div class="feed-filter-bar" id="feedFilterBar">
          ${uniqueFilters
            .map(
              (flt) =>
                `<button type="button" class="feed-chip ${activeFeedFilter === flt ? "active" : ""}" data-feed-flt="${flt}">${flt === "ALL" ? "Semua RW" : flt}</button>`
            )
            .join("")}
        </div>

        <div class="feed-scroll-list">
          ${filteredPosts
            .map((post) => {
              const isLiked = Boolean(likedPostIds[post.id]);
              const totalLikes = post.likes + (isLiked ? 1 : 0);
              const initials = post.rw.replace("RW ", "R");
              return `
                <div class="kt-post-card">
                  <div class="kt-post-header">
                    <div class="kt-post-author">
                      <div class="kt-avatar" style="background:${post.color};">${initials}</div>
                      <div style="min-width:0;">
                        <div style="font-size:11px;font-weight:800;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${post.account} <span class="badge">${post.tag}</span>
                        </div>
                        <div style="font-size:9px;color:var(--muted);">${post.handle} • ${post.time}</div>
                      </div>
                    </div>
                  </div>
                  <div class="kt-post-body">${post.text}</div>
                  <div class="kt-post-footer">
                    <button type="button" class="kt-like-btn" data-like-post="${post.id}">
                      ${isLiked ? "✓ Didukung" : "Dukung"} (${totalLikes})
                    </button>
                    <span>${post.comments} komentar warga</span>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    document.querySelectorAll("[data-feed-flt]").forEach((btn) => {
      btn.onclick = () => {
        SFX.click();
        activeFeedFilter = btn.getAttribute("data-feed-flt");
        renderFeed();
      };
    });

    document.querySelectorAll("[data-like-post]").forEach((btn) => {
      btn.onclick = () => {
        SFX.click();
        const pid = btn.getAttribute("data-like-post");
        likedPostIds[pid] = !likedPostIds[pid];
        renderFeed();
      };
    });
  }

  function syncBottomNavActive() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === currentTab);
    });
  }

  function render() {
    if (currentScene === "TITLE") {
      renderTitleScreen();
      return;
    }
    if (currentScene === "SETUP") {
      renderSetup();
      return;
    }
    if (liveMatch) {
      renderLiveMatch();
      return;
    }
    updateHeader();
    syncBottomNavActive();
    if (currentTab === "home") renderHome();
    else if (currentTab === "squad") renderSquad();
    else if (currentTab === "bon") renderBon();
    else if (currentTab === "table") renderTable();
    else if (currentTab === "feed") renderFeed();
  }

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.onclick = () => {
      if (liveMatch) return;
      SFX.click();
      currentTab = btn.getAttribute("data-tab");
      document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render();
    };
  });

  const mainEl = document.getElementById("mainContent");
  if (mainEl && !mainEl._rwIssueDelegated) {
    mainEl._rwIssueDelegated = true;
    mainEl.addEventListener("click", (e) => {
      const box = e.target && e.target.closest ? e.target.closest("#rwIssueBox") : null;
      if (box && currentScene === "GAME" && currentTab === "home" && !liveMatch) {
        e.preventDefault();
        e.stopPropagation();
        SFX.click();
        openAllRwIssuesModal();
      }
    });
  }

  const btnHdrSet = document.getElementById("btnHeaderSettings");
  if (btnHdrSet) {
    btnHdrSet.onclick = () => {
      SFX.click();
      openInGameSettingsModal(false);
    };
  }

  injectAudioStylesAndControls();
  state = loadGame();
  currentScene = "TITLE";
  render();
})();
