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

  const SPEED_OPTIONS = [
    { ms: 3000, label: "3 detik (Santai)" },
    { ms: 2000, label: "2 detik (Normal)" },
    { ms: 1000, label: "1 detik (Cepat)" }
  ];

  // Taktik Realistis yang Dipadukan dengan Moral & Stamina Tim
  const TACTICS = {
    POSSESSION: {
      id: "POSSESSION",
      label: "🎯 Tiki-Taka Kampung (Penguasaan Bola)",
      short: "Tiki-Taka",
      counters: "LOW_BLOCK",
      counteredBy: "HIGH_PRESS",
      minMorale: 55,
      minStamina: 45,
      desc: "Butuh Moral ≥55% & Stamina ≥45%. Meng-counter Parkir Traktor, rawan dipress ketat."
    },
    HIGH_PRESS: {
      id: "HIGH_PRESS",
      label: "🔥 Gegenpressing Karang Taruna (Tekan Atas)",
      short: "High Press",
      counters: "POSSESSION",
      counteredBy: "COUNTER_ATTACK",
      minMorale: 65,
      minStamina: 62,
      desc: "Butuh Moral ≥65% & Stamina ≥62% (kuras stamina). Meng-counter Tiki-Taka, rawan serangan balik."
    },
    COUNTER_ATTACK: {
      id: "COUNTER_ATTACK",
      label: "⚡ Serangan Balik Kilat (Direct Ball)",
      short: "Counter Attack",
      counters: "HIGH_PRESS",
      counteredBy: "LOW_BLOCK",
      minMorale: 45,
      minStamina: 50,
      desc: "Butuh Moral ≥45% & Stamina ≥50%. Meng-counter High Press, buntu lawan Parkir Traktor."
    },
    LOW_BLOCK: {
      id: "LOW_BLOCK",
      label: "🛡️ Parkir Traktor (Bertahan Total)",
      short: "Parkir Traktor",
      counters: "COUNTER_ATTACK",
      counteredBy: "POSSESSION",
      minMorale: 0,
      minStamina: 0,
      desc: "Tetap solid meski stamina/moral drop. Meng-counter Serangan Balik, rawan dibongkar Tiki-Taka."
    }
  };

  const INITIAL_PLAYERS = [
    { id: 1, name: "Bang Udin", role: "KIPER", age: 38, skill: 65, stamina: 88, wage: 0, tag: "Poskamling", injured: false, isStarter: true },
    { id: 2, name: "Pak RT Hendra", role: "BEK", age: 42, skill: 63, stamina: 78, wage: 0, tag: "Sesepuh", injured: false, isStarter: true },
    { id: 3, name: "Rizky Galon", role: "BEK", age: 24, skill: 67, stamina: 91, wage: 0, tag: "Karang Taruna", injured: false, isStarter: true },
    { id: 4, name: "Budi Ronda", role: "BEK", age: 29, skill: 64, stamina: 94, wage: 0, tag: "Jaga Malam", injured: false, isStarter: true },
    { id: 5, name: "Hadi Bengkel", role: "BEK", age: 31, skill: 66, stamina: 86, wage: 0, tag: "Tukang Las", injured: false, isStarter: true },
    { id: 6, name: "Deni Ojol", role: "GELANDANG", age: 27, skill: 71, stamina: 90, wage: 0, tag: "Karang Taruna", injured: false, isStarter: true },
    { id: 7, name: "Fajar Bakso", role: "GELANDANG", age: 22, skill: 67, stamina: 85, wage: 0, tag: "Karang Taruna", injured: false, isStarter: true },
    { id: 8, name: "Wahyu Fotokopi", role: "GELANDANG", age: 26, skill: 66, stamina: 84, wage: 0, tag: "Warga Blok B", injured: false, isStarter: true },
    { id: 9, name: "Agus Knalpot", role: "STRIKER", age: 25, skill: 73, stamina: 87, wage: 0, tag: "Ujung Tombak", injured: false, isStarter: true },
    { id: 10, name: "Bagas Angkringan", role: "STRIKER", age: 23, skill: 69, stamina: 86, wage: 0, tag: "Sayap Kanan", injured: false, isStarter: true },
    { id: 11, name: "Gilang Warnet", role: "STRIKER", age: 21, skill: 68, stamina: 83, wage: 0, tag: "Sayap Kiri", injured: false, isStarter: true },
    { id: 12, name: "Eko Es Teh", role: "GELANDANG", age: 20, skill: 64, stamina: 95, wage: 0, tag: "Cadangan Lokal", injured: false, isStarter: false },
    { id: 13, name: "Tono Cilok", role: "STRIKER", age: 24, skill: 65, stamina: 93, wage: 0, tag: "Super Sub RW", injured: false, isStarter: false },
    { id: 14, name: "Wawan Siskamling", role: "BEK", age: 33, skill: 63, stamina: 92, wage: 0, tag: "Pelapis Belakang", injured: false, isStarter: false }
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

  const RIVALS = [
    {
      id: "rw1",
      shortName: "RW 01",
      name: "RW 01 (Komplek Elite)",
      rating: 76,
      tactic: "POSSESSION",
      style: "Tiki-Taka Sepatu Mahal",
      kit: { primary: "#2563eb", secondary: "#f8fafc", collar: "#fde047", stripe: "vertical" },
      roster: ["Kevin Komplek", "Aldi Futsal", "Rama Cluster", "Bima Satpam", "Dika Kulkas"]
    },
    {
      id: "rw2",
      shortName: "RW 02",
      name: "RW 02 (Kebon Bambu)",
      rating: 66,
      tactic: "COUNTER_ATTACK",
      style: "Lari Kencang Tanpa Rem",
      kit: { primary: "#16a34a", secondary: "#fef08a", collar: "#14532d", stripe: "hoops" },
      roster: ["Darman Bambu", "Supri Pancing", "Wardi Kebon", "Samsul Lidi", "Rian Layangan"]
    },
    {
      id: "rw3",
      shortName: "RW 03",
      name: "RW 03 (Kampung Kulon)",
      rating: 67,
      tactic: "LOW_BLOCK",
      style: "Parkir Traktor & Sapuan Jauh",
      kit: { primary: "#eab308", secondary: "#1e293b", collar: "#1e293b", stripe: "sash" },
      roster: ["Slamet Sawah", "Tono Traktor", "Yusuf Gurame", "Anto Bambu", "Joko Cangkul"]
    },
    {
      id: "rw5",
      shortName: "RW 05",
      name: "RW 05 (Pasar Lama)",
      rating: 71,
      tactic: "HIGH_PRESS",
      style: "Pressing Ketat & Ngotot",
      kit: { primary: "#f97316", secondary: "#ffffff", collar: "#0f172a", stripe: "hoops" },
      roster: ["Ujang Daging", "Cecep Sayur", "Asep Kuli", "Dadang Parkir", "Mamat Tempe"]
    },
    {
      id: "rw6",
      shortName: "RW 06",
      name: "RW 06 (Pinggir Kali)",
      rating: 70,
      tactic: "POSSESSION",
      style: "Oper-Operan Licin",
      kit: { primary: "#0d9488", secondary: "#f8fafc", collar: "#fde047", stripe: "solid" },
      roster: ["Yudi Perahu", "Hendri Pasir", "Karto Jala", "Tedi Lele", "Arif Jembatan"]
    },
    {
      id: "rw7",
      shortName: "RW 07",
      name: "RW 07 (Gang Senggol)",
      rating: 74,
      tactic: "HIGH_PRESS",
      style: "Gegenpressing Setinggi Lutut",
      kit: { primary: "#7c3aed", secondary: "#fde047", collar: "#fde047", stripe: "vertical" },
      roster: ["Bambang Preman", "Gogon Tato", "Surya Knalpot", "Roni Bengkel", "Togar Besi"]
    },
    {
      id: "rw8",
      shortName: "RW 08",
      name: "RW 08 (Stasiun Lama)",
      rating: 73,
      tactic: "LOW_BLOCK",
      style: "Tembok Rel Kereta",
      kit: { primary: "#475569", secondary: "#f43f5e", collar: "#ffffff", stripe: "chest" },
      roster: ["Gatot Lokomotif", "Herman Peluit", "Bowo Gerbong", "Zainal Tiket", "Candra Peron"]
    },
    {
      id: "rw9",
      shortName: "RW 09",
      name: "RW 09 (Perumahan Baru)",
      rating: 69,
      tactic: "COUNTER_ATTACK",
      style: "Serangan Balik Kilat",
      kit: { primary: "#06b6d4", secondary: "#0f172a", collar: "#ffffff", stripe: "sash" },
      roster: ["Reza KPR", "Faisal Sales", "Indra Kantor", "Yoga Ojol", "Nanda Barista"]
    }
  ];

  const RANDOM_EVENTS = [
    {
      title: "📢 Patungan Jimpitan Warga",
      desc: "Ibu-ibu PKK dan warga keliling narik jimpitan buat nambahin uang kas tim RW.",
      options: [
        { text: "Terima & Ucapkan Terima Kasih (+Rp 150.000)", cash: 150000, morale: 5 },
        { text: "Minta Tambah Buat Beli Es Batu (+Rp 220.000, Moral -5%)", cash: 220000, morale: -5 }
      ]
    },
    {
      title: "🏍️ Striker Izin Nganter Galon",
      desc: "Menjelang latihan sore, Agus Knalpot dipanggil bos depot air buat nganter pesanan mendadak.",
      options: [
        { text: "Izinkan Aja, Biar Tetap Akur (Moral +6%, Stamina Tim -4)", cash: 0, morale: 6, staminaDelta: -4 },
        { text: "Kasih Uang Ganti Bensin Biar Tetap Latihan (-Rp 50.000, Moral +3%)", cash: -50000, morale: 3, staminaDelta: 3 }
      ]
    },
    {
      title: "🌧️ Lapangan Becek Habis Hujan",
      desc: "Lapangan desa tergenang air di kotak penalti. Panitia bingung mau lanjut atau kerja bakti dulu.",
      options: [
        { text: "Ajak Skuad Kerja Bakti Serok Air (Moral +10%, Stamina -6)", cash: 0, morale: 10, staminaDelta: -6 },
        { text: "Beli Pasir Urug Sekarung (-Rp 75.000, Stamina Aman)", cash: -75000, morale: 4, staminaDelta: 0 }
      ]
    },
    {
      title: "🕵️ Tawaran 'Sabun' Oknum Bandar",
      desc: "Orang tak dikenal di warung kopi nawarin duit supaya tim kamu sengaja ngalah di laga berikutnya.",
      options: [
        { text: "Tolak Mentah-Mentah! Harga Diri RW! (Moral +12%)", cash: 0, morale: 12 },
        { text: "Terima Diem-Diem Buat Kas (+Rp 400.000, Moral -25%)", cash: 400000, morale: -25 }
      ]
    },
    {
      title: "🍲 Traktiran Bubur Kacang Ijo",
      desc: "Warung Pojok ngasih diskon borongan bubur kacang ijo buat pemulihan fisik pemain.",
      options: [
        { text: "Borong Buat Satu Tim (-Rp 80.000, Stamina +12)", cash: -80000, morale: 6, staminaDelta: 12 },
        { text: "Lewati, Lagi Hemat Kas", cash: 0, morale: -2, staminaDelta: 0 }
      ]
    }
  ];

  let state = null;
  let currentScene = "TITLE"; // "TITLE" (Layar Utama) | "SETUP" (Pembuatan Tim Scene 2) | "GAME"
  let defaultTextSpeedMs = 2000;
  let currentTab = "home";
  let liveMatch = null;
  let matchTimer = null;
  let animFrameId = null;
  let toastTimeout = null;
  let loadingTimeout = null;
  let selectedSubOutId = null;

  function showToast(msg) {
    const el = document.getElementById("toastBanner");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.classList.add("hidden");
    }, 2300);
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
    let matchupLabel = `⚖️ Duel Taktik Seimbang (${uTac.short} vs ${oTac.short})`;

    if (uTac.counters === oTac.id) {
      baseBonus = 9;
      matchupLabel = `✅ COUNTER BERHASIL! ${uTac.short} membongkar ${oTac.short} lawan (+9)`;
    } else if (uTac.counteredBy === oTac.id) {
      baseBonus = -8;
      matchupLabel = `⚠️ TERKENA COUNTER! ${uTac.short} kewalahan hadapi ${oTac.short} lawan (-8)`;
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
    }, 980);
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
          <clipPath id="kitClip_${badgeNum}">
            <path d="M28 16 L40 12 Q50 20 60 12 L72 16 L92 32 L81 47 L72 40 L72 88 L28 88 L28 40 L19 47 L8 32 Z"/>
          </clipPath>
        </defs>
        <path d="M28 16 L40 12 Q50 20 60 12 L72 16 L92 32 L81 47 L72 40 L72 88 L28 88 L28 40 L19 47 L8 32 Z"
              fill="${p}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>
        <g clip-path="url(#kitClip_${badgeNum})">
          ${pattern}
        </g>
        <path d="M40 12 Q50 22 60 12" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="50" cy="54" r="13" fill="rgba(15,23,42,0.78)" stroke="${c}" stroke-width="1.5"/>
        <text x="50" y="58" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="900" font-family="sans-serif">${badgeNum}</text>
      </svg>
    `;
  }

  function renderRwCupTrophySvg() {
    return `
      <svg width="54" height="58" viewBox="0 0 90 96" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
        <!-- Pegangan Kiri & Kanan -->
        <path d="M25 22 H14 C10 22 10 38 18 42 L28 46" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M65 22 H76 C80 22 80 38 72 42 L62 46" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Badan Piala Emas -->
        <path d="M24 14 H66 L61 46 C59 56 52 61 45 61 C38 61 31 56 29 46 Z" fill="#fbbf24" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
        <!-- Kilau Piala -->
        <path d="M31 19 H37 L34 45 H29 Z" fill="#fef08a" opacity="0.85"/>
        <!-- Bintang di Tengah Piala -->
        <polygon points="45,25 48,32 55,32 49,37 51,44 45,40 39,44 41,37 35,32 42,32" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Leher & Alas Piala -->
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
      showToast("⚠️ Daftarkan tim dulu sebelum Save!");
      return;
    }
    const payload = {
      savedAt: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      data: state
    };
    localStorage.setItem(MANUAL_SAVE_KEY, JSON.stringify(payload));
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    showToast(`💾 Game tersimpan (${state.userShortRw} • ${getStageShortLabel(state.stage)})`);
  }

  function manualLoadGame() {
    const rawManual = localStorage.getItem(MANUAL_SAVE_KEY);
    const rawAuto = localStorage.getItem(SAVE_KEY);
    if (!rawManual && !rawAuto) {
      showToast("❌ Belum ada data simpanan!");
      return;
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
        showToast("❌ File simpanan tidak valid!");
        return;
      }
      if (matchTimer) clearInterval(matchTimer);
      if (animFrameId) cancelAnimationFrame(animFrameId);
      closeModal();
      liveMatch = null;
      currentTab = "home";
      state = loadedState;
      saveGame();
      render();
      showToast(`📂 Save dimuat: ${state.userShortRw}${timeLabel}`);
    } catch (e) {
      showToast("❌ Gagal memuat data simpanan!");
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
      if (!parsed.textSpeedMs || parsed.textSpeedMs < 1000) parsed.textSpeedMs = 2000;
      if (!TACTICS[parsed.tactic]) parsed.tactic = "POSSESSION";
      if (!parsed.userKit) {
        parsed.userKit = { primary: "#1e293b", secondary: "#16a34a", collar: "#fde047", stripe: "solid" };
      }
      if (!parsed.year) parsed.year = 2027;
      if (!parsed.monthIdx && parsed.monthIdx !== 0) parsed.monthIdx = 0; // 0 = Januari
      if (!parsed.weekInMonth) parsed.weekInMonth = 1; // 1..4
      if (!parsed.facilities) parsed.facilities = { pitch: 1, sponsor: 1, poskamling: 1 };
      if (!parsed.trophies) parsed.trophies = [];
      if (!parsed.bonBids) parsed.bonBids = generateBonMarketBids(parsed.userShortRw);
      if (!parsed.friendlyOppId) parsed.friendlyOppId = RIVALS[1].id;
      if (!Array.isArray(parsed.topScorers)) parsed.topScorers = [];
      if (!Array.isArray(parsed.topAssists)) parsed.topAssists = [];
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
    // 9 Tim RW:
    // Play-Off (1 pertandingan): User vs RW 09 -> pemenang masuk ke QF1 melawan RW 01
    // QF1 (Kiri Atas): RW 01 vs Pemenang Play-Off
    // QF2 (Kiri Bawah): RW 05 vs RW 06
    // QF3 (Kanan Atas): RW 07 vs RW 08
    // QF4 (Kanan Bawah): RW 02 vs RW 03
    // SF1 (Kiri): Pemenang QF1 vs Pemenang QF2
    // SF2 (Kanan): Pemenang QF3 vs Pemenang QF4
    // FINAL (Tengah): Pemenang SF1 vs Pemenang SF2
    const getRivalRef = (id) => {
      const r = RIVALS.find((x) => x.id === id);
      return { id: r.id, shortName: r.shortName, name: r.name, isUser: false };
    };

    return {
      playoff: {
        id: "PO",
        label: "Play-Off",
        home: userTeamObj,
        away: getRivalRef("rw9"),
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
          home: getRivalRef("rw1"),
          away: null, // diisi pemenang Play-Off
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
          home: getRivalRef("rw5"),
          away: getRivalRef("rw6"),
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
          home: getRivalRef("rw7"),
          away: getRivalRef("rw8"),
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
          home: getRivalRef("rw2"),
          away: getRivalRef("rw3"),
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
          home: null, // pemenang QF1
          away: null, // pemenang QF2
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
          home: null, // pemenang QF3
          away: null, // pemenang QF4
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
        home: null, // pemenang SF1
        away: null, // pemenang SF2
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
      monthIdx: 0, // Januari 2027 (Agustus = 7)
      weekInMonth: 1, // Week 1 - Week 4 tiap bulan
      facilities: { pitch: 1, sponsor: 1, poskamling: 1 },
      trophies: [],
      bonBids: generateBonMarketBids(userShortRw),
      friendlyOppId: RIVALS[1].id,
      showChampCelebration: false,
      lastChampQuote: "",
      stage: "PRESEASON", // PRESEASON (Jan-Jul & Sep-Des) | PLAYOFF -> QF -> SF -> FINAL (Agustus)
      eliminated: false,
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
    const hRtg = homeRival ? homeRival.rating : 70;
    const aRtg = awayRival ? awayRival.rating : 70;

    const diff = (hRtg - aRtg) * 0.08;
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
        // Simulasikan sisa turnamen sampai juara keluar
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
    const active = xi.filter((p) => !p.injured);
    if (active.length === 0) return 45;
    const avgSkill = active.reduce((acc, p) => acc + p.skill, 0) / xi.length;
    const avgStam = getAvgStarterStamina();
    const moraleBonus = (state.morale - 70) * 0.14;
    const stamFactor = avgStam < 45 ? -7 : avgStam > 80 ? 2 : 0;
    const tacticBonus = oppTactic ? evaluateTacticMatchup(state.tactic, oppTactic).bonus : evaluateTacticCondition(state.tactic).penalty;
    return Math.round(avgSkill + moraleBonus + stamFactor + tacticBonus);
  }


  function isAugustTournamentActive() {
    return state && state.monthIdx === 7 && !state.finished;
  }

  function getCalendarShortLabel() {
    if (!state) return "Jan 2027 • W1";
    const mShort = MONTHS_ID[state.monthIdx].slice(0, 3);
    return `${mShort} ${state.year} • W${state.weekInMonth}`;
  }

  function advanceCalendarWeek() {
    if (!state) return;
    // Pendapatan pasif mingguan dari Warung Sponsor Warga
    const sponsorIncome = state.facilities.sponsor * 35000;
    state.cash += sponsorIncome;

    // Pemulihan stamina alami mingguan terbantu Poskamling
    const stamRec = 6 + state.facilities.poskamling * 3;
    state.players.forEach((p) => {
      p.stamina = Math.min(100, p.stamina + stamRec);
      if (p.injured && Math.random() < 0.35) p.injured = false;
    });

    // Rival RW ikut bergerak di bursa bon tiap minggu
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

    state.weekInMonth += 1;
    if (state.weekInMonth > 4) {
      state.weekInMonth = 1;
      state.monthIdx += 1;
      if (state.monthIdx > 11) {
        state.monthIdx = 0;
        state.year += 1;
      }

      // Masuk bulan Agustus (monthIdx === 7): Mulai Turnamen Resmi RW Cup!
      if (state.monthIdx === 7) {
        const userTeamObj = { id: "user", shortName: state.userShortRw, name: state.userTeamName, isUser: true };
        state.bracket = buildTournamentBracket(userTeamObj);
        state.stage = "PLAYOFF";
        state.eliminated = false;
        state.finished = false;
        state.showChampCelebration = false;
        state.topScorers = [];
        state.topAssists = [];
        showToast(`🏆 AGUSTUS ${state.year} TIBA! Turnamen Resmi RW Cup Dimulai!`);
        return;
      } else {
        // Bulan selain Agustus: reset status turnamen tahunan agar siap siklus berikutnya
        state.stage = "PRESEASON";
        state.finished = false;
        state.eliminated = false;
        state.showChampCelebration = false;
        // Refresh bursa pemain bon tiap pergantian bulan
        state.bonBids = generateBonMarketBids(state.userShortRw);
      }
    }

    // Acak calon lawan uji coba berikutnya
    const nextOpp = RIVALS[Math.floor(Math.random() * RIVALS.length)];
    state.friendlyOppId = nextOpp.id;
    showToast(`📅 ${MONTHS_ID[state.monthIdx]} ${state.year} Week ${state.weekInMonth} (+${formatRp(sponsorIncome)} Sponsor)`);
  }

  function updateHeader() {
    const topStats = document.getElementById("topStats");
    const bottomNav = document.getElementById("bottomNav");
    const subEl = document.getElementById("headerSub");
    const headerActions = document.querySelector(".header-actions");
    const appEl = document.getElementById("app");
    if (!state || currentScene !== "GAME") {
      if (appEl) appEl.classList.add("no-nav-mode");
      topStats.classList.add("hidden");
      bottomNav.classList.add("hidden");
      if (headerActions) headerActions.classList.add("hidden");
      subEl.textContent = "Piala Agustusan Antar-RW • By Gamer ID 62";
      return;
    }
    if (appEl) appEl.classList.remove("no-nav-mode");
    if (headerActions) headerActions.classList.remove("hidden");
    topStats.classList.remove("hidden");
    bottomNav.classList.remove("hidden");

    subEl.textContent = `${state.userTeamName} • Mgr. ${state.managerName}`;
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
    overlay.classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modalOverlay").classList.add("hidden");
  }

  function renderVectorGameLogoSvg() {
    return `
      <svg width="290" height="175" viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" style="display:block;max-width:100%;height:auto;filter:drop-shadow(0 8px 16px rgba(0,0,0,0.45));">
        <!-- Perisai Emblem Vektor 2D -->
        <path d="M160 12 L252 34 L240 116 C234 150 198 172 160 182 C122 172 86 150 80 116 L68 34 Z"
              fill="#064e3b" stroke="#0f172a" stroke-width="5" stroke-linejoin="round"/>
        <path d="M160 20 L242 40 L231 113 C226 142 194 162 160 171 C126 162 94 142 89 113 L78 40 Z"
              fill="#10b981" stroke="#fde047" stroke-width="3" stroke-linejoin="round"/>

        <!-- Garis Lapangan & Bola Vektor di Bagian Atas Perisai -->
        <circle cx="160" cy="54" r="22" fill="#ffffff" stroke="#0f172a" stroke-width="3.5"/>
        <polygon points="160,41 171,49 167,62 153,62 149,49" fill="#0f172a"/>
        <line x1="160" y1="32" x2="160" y2="41" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="181" y1="47" x2="171" y2="49" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="174" y1="71" x2="167" y2="62" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="146" y1="71" x2="153" y2="62" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="139" y1="47" x2="149" y2="49" stroke="#0f172a" stroke-width="2.5"/>

        <!-- Bintang Kiri & Kanan -->
        <polygon points="114,50 117,56 124,56 118,60 120,67 114,63 108,67 110,60 104,56 111,56" fill="#fde047" stroke="#0f172a" stroke-width="2"/>
        <polygon points="206,50 209,56 216,56 210,60 212,67 206,63 200,67 202,60 196,56 203,56" fill="#fde047" stroke="#0f172a" stroke-width="2"/>

        <!-- Pita Banner Utama TARWE FOOTBALL -->
        <rect x="24" y="80" width="272" height="42" rx="10" fill="#0f172a" stroke="#fde047" stroke-width="3.5"/>
        <text x="160" y="108" text-anchor="middle" fill="#ffffff" font-size="25" font-weight="900" font-family="sans-serif" letter-spacing="1.5">TARWE FOOTBALL</text>

        <!-- Pita Sub-Judul MANAGER -->
        <rect x="74" y="118" width="172" height="26" rx="7" fill="#f59e0b" stroke="#0f172a" stroke-width="3"/>
        <text x="160" y="136" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="900" font-family="sans-serif" letter-spacing="4">MANAGER</text>

        <!-- Badge Bawah RW CUP -->
        <rect x="114" y="149" width="92" height="18" rx="9" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
        <text x="160" y="161" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900" font-family="sans-serif" letter-spacing="1">RW CUP 2D</text>
      </svg>
    `;
  }

  function openTitleSettingsModal() {
    const curSpeed = state ? state.textSpeedMs : defaultTextSpeedMs;
    showModal(`
      <h3 style="margin-bottom:6px;font-size:15px;">⚙️ Pengaturan Game</h3>
      <p style="font-size:11px;color:var(--muted);margin-bottom:10px;">
        Atur kecepatan jalannya teks pertandingan dan kelola data tersimpan.
      </p>

      <label style="font-size:10.5px;color:var(--muted);display:block;margin-bottom:3px;">Kecepatan Teks Pertandingan</label>
      <select id="selTitleSpeed" style="margin-bottom:10px;">
        ${SPEED_OPTIONS.map((opt) => `<option value="${opt.ms}" ${curSpeed === opt.ms ? "selected" : ""}>⏱️ ${opt.label}</option>`).join("")}
      </select>

      <button class="btn btn-danger" style="margin-bottom:8px;font-size:11px;" id="btnTitleClearSave">🗑️ Hapus Semua Data Save</button>
      <button class="btn" id="btnCloseTitleSettings">Simpan & Tutup</button>
    `);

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
        showToast("🗑️ Semua data save berhasil dihapus!");
      }
    };

    document.getElementById("btnCloseTitleSettings").onclick = () => {
      closeModal();
      showToast("✅ Pengaturan disimpan");
    };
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
            ⚽ NEW GAME
          </button>
          <button type="button" class="btn-title-main btn-title-load" id="btnTitleLoadGame">
            📂 LOAD ${hasSave ? "" : "(Kosong)"}
          </button>
          <button type="button" class="btn-title-main btn-title-settings" id="btnTitleSettings">
            ⚙️ PENGATURAN
          </button>
        </div>

        <div class="title-footer-credit">By Gamer ID 62</div>
      </div>
    `;

    document.getElementById("btnTitleNewGame").onclick = () => {
      currentScene = "SETUP";
      render();
    };

    document.getElementById("btnTitleLoadGame").onclick = () => {
      const rawManual = localStorage.getItem(MANUAL_SAVE_KEY);
      const rawAuto = localStorage.getItem(SAVE_KEY);
      if (!rawManual && !rawAuto) {
        showToast("❌ Belum ada data save! Klik NEW GAME dulu.");
        return;
      }
      manualLoadGame();
      if (state) {
        currentScene = "GAME";
        render();
      }
    };

    document.getElementById("btnTitleSettings").onclick = openTitleSettingsModal;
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

    main.innerHTML = `
      <div class="setup-logo-card" style="padding:9px 10px;">
        <div style="display:flex;align-items:center;gap:9px;">
          <div class="logo-emblem" style="width:36px;height:36px;font-size:18px;margin-bottom:0;">⚽</div>
          <div style="text-align:left;">
            <div class="logo-main-text" style="font-size:17px;">TARWE FOOTBALL</div>
            <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
              <span class="logo-sub-text" style="margin-top:0;font-size:9.5px;letter-spacing:3px;padding-left:0;">MANAGER</span>
              <span style="background:#0f172a;color:#fde047;border:1px solid rgba(255,255,255,0.3);font-size:8.5px;font-weight:800;padding:1px 6px;border-radius:999px;">🏆 9 TIM RW CUP</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card card-grow" style="justify-content:space-between;overflow-y:auto;">
        <div>
          <div class="card-title" style="margin-bottom:5px;">🏆 Pendaftaran Tim & Kustom Jersey</div>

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
              <div id="setupJerseyPreview">${renderJerseySvg(draftKit, "04")}</div>
              <span style="font-size:9px;color:var(--muted);font-weight:700;">JERSEY UTAMA TIM</span>
            </div>
          </div>

          <label style="font-size:9.5px;color:var(--muted);display:block;margin-bottom:2px;">Model Motif Jersey</label>
          <select id="selJerseyModel" style="margin-bottom:6px;padding:5px 7px;font-size:11px;">
            ${JERSEY_MODELS.map((m) => `<option value="${m.id}" ${m.id === draftKit.stripe ? "selected" : ""}>${m.label}</option>`).join("")}
          </select>

          <div class="grid-2" style="gap:6px;">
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
        </div>

        <div class="grid-2" style="margin-top:8px;">
          <button type="button" class="btn btn-sec" id="btnBackToTitle">⬅️ Layar Utama</button>
          <button type="button" class="btn" id="btnStartGame">Mulai Musim 2027 ⚽</button>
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
      const rwCode = getSelectedRwCode();
      document.getElementById("setupJerseyPreview").innerHTML = renderJerseySvg(draftKit, rwCode || "TM");
    };

    document.getElementById("selRwOptional").onchange = refreshPreview;

    document.getElementById("selJerseyModel").onchange = (e) => {
      draftKit.stripe = e.target.value;
      refreshPreview();
    };

    document.querySelectorAll("[data-prim]").forEach((btn) => {
      btn.onclick = () => {
        draftKit.primary = btn.getAttribute("data-prim");
        document.querySelectorAll("[data-prim]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        refreshPreview();
      };
    });

    document.querySelectorAll("[data-sec]").forEach((btn) => {
      btn.onclick = () => {
        draftKit.secondary = btn.getAttribute("data-sec");
        draftKit.collar = draftKit.secondary === "#eab308" ? "#ffffff" : "#fde047";
        document.querySelectorAll("[data-sec]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        refreshPreview();
      };
    });

    document.getElementById("btnBackToTitle").onclick = () => {
      currentScene = "TITLE";
      render();
    };

    document.getElementById("btnStartGame").onclick = () => {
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

  function renderConfettiHtml() {
    const colors = ["#fde047", "#34d399", "#38bdf8", "#f43f5e", "#a855f7", "#fb923c"];
    let html = '<div class="confetti-layer">';
    for (let i = 0; i < 26; i++) {
      const left = (i * 3.85) % 100;
      const delay = ((i * 0.23) % 2.4).toFixed(2);
      const dur = (2.1 + (i % 5) * 0.35).toFixed(2);
      const col = colors[i % colors.length];
      html += `<div class="confetti-piece" style="left:${left}%;background:${col};animation-duration:${dur}s;animation-delay:${delay}s;"></div>`;
    }
    html += "</div>";
    return html;
  }

  function getKampungAtmosphere() {
    const seed = (state.year * 48 + state.monthIdx * 4 + state.weekInMonth) % 12;
    if (seed === 3 || seed === 9) {
      return {
        id: "RAIN",
        label: "🌧️ Hujan Becek",
        skyTop: "#1e293b",
        skyBot: "#334155",
        pitchFill: "#14532d",
        puddle: true,
        sunOrMoon: "cloud",
        note: "Lapangan agak becek, kontrol bola ekstra hati-hati"
      };
    }
    if (seed === 2 || seed === 6 || seed === 10) {
      return {
        id: "SUNSET",
        label: "🌅 Sore Senja",
        skyTop: "#7c2d12",
        skyBot: "#f59e0b",
        pitchFill: "#15803d",
        puddle: false,
        sunOrMoon: "sunset",
        note: "Angin sore sejuk, warga mulai ramai nongkrong"
      };
    }
    if (seed === 5 || seed === 11) {
      return {
        id: "NIGHT",
        label: "🌙 Malam Ronda",
        skyTop: "#020617",
        skyBot: "#0f172a",
        pitchFill: "#14532d",
        puddle: false,
        sunOrMoon: "moon",
        note: "Lampu poskamling menyala, suasana kampung adem"
      };
    }
    return {
      id: "CLEAR",
      label: "☀️ Cerah Terang",
      skyTop: "#0369a1",
      skyBot: "#38bdf8",
      pitchFill: "#16a34a",
      puddle: false,
      sunOrMoon: "sun",
      note: "Cuaca cerah mantap buat latihan & kumpul warga"
    };
  }

  function renderKampungDioramaSvg() {
    const pLv = state.facilities.pitch;
    const sLv = state.facilities.sponsor;
    const kLv = state.facilities.poskamling;
    const kitP = state.userKit.primary || "#10b981";
    const kitS = state.userKit.secondary || "#fde047";
    const atm = getKampungAtmosphere();

    const pitchBannerColor = pLv >= 3 ? "#f59e0b" : pLv >= 2 ? "#38bdf8" : "#10b981";
    const sponsorAwning = sLv >= 3 ? "#dc2626" : sLv >= 2 ? "#2563eb" : "#ea580c";
    const posRoof = kLv >= 3 ? "#7c3aed" : kLv >= 2 ? "#0d9488" : "#b45309";
    const winGlow = atm.id === "NIGHT" ? "#fde047" : "#38bdf8";

    let skyDecor = `<circle cx="326" cy="14" r="7" fill="#fde047" stroke="#0f172a" stroke-width="1.2"/>`;
    if (atm.sunOrMoon === "sunset") {
      skyDecor = `<circle cx="318" cy="22" r="9" fill="#fb923c" stroke="#fef08a" stroke-width="1.2"/>`;
    } else if (atm.sunOrMoon === "moon") {
      skyDecor = `<circle cx="326" cy="14" r="6.5" fill="#fef08a"/><circle cx="329" cy="12" r="5.5" fill="${atm.skyTop}"/>`;
    } else if (atm.sunOrMoon === "cloud") {
      skyDecor = `
        <ellipse cx="320" cy="14" rx="11" ry="5" fill="#94a3b8" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="313" y1="20" x2="311" y2="25" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="320" y1="20" x2="318" y2="25" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="327" y1="20" x2="325" y2="25" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
      `;
    }

    const puddleSvg = atm.puddle
      ? `<ellipse cx="62" cy="56" rx="14" ry="4.5" fill="#38bdf8" opacity="0.45"/><ellipse cx="108" cy="40" rx="11" ry="3.5" fill="#38bdf8" opacity="0.4"/>`
      : "";

    const rainOverlay = atm.id === "RAIN"
      ? `
        <line x1="35" y1="6" x2="31" y2="18" stroke="#bae6fd" stroke-width="1.1" opacity="0.65"/>
        <line x1="115" y1="10" x2="111" y2="22" stroke="#bae6fd" stroke-width="1.1" opacity="0.65"/>
        <line x1="195" y1="5" x2="191" y2="17" stroke="#bae6fd" stroke-width="1.1" opacity="0.65"/>
        <line x1="275" y1="9" x2="271" y2="21" stroke="#bae6fd" stroke-width="1.1" opacity="0.65"/>
      `
      : "";

    return `
      <div class="kampung-diorama-card">
        <div class="diorama-top-row">
          <span>🏘️ DIORAMA ${state.userShortRw.toUpperCase()} • ${atm.label}</span>
          <span style="color:#fde047;">MORAL ${state.morale}%</span>
        </div>
        <svg width="100%" height="78" viewBox="0 0 360 78" xmlns="http://www.w3.org/2000/svg" style="display:block;border-radius:6px;background:linear-gradient(180deg,${atm.skyTop} 0%,${atm.skyBot} 36%,${atm.pitchFill} 100%);border:1px solid #334155;">
          ${skyDecor}
          <!-- Lapangan Bola Kampung (Kiri) -->
          <polygon points="8,25 148,25 156,73 4,73" fill="${atm.pitchFill}" stroke="#dcfce7" stroke-width="2"/>
          <line x1="78" y1="25" x2="78" y2="73" stroke="#dcfce7" stroke-width="1.5"/>
          <ellipse cx="78" cy="49" rx="14" ry="10" fill="none" stroke="#dcfce7" stroke-width="1.5"/>
          ${puddleSvg}
          <!-- Gawang Kiri & Kanan -->
          <rect x="6" y="41" width="8" height="16" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="1.5"/>
          <rect x="142" y="41" width="8" height="16" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="1.5"/>
          <!-- Papan Skor / Banner Level Lapangan -->
          <rect x="34" y="8" width="88" height="12" rx="4" fill="#0f172a" stroke="${pitchBannerColor}" stroke-width="1.5"/>
          <text x="78" y="16.5" text-anchor="middle" fill="#ffffff" font-size="7.5" font-weight="800" font-family="sans-serif">LAPANGAN LV.${pLv}</text>

          <!-- Pemain Mini Berjersey Tim (2D Vector) -->
          <circle cx="56" cy="45" r="4" fill="${kitP}" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="104" cy="53" r="4" fill="${kitS}" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="80" cy="50" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>

          <!-- Warung Sponsor Warga (Tengah) -->
          <rect x="166" y="34" width="84" height="36" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <polygon points="162,34 254,34 247,20 169,20" fill="${sponsorAwning}" stroke="#0f172a" stroke-width="2"/>
          <rect x="174" y="44" width="24" height="16" rx="2" fill="${winGlow}" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="208" y="44" width="32" height="26" rx="2" fill="#0f172a" stroke="#94a3b8" stroke-width="1.3"/>
          <text x="208" y="15" text-anchor="middle" fill="#fde047" font-size="7.5" font-weight="800" font-family="sans-serif">SPONSOR LV.${sLv}</text>

          <!-- Poskamling Pemulihan (Kanan) -->
          <rect x="264" y="38" width="84" height="32" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2"/>
          <polygon points="260,38 352,38 342,24 270,24" fill="${posRoof}" stroke="#0f172a" stroke-width="2"/>
          <rect x="274" y="48" width="22" height="14" rx="2" fill="${winGlow}" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="306" y="46" width="32" height="24" rx="2" fill="#92400e" stroke="#0f172a" stroke-width="1.3"/>
          <text x="306" y="15" text-anchor="middle" fill="#6ee7b7" font-size="7.5" font-weight="800" font-family="sans-serif">POSKAMLING LV.${kLv}</text>
          ${rainOverlay}
        </svg>
        <div class="diorama-caption">
          ${atm.note} • ${MONTHS_ID[state.monthIdx]} W${state.weekInMonth}
        </div>
      </div>
    `;
  }

  function renderHome() {
    const main = document.getElementById("mainContent");

    // 1. Layar Selebrasi Juara Turnamen RW Cup (Animasi + Keterangan Gokil + Lanjut Siklus Musim)
    if (state.finished) {
      const isChamp = state.bracket.champion && state.bracket.champion.isUser;
      const champName = state.bracket.champion ? state.bracket.champion.shortName : "RW 01";
      const gokilText = state.lastChampQuote || CHAMPION_GOKIL_QUOTES[0];

      if (isChamp) {
        main.innerHTML = `
          <div class="champ-celebration-wrap">
            ${renderConfettiHtml()}
            <div style="z-index:2;width:100%;">
              <div class="badge" style="background:#f59e0b;color:#0f172a;font-size:10px;padding:3px 10px;">🎉 KONVOI JUARA RW CUP ${state.year} 🎉</div>
              <h2 style="font-size:18px;font-weight:900;color:#fde047;margin-top:6px;text-shadow:0 2px 8px rgba(0,0,0,0.6);">
                ${state.userTeamName.toUpperCase()} JUARA!
              </h2>
            </div>

            <div class="trophy-bounce-hero" style="z-index:2;">
              ${renderRwCupTrophySvg()}
            </div>

            <div class="gokil-quote-box">
              ${gokilText}
              <div style="margin-top:5px;color:#6ee7b7;font-weight:800;font-size:10px;">
                🏆 Koleksi Trofi Kampung: ${state.trophies.length} Piala • Kas RW: ${formatRp(state.cash)}
              </div>
            </div>

            <div class="grid-2" style="width:100%;z-index:2;">
              <button class="btn btn-sec" id="btnViewBracketEnd">🏆 Lihat Bagan</button>
              <button class="btn btn-amber" id="btnContinueNextMonth">Lanjut September ${state.year} ➡️</button>
            </div>
          </div>
        `;
      } else {
        main.innerHTML = `
          <div class="card card-grow" style="text-align:center;justify-content:center;">
            <div style="font-size:40px;margin-bottom:6px;">💔</div>
            <h3 style="margin-bottom:6px;font-size:16px;">Langkah Terhenti di RW Cup ${state.year}</h3>
            <p style="font-size:12px;color:var(--muted);margin-bottom:10px;line-height:1.45;">
              <strong>${state.userTeamName}</strong> tersingkir di babak gugur. Juara RW Cup ${state.year} diraih oleh <strong>${champName}</strong>.
            </p>
            <p style="font-size:11px;color:#6ee7b7;margin-bottom:14px;">
              Tenang Bos! Lanjut ke bulan September ${state.year} buat bangun skuad, kumpulin dana, dan balas dendam di RW Cup ${state.year + 1}!
            </p>
            <div class="grid-2">
              <button class="btn btn-sec" id="btnViewBracketEnd">🏆 Lihat Bagan</button>
              <button class="btn" id="btnContinueNextMonth">Lanjut September ${state.year} ➡️</button>
            </div>
          </div>
        `;
      }

      document.getElementById("btnViewBracketEnd").onclick = () => {
        currentTab = "table";
        render();
      };
      document.getElementById("btnContinueNextMonth").onclick = () => {
        state.monthIdx = 8; // September
        state.weekInMonth = 1;
        state.stage = "PRESEASON";
        state.finished = false;
        state.eliminated = false;
        state.showChampCelebration = false;
        state.bonBids = generateBonMarketBids(state.userShortRw);
        saveGame();
        render();
        showToast(`📅 Memasuki September ${state.year} — Persiapan Musim ${state.year + 1}!`);
      };
      return;
    }

    // 2. Fase Turnamen Resmi Bulan Agustus (RW Cup)
    if (isAugustTournamentActive()) {
      const currentSlot = getUserCurrentMatchSlot();
      const opp = getOpponentFromSlot(currentSlot);
      const stageShort = getStageShortLabel(state.stage);
      const nextStageHint =
        state.stage === "PLAYOFF"
          ? "Pemenang lolos ke 1/4 Final melawan RW 01"
          : state.stage === "QF"
          ? "Sistem Gugur • Pemenang melaju ke Semi Final"
          : state.stage === "SF"
          ? "Sistem Gugur • Pemenang melaju ke Final RW Cup"
          : "Partai Puncak • Pemenang angkat Piala RW Cup";

      const teamRating = getTeamRating(opp.tactic);
      const bonWageTotal = state.players.reduce((s, p) => s + p.wage, 0);
      const curSpeed = getTickMs();
      const oppTacObj = TACTICS[opp.tactic] || TACTICS.POSSESSION;
      const matchup = evaluateTacticMatchup(state.tactic, opp.tactic);
      const avgStam = getAvgStarterStamina();
      const oppNum = opp.shortName.replace(/\D/g, "") || "01";

      main.innerHTML = `
        <div class="card card-grow" style="justify-content:space-between;">
          <div>
            <div class="card-title">
              <span>🏆 RW Cup ${state.year} • ${stageShort}</span>
              <span class="badge">XI Rtg ${teamRating} • Stm ${avgStam}%</span>
            </div>

            <label style="font-size:10px;color:var(--muted);display:block;margin-bottom:2px;">Instruksi Taktik (Moral & Stamina)</label>
            <select id="selTactic">
              ${Object.values(TACTICS).map((t) => `<option value="${t.id}" ${state.tactic === t.id ? "selected" : ""}>${t.label}</option>`).join("")}
            </select>

            <div class="tactic-hint ${matchup.cond.ok ? "" : "warn-state"}" id="tacticHintBox">
              <strong>${matchup.label}</strong><br>
              <span style="color:#cbd5e1;">Lawan: <strong>${oppTacObj.short}</strong> • ${TACTICS[state.tactic].desc}</span>
            </div>

            <label style="font-size:10px;color:var(--muted);display:block;margin-bottom:2px;">Kecepatan Teks & Pergerakan Bola</label>
            <select id="selSpeedHome">
              ${SPEED_OPTIONS.map((opt) => `<option value="${opt.ms}" ${curSpeed === opt.ms ? "selected" : ""}>⏱️ ${opt.label}</option>`).join("")}
            </select>
          </div>

          <div class="jersey-matchup-box">
            <div class="jersey-row">
              <div class="jersey-side">
                ${renderJerseySvg(state.userKit, state.rwNumber || "TM")}
                <div class="jersey-team-name">${state.userShortRw}</div>
                <div class="jersey-team-sub">${state.userTeamName.replace(state.userShortRw, "").replace(/[()]/g, "").trim() || "Tim Kita"}</div>
              </div>
              <div class="vs-center-col">
                <div class="vs-badge">VS</div>
                <div class="vs-week-pill">${stageShort}</div>
              </div>
              <div class="jersey-side">
                ${renderJerseySvg(opp.kit, oppNum)}
                <div class="jersey-team-name">${opp.shortName}</div>
                <div class="jersey-team-sub">${opp.name.replace(opp.shortName, "").replace(/[()]/g, "").trim()}</div>
              </div>
            </div>
            <div class="next-match-sub">${nextStageHint}</div>
          </div>

          <div>
            <div style="font-size:10px;color:var(--muted);margin-bottom:4px;text-align:center;">
              Biaya Operasional Laga (Air + Upah Bon): <strong style="color:#fff;">${formatRp(50000 + bonWageTotal)}</strong>
            </div>
            <button class="btn" id="btnKickOff">⚽ TANDING ${stageShort.toUpperCase()} (11 vs 11)!</button>
          </div>
        </div>

        <div class="card" style="flex-shrink:0;">
          <div class="card-title">🧰 Logistik Cepat Turnamen</div>
          <div class="grid-2">
            <button class="btn btn-sec" style="padding:6px 8px;" id="btnDrink">💧 Beli Air Dus<br><span style="font-size:9.5px;color:var(--muted);">-Rp 40rb (+15 Stamina)</span></button>
            <button class="btn btn-sec" style="padding:6px 8px;" id="btnMassage">💆 Panggil Tukang Urut<br><span style="font-size:9.5px;color:var(--muted);">-Rp 75rb (Sembuh Cedera)</span></button>
          </div>
        </div>
      `;

      document.getElementById("selTactic").onchange = (e) => {
        state.tactic = e.target.value;
        saveGame();
        renderHome();
      };
      document.getElementById("selSpeedHome").onchange = (e) => {
        state.textSpeedMs = Number(e.target.value);
        saveGame();
      };
      document.getElementById("btnDrink").onclick = () => {
        if (state.cash < 40000) return alert("Kas RW kurang buat beli air mineral!");
        playActivityLoading("drink", () => {
          state.cash -= 40000;
          state.players.forEach((p) => (p.stamina = Math.min(100, p.stamina + 15)));
          saveGame();
          render();
          showToast("💧 Stamina seluruh skuad bertambah +15!");
        });
      };
      document.getElementById("btnMassage").onclick = () => {
        const injuredCount = state.players.filter((p) => p.injured).length;
        if (injuredCount === 0) return alert("Nggak ada pemain yang keseleo saat ini.");
        if (state.cash < 75000) return alert("Kas RW nggak cukup bayar tukang urut!");
        playActivityLoading("massage", () => {
          state.cash -= 75000;
          state.players.forEach((p) => (p.injured = false));
          saveGame();
          render();
          showToast("💆 Pemain keseleo sudah pulih & siap tanding!");
        });
      };
      document.getElementById("btnKickOff").onclick = () => startMatch(opp, currentSlot, false);
      return;
    }

    // 3. Fase Bulanan Pra-Musim (Jan-Jul) & Pasca-Musim (Sep-Des) — Tak Berujung!
    const monthName = MONTHS_ID[state.monthIdx];
    const monthsToAug = state.monthIdx < 7 ? 7 - state.monthIdx : 12 - state.monthIdx + 7;
    const friendlyOpp = RIVALS.find((r) => r.id === state.friendlyOppId) || RIVALS[1];
    const teamRating = getTeamRating(friendlyOpp.tactic);
    const avgStam = getAvgStarterStamina();
    const oppNum = friendlyOpp.shortName.replace(/\D/g, "") || "02";

    const pitchCost = state.facilities.pitch * 180000;
    const sponsorCost = state.facilities.sponsor * 200000;
    const posCost = state.facilities.poskamling * 160000;

    main.innerHTML = `
      <div class="card card-grow pc-home-split" style="justify-content:space-between;overflow-y:auto;">
        <div class="pc-col-stack">
          <div>
            <div class="cal-strip">
              <span>📅 <strong>${monthName} ${state.year}</strong> • Minggu ke-${state.weekInMonth}/4</span>
              <span class="cal-pill">⏳ ${monthsToAug} Bln ke RW Cup</span>
            </div>

            <div class="card-title" style="margin-bottom:4px;">
              <span>🤝 Laga Persahabatan & Pemanasan</span>
              <span class="badge">XI Rtg ${teamRating} • Stm ${avgStam}%</span>
            </div>

            <div class="jersey-matchup-box" style="padding:6px 8px;margin-bottom:5px;">
              <div class="jersey-row">
                <div class="jersey-side">
                  ${renderJerseySvg(state.userKit, state.rwNumber || "TM")}
                  <div class="jersey-team-name">${state.userShortRw}</div>
                </div>
                <div class="vs-center-col">
                  <div class="vs-badge">VS</div>
                  <div class="vs-week-pill">Uji Coba</div>
                </div>
                <div class="jersey-side">
                  ${renderJerseySvg(friendlyOpp.kit, oppNum)}
                  <div class="jersey-team-name">${friendlyOpp.shortName}</div>
                </div>
              </div>
              <div class="next-match-sub">Lawan: ${friendlyOpp.name} (Rtg ${friendlyOpp.rating}) • Saweran & Latih Skill</div>
            </div>

            <div class="grid-2" style="margin-bottom:6px;">
              <button class="btn" style="padding:7px 8px;font-size:11px;" id="btnFriendlyMatch">⚽ Main Uji Coba (-Rp 25rb)</button>
              <button class="btn btn-amber" style="padding:7px 8px;font-size:11px;" id="btnNextWeek">⏭️ Lanjut Minggu Depan</button>
            </div>
          </div>

          <div>
            <div class="card-title" style="margin-bottom:4px;">
              <span>🏗️ Upgrade Fasilitas Kampung</span>
              <span class="badge">🏆 ${state.trophies.length} Trofi</span>
            </div>
            <div class="facility-grid" style="margin-bottom:0;">
              <div class="fac-card">
                <div class="fac-title">⚽ Lapangan</div>
                <div class="fac-lvl">Lv.${state.facilities.pitch} (+Skill)</div>
                <button class="fac-btn" id="btnUpPitch">Up ${formatRp(pitchCost)}</button>
              </div>
              <div class="fac-card">
                <div class="fac-title">🏪 Sponsor</div>
                <div class="fac-lvl">Lv.${state.facilities.sponsor} (+Kas/W)</div>
                <button class="fac-btn" id="btnUpSponsor">Up ${formatRp(sponsorCost)}</button>
              </div>
              <div class="fac-card">
                <div class="fac-title">🛖 Poskamling</div>
                <div class="fac-lvl">Lv.${state.facilities.poskamling} (+Stm)</div>
                <button class="fac-btn" id="btnUpPos">Up ${formatRp(posCost)}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="pc-col-stack">
          ${renderKampungDioramaSvg()}
          <div>
            <div class="card-title" style="margin-bottom:4px;">🧰 Aktivitas Warga & Cari Dana</div>
            <div class="grid-2">
              <button class="btn btn-sec" style="padding:5px 7px;font-size:10.5px;" id="btnFundraise">🎪 Bazar & Jimpitan<br><span style="font-size:9px;color:#6ee7b7;">+Kas Warga (1 Minggu)</span></button>
              <button class="btn btn-sec" style="padding:5px 7px;font-size:10.5px;" id="btnKopi">☕ Ngopi Bareng Warga<br><span style="font-size:9px;color:var(--muted);">-Rp 50rb (+12% Moral)</span></button>
              <button class="btn btn-sec" style="padding:5px 7px;font-size:10.5px;" id="btnDrink">💧 Beli Air Dus<br><span style="font-size:9px;color:var(--muted);">-Rp 40rb (+15 Stamina)</span></button>
              <button class="btn btn-sec" style="padding:5px 7px;font-size:10.5px;" id="btnEvent">🎲 Cek Situasi Kampung<br><span style="font-size:9px;color:#fde047;">Event Acak Warga</span></button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btnFriendlyMatch").onclick = () => {
      if (state.cash < 25000) return alert("Kas RW kurang buat sewa bola & air uji coba (Rp 25.000)!");
      startMatch(friendlyOpp, null, true);
    };

    document.getElementById("btnNextWeek").onclick = () => {
      advanceCalendarWeek();
      saveGame();
      render();
    };

    document.getElementById("btnFundraise").onclick = () => {
      playActivityLoading("event", () => {
        const gain = 95000 + state.facilities.sponsor * 30000 + Math.floor(Math.random() * 45000);
        state.cash += gain;
        state.morale = Math.min(100, state.morale + 5);
        advanceCalendarWeek();
        saveGame();
        render();
        showToast(`🎪 Bazar & Jimpitan Warga sukses! Kas +${formatRp(gain)} & Moral +5%`);
      });
    };

    document.getElementById("btnUpPitch").onclick = () => {
      if (state.cash < pitchCost) return alert("Kas RW belum cukup untuk renovasi lapangan!");
      state.cash -= pitchCost;
      state.facilities.pitch += 1;
      state.players.forEach((p) => {
        if (p.wage === 0) p.skill = Math.min(95, p.skill + 1);
      });
      saveGame();
      render();
      showToast(`⚽ Lapangan Latihan naik ke Lv.${state.facilities.pitch}! Skill pemain lokal +1!`);
    };

    document.getElementById("btnUpSponsor").onclick = () => {
      if (state.cash < sponsorCost) return alert("Kas RW belum cukup untuk buka lapak sponsor!");
      state.cash -= sponsorCost;
      state.facilities.sponsor += 1;
      saveGame();
      render();
      showToast(`🏪 Warung Sponsor naik ke Lv.${state.facilities.sponsor}! Pemasukan mingguan naik!`);
    };

    document.getElementById("btnUpPos").onclick = () => {
      if (state.cash < posCost) return alert("Kas RW belum cukup untuk upgrade poskamling!");
      state.cash -= posCost;
      state.facilities.poskamling += 1;
      state.players.forEach((p) => (p.stamina = Math.min(100, p.stamina + 10)));
      saveGame();
      render();
      showToast(`🛖 Poskamling Pemulihan naik ke Lv.${state.facilities.poskamling}! Pemulihan stamina makin cepat!`);
    };

    document.getElementById("btnDrink").onclick = () => {
      if (state.cash < 40000) return alert("Kas RW kurang buat beli air mineral!");
      playActivityLoading("drink", () => {
        state.cash -= 40000;
        state.players.forEach((p) => (p.stamina = Math.min(100, p.stamina + 15)));
        saveGame();
        render();
        showToast("💧 Stamina seluruh skuad bertambah +15!");
      });
    };

    document.getElementById("btnKopi").onclick = () => {
      if (state.cash < 50000) return alert("Kas RW kurang buat traktir kopi & gorengan!");
      playActivityLoading("kopi", () => {
        state.cash -= 50000;
        state.morale = Math.min(100, state.morale + 12);
        saveGame();
        render();
        showToast("☕ Moral & kekompakan warga naik +12%!");
      });
    };

    document.getElementById("btnEvent").onclick = () => {
      playActivityLoading("event", () => {
        triggerRandomEvent();
      });
    };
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
        const chosen = ev.options[Number(btn.getAttribute("data-ev-idx"))];
        state.cash += chosen.cash || 0;
        state.morale = Math.max(10, Math.min(100, state.morale + (chosen.morale || 0)));
        if (chosen.staminaDelta) {
          state.players.forEach((p) => {
            p.stamina = Math.max(20, Math.min(100, p.stamina + chosen.staminaDelta));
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
      holderText: `Bola di kaki ${starter.name} (${state.userShortRw})`,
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
        ballRadius * (1 - bounceOffset / (dpr * 45) * 0.35),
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
      const statusPrefix = liveMatch.paused ? "⏸️ [PAUSE] " : "⚽ ";
      ctx.fillText(`${statusPrefix}${v.holderText}`, w / 2, barY + barH / 2);

      animFrameId = requestAnimationFrame(step);
    };

    animFrameId = requestAnimationFrame(step);
  }

  function setMatchSpeed(newMs) {
    state.textSpeedMs = Math.max(1000, Math.min(3000, Number(newMs)));
    saveGame();
    if (!liveMatch) return;
    if (!liveMatch.paused) {
      if (liveMatch.phase === "FIRST_HALF") runFirstHalf();
      else if (liveMatch.phase === "SECOND_HALF") runSecondHalfLoop();
    }
    renderLiveMatch();
  }

  function openPauseModal() {
    if (!liveMatch || (liveMatch.phase !== "FIRST_HALF" && liveMatch.phase !== "SECOND_HALF")) return;
    liveMatch.paused = true;
    if (matchTimer) clearInterval(matchTimer);
    selectedSubOutId = null;
    renderPauseModalContent();
  }

  function resumeMatchFromPause() {
    if (!liveMatch) return;
    liveMatch.paused = false;
    closeModal();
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
            .map(
              (p) => `
            <div class="sub-slot">
              <div>
                <strong>${p.name}</strong> <span class="badge">${p.role}</span>
                <div style="font-size:9.5px;color:var(--muted);">Skill ${p.skill} • Stamina <strong style="color:${p.stamina < 45 ? "#ef4444" : "#10b981"}">${p.stamina}%</strong></div>
              </div>
              <button class="btn btn-sm btn-danger" data-sub-out="${p.id}">Tarik Keluar</button>
            </div>
          `
            )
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
                  .map(
                    (b) => `
                <div class="sub-slot">
                  <div>
                    <strong>${b.name}</strong> <span class="badge">${b.role}</span>
                    <div style="font-size:9.5px;color:#6ee7b7;">Skill ${b.skill} • Stamina ${b.stamina}%</div>
                  </div>
                  <button class="btn btn-sm" data-sub-in="${b.id}">Masukkan</button>
                </div>
              `
                  )
                  .join("")
          }
        </div>
      `;
    }

    showModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="font-size:14.5px;">⏸️ Jeda Taktik & Pergantian (${liveMatch.minute}')</h3>
        <span class="badge">Ganti: ${liveMatch.subsUsed}/${liveMatch.maxSubs}</span>
      </div>

      <label style="font-size:10.5px;color:var(--muted);display:block;margin-bottom:2px;">Ubah Taktik (Lawan: ${oppTacObj.short} • Moral ${state.morale}% • Stm ${getAvgStarterStamina()}%)</label>
      <select id="selPauseTactic">
        ${Object.values(TACTICS).map((t) => `<option value="${t.id}" ${state.tactic === t.id ? "selected" : ""}>${t.label}</option>`).join("")}
      </select>
      <div class="tactic-hint ${matchup.cond.ok ? "" : "warn-state"}" style="margin-bottom:8px;">
        <strong>${matchup.label}</strong>
      </div>

      <div style="font-size:11.5px;font-weight:700;margin-bottom:4px;">🔄 Pergantian Pemain</div>
      ${subSectionHtml}

      <button class="btn" id="btnResumeMatch">▶️ LANJUTKAN PERTANDINGAN</button>
    `);

    document.getElementById("selPauseTactic").onchange = (e) => {
      const oldTac = TACTICS[state.tactic].short;
      state.tactic = e.target.value;
      const newTac = TACTICS[state.tactic].short;
      const newMatchup = evaluateTacticMatchup(state.tactic, opp.tactic);
      saveGame();
      liveMatch.logs.unshift(
        `<span class="log-half">${liveMatch.minute}' 📋 Taktik diubah dari ${oldTac} ke ${newTac}. (${newMatchup.label})</span>`
      );
      renderPauseModalContent();
    };

    document.querySelectorAll("[data-sub-out]").forEach((btn) => {
      btn.onclick = () => {
        selectedSubOutId = Number(btn.getAttribute("data-sub-out"));
        renderPauseModalContent();
      };
    });

    const btnCancelSub = document.getElementById("btnCancelSubSelect");
    if (btnCancelSub) {
      btnCancelSub.onclick = () => {
        selectedSubOutId = null;
        renderPauseModalContent();
      };
    }

    document.querySelectorAll("[data-sub-in]").forEach((btn) => {
      btn.onclick = () => {
        const inId = Number(btn.getAttribute("data-sub-in"));
        const pOut = state.players.find((p) => p.id === selectedSubOutId);
        const pIn = state.players.find((p) => p.id === inId);
        if (pOut && pIn && liveMatch.subsUsed < liveMatch.maxSubs) {
          pOut.isStarter = false;
          pIn.isStarter = true;
          liveMatch.subsUsed += 1;
          saveGame();
          liveMatch.logs.unshift(
            `<span class="log-half">${liveMatch.minute}' 🔄 PERGANTIAN PEMAIN! ${pIn.name} (${pIn.role}, Stm ${pIn.stamina}%) masuk menggantikan ${pOut.name}.</span>`
          );
          selectedSubOutId = null;
          renderPauseModalContent();
        }
      };
    });

    document.getElementById("btnResumeMatch").onclick = resumeMatchFromPause;
  }

  function startMatch(opp, bracketSlot, isFriendly) {
    const bonWageTotal = isFriendly ? 0 : state.players.reduce((s, p) => s + p.wage, 0);
    const matchCost = (isFriendly ? 25000 : 50000) + bonWageTotal;
    state.cash -= matchCost;

    const matchup = evaluateTacticMatchup(state.tactic, opp.tactic);
    const oppTacObj = TACTICS[opp.tactic] || TACTICS.POSSESSION;
    const titleLabel = isFriendly ? `Uji Coba (${MONTHS_ID[state.monthIdx]} W${state.weekInMonth})` : getStageShortLabel(state.stage);
    const fullBanner = isFriendly
      ? `🤝 LAGA PERSAHABATAN PRA-MUSIM • ${MONTHS_ID[state.monthIdx]} ${state.year} Week ${state.weekInMonth}`
      : `🏆 ${getStageFullLabel(state.stage)} (${state.year})`;

    liveMatch = {
      opp,
      bracketSlot,
      isFriendly: Boolean(isFriendly),
      stageLabel: titleLabel,
      minute: 0,
      half: 1,
      phase: "FIRST_HALF",
      paused: false,
      subsUsed: 0,
      maxSubs: 3,
      userScore: 0,
      oppScore: 0,
      visual: createVisualState(),
      logs: [
        `<span class="log-half">0' ${fullBanner}</span>`,
        `<span class="log-half">0' 📋 Analisa Taktik: ${state.userShortRw} (${TACTICS[state.tactic].short}) vs ${opp.shortName} (${oppTacObj.short}) → ${matchup.label}</span>`,
        `0' 📣 PRIITTT!! Kick-off babak pertama dimulai! ${isFriendly ? "Ajang pemanasan & cari saweran penonton!" : "Sistem gugur, wajib menang!"}`
      ]
    };

    renderLiveMatch();
    runFirstHalf();
  }

  function runFirstHalf() {
    if (matchTimer) clearInterval(matchTimer);
    matchTimer = setInterval(() => {
      if (!liveMatch || liveMatch.phase !== "FIRST_HALF" || liveMatch.paused) {
        if (!liveMatch || liveMatch.phase !== "FIRST_HALF") clearInterval(matchTimer);
        return;
      }

      liveMatch.minute += 1;
      simulateMinute(liveMatch);

      if (liveMatch.minute >= 45) {
        liveMatch.phase = "HALF_TIME";
        clearInterval(matchTimer);
        updateBallVisual(liveMatch, {
          tx: 0.5,
          ty: 0.5,
          arc: 6,
          showArrow: false,
          team: "NEUTRAL",
          caption: `Half Time (45') — Turun Minum`,
          flash: "⏸️ HALF TIME"
        });
        liveMatch.logs.unshift(
          `<span class="log-half">45' ⏸️ HALF TIME! Peluit turun minum berbunyi. Pemain melipir ke pinggir lapangan minum es teh plastik & makan pisang.</span>`
        );
      }

      renderLiveMatch();
    }, getTickMs());
  }

  function runSecondHalfLoop() {
    if (matchTimer) clearInterval(matchTimer);
    matchTimer = setInterval(() => {
      if (!liveMatch || liveMatch.phase !== "SECOND_HALF" || liveMatch.paused) {
        if (!liveMatch || liveMatch.phase !== "SECOND_HALF") clearInterval(matchTimer);
        return;
      }

      liveMatch.minute += 1;
      simulateMinute(liveMatch);

      if (liveMatch.minute >= 90) {
        liveMatch.phase = "FULL_TIME";
        clearInterval(matchTimer);
        finishMatch(liveMatch);
        updateBallVisual(liveMatch, {
          tx: 0.5,
          ty: 0.5,
          arc: 5,
          showArrow: false,
          team: "USER",
          caption: `Peluit Panjang (90') — Laga ${state.userShortRw} vs ${liveMatch.opp.shortName} Usai!`,
          flash: "🏁 FULL TIME"
        });
      }

      renderLiveMatch();
    }, getTickMs());
  }

  function startSecondHalf() {
    if (!liveMatch || liveMatch.phase !== "HALF_TIME") return;
    const oppStarter = liveMatch.opp.roster[0] || "Penyerang Lawan";
    liveMatch.half = 2;
    liveMatch.phase = "SECOND_HALF";
    liveMatch.paused = false;
    updateBallVisual(liveMatch, {
      tx: 0.42,
      ty: 0.48,
      arc: 10,
      showArrow: true,
      team: "OPP",
      arrowColor: "#f87171",
      caption: `Bola di kaki ${oppStarter} (${liveMatch.opp.shortName})`,
      flash: "▶️ BABAK 2"
    });
    liveMatch.logs.unshift(
      `<span class="log-half">46' ▶️ BABAK KEDUA DIMULAI! Habis nenggak es teh plastik, tenaga pemain langsung ngecas lagi!</span>`
    );
    renderLiveMatch();
    runSecondHalfLoop();
  }

  function simulateMinute(m) {
    if (m.minute % 10 === 0) {
      const drain = state.tactic === "HIGH_PRESS" ? 3 : state.tactic === "LOW_BLOCK" ? 1 : 2;
      getStartingEleven().forEach((p) => {
        p.stamina = Math.max(15, p.stamina - drain);
      });
    }

    const myRating = getTeamRating(m.opp.tactic);
    const oppRating = m.opp.rating;
    const cond = evaluateTacticCondition(state.tactic);
    const tempoMod =
      state.tactic === "HIGH_PRESS" ? 4 :
      state.tactic === "LOW_BLOCK" ? -6 :
      state.tactic === "COUNTER_ATTACK" ? 1 : 2;

    const atkChance = Math.max(0.012, 0.032 + (myRating + tempoMod - oppRating) * 0.0015);
    const defChance = Math.max(0.012, 0.029 + (oppRating - (myRating - (state.tactic === "LOW_BLOCK" ? 5 : 0))) * 0.0015);
    const roll = Math.random();

    const xi = getStartingEleven().filter((p) => !p.injured);
    const outfielders = xi.filter((p) => p.role !== "KIPER");
    const gk = xi.find((p) => p.role === "KIPER") || { name: "Kiper" };
    const p1 = outfielders.length ? outfielders[Math.floor(Math.random() * outfielders.length)].name : "Pemain Warga";
    const p2 = outfielders.length ? outfielders[Math.floor(Math.random() * outfielders.length)].name : "Rekan Setim";
    const oppPlayer = m.opp.roster[Math.floor(Math.random() * m.opp.roster.length)];

    if (roll < atkChance) {
      const krisnaPlayer = xi.find((p) => p.id === 101);
      const scorerName = krisnaPlayer && Math.random() < 0.30 ? krisnaPlayer.name : p1;
      m.userScore++;
      recordGoalStat(scorerName, state.userShortRw, 1, 0);
      if (p2 && p2 !== p1) recordGoalStat(p2, state.userShortRw, 0, 1);
      const assisterName = p2 && p2 !== scorerName ? p2 : (outfielders.find((p) => p.name !== scorerName)?.name || "Rekan Setim");
      updateBallVisual(m, {
        tx: 0.98,
        ty: 0.5,
        arc: 22,
        showArrow: true,
        team: "USER",
        arrowColor: "#fde047",
        caption: `Goal!! ${scorerName} (${state.userShortRw})`,
        flash: `⚽ Goal!! ${scorerName} (${state.userShortRw})`
      });
      const goalLines = [
        `${m.minute}' ⚽ GOALLL!! ${scorerName} nendang pake dengkul apa meriam tuh?! Jala ${m.opp.name} sampai mau copot!`,
        `${m.minute}' ⚽ GOL GOKIL! Umpan ${assisterName} disontek manja sama ${scorerName}, kiper ${m.opp.shortName} cuma melongo liatin es teh!`,
        `${m.minute}' ⚽ JLEB!! ${scorerName} ngolongin bek lawan lalu nyemes bola ke gawang ${m.opp.name}. Warga langsung joget di pinggir lapangan!`,
        `${m.minute}' ⚽ GOL BERKELAS! Tendangan pisang ${scorerName} melengkung kayak sendok bakso, masuk telak ke pojok gawang ${m.opp.shortName}!`
      ];
      m.logs.unshift(`<span class="log-goal">${goalLines[Math.floor(Math.random() * goalLines.length)]}</span>`);
    } else if (roll > 1 - defChance) {
      m.oppScore++;
      recordGoalStat(oppPlayer, m.opp.shortName, 1, 0);
      const oppAssister = m.opp.roster[Math.floor(Math.random() * m.opp.roster.length)];
      if (oppAssister && oppAssister !== oppPlayer) recordGoalStat(oppAssister, m.opp.shortName, 0, 1);
      updateBallVisual(m, {
        tx: 0.02,
        ty: 0.5,
        arc: 20,
        showArrow: true,
        team: "OPP",
        arrowColor: "#ef4444",
        caption: `Goal!! ${oppPlayer} (${m.opp.shortName})`,
        flash: `❌ Goal!! ${oppPlayer} (${m.opp.shortName})`
      });
      const reasonText = !cond.ok ? ` (${cond.warningText})` : "";
      const concedeLines = [
        `${m.minute}' ❌ WADUH KEBOBOLAN! Bek kita malah ngobrolin cicilan motor, ${oppPlayer} (${m.opp.name}) nyelonong bikin gol${reasonText}!`,
        `${m.minute}' ❌ ADUHH! ${oppPlayer} dari ${m.opp.name} nyolong bola pas lini belakang lagi lengah, gawang ${state.userShortRw} jebol!`,
        `${m.minute}' ❌ YAH MASUK! Bola mantul batu kerikil lapangan, ${gk.name} kalah langkah sama tembakan ${oppPlayer} (${m.opp.shortName}).`,
        `${m.minute}' ❌ KEBOBOLAN NIH! Serangan kilat ${m.opp.name} bikin pertahanan kita kelabakan kayak ketemu satpol PP!`
      ];
      m.logs.unshift(`<span class="log-danger">${concedeLines[Math.floor(Math.random() * concedeLines.length)]}</span>`);
    } else {
      const cardRoll = Math.random();
      if (cardRoll < 0.05) {
        const isRed = Math.random() < 0.22;
        const cardLabel = isRed ? "Kartu merah" : "Kartu kuning";
        const cardActor = Math.random() < 0.65 ? `${p1} (${state.userShortRw})` : `${oppPlayer} (${m.opp.shortName})`;
        const cardTeam = cardActor.includes(state.userShortRw) ? "USER" : "OPP";
        updateBallVisual(m, {
          tx: 0.45 + (Math.random() - 0.5) * 0.2,
          ty: 0.25 + Math.random() * 0.5,
          arc: 6,
          showArrow: false,
          team: cardTeam,
          caption: `${cardLabel} ${cardActor}`
        });
        const cardLine = isRed
          ? `${m.minute}' 🟥 KARTU MERAH WOY! ${cardActor} tekelnya udah kayak mau motong rumput liar! Wasit langsung ngeluarin kartu merah!`
          : `${m.minute}' 🟨 KARTU KUNING! ${cardActor} nyeruduk lawan tanpa permisi, wasit langsung nge-spuit kenceng banget!`;
        m.logs.unshift(`<span class="${isRed ? "log-danger" : "log-warn"}">${cardLine}</span>`);
        return;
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
        }
      ];

      const krisnaActive = xi.find((p) => p.id === 101);
      if (krisnaActive && Math.random() < 0.04) {
        if (Math.random() < 0.30) {
          m.userScore++;
          recordGoalStat(krisnaActive.name, state.userShortRw, 1, 0);
          if (p2 && p2 !== krisnaActive.name) recordGoalStat(p2, state.userShortRw, 0, 1);
          updateBallVisual(m, {
            tx: 0.98,
            ty: 0.5,
            arc: 22,
            showArrow: true,
            team: "USER",
            arrowColor: "#fde047",
            caption: `Goal!! ${krisnaActive.name} (${state.userShortRw})`,
            flash: `⚽ Goal!! ${krisnaActive.name} (${state.userShortRw})`
          });
          m.logs.unshift(`<span class="log-goal">${m.minute}' ⚽ GOALLL!! Tembakan terukur ${krisnaActive.name} merobek jala gawang ${m.opp.name}!</span>`);
          return;
        } else {
          updateBallVisual(m, {
            tx: 0.96,
            ty: 0.25,
            arc: 18,
            showArrow: true,
            team: "USER",
            caption: `Peluang ${krisnaActive.name} melenceng tipis!`
          });
          m.logs.unshift(`${m.minute}' 😱 NYARIS!! Tendangan ${krisnaActive.name} cuma nyerempet mistar gawang ${m.opp.shortName}!`);
          return;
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
    }
  }

  function finishMatch(m) {
    if (m.isFriendly) {
      let prize = 75000;
      if (m.userScore > m.oppScore) {
        prize = 135000;
        state.morale = Math.min(100, state.morale + 8);
        m.logs.unshift(`<span class="log-goal">90' 🤝 UJI COBA MENANG ${m.userScore}-${m.oppScore}! Penonton puas kasih saweran +${formatRp(prize)} & Moral +8%!</span>`);
      } else if (m.userScore === m.oppScore) {
        prize = 95000;
        state.morale = Math.min(100, state.morale + 4);
        m.logs.unshift(`<span class="log-half">90' 🤝 UJI COBA IMBANG ${m.userScore}-${m.oppScore}! Dapat saweran tiket +${formatRp(prize)} & Moral +4%.</span>`);
      } else {
        prize = 65000;
        state.morale = Math.max(20, state.morale - 3);
        m.logs.unshift(`<span class="log-warn">90' 🤝 UJI COBA KALAH ${m.userScore}-${m.oppScore}. Evaluasi taktik! Saweran hiburan +${formatRp(prize)}.</span>`);
      }
      state.cash += prize;

      // Latihan tanding meningkatkan skill pemain lokal secara bertahap (dibantu upgrade Lapangan Latihan)
      const trainChance = 0.25 + state.facilities.pitch * 0.12;
      const localXI = getStartingEleven().filter((p) => p.wage === 0);
      if (localXI.length && Math.random() < trainChance) {
        const lucky = localXI[Math.floor(Math.random() * localXI.length)];
        lucky.skill = Math.min(95, lucky.skill + 1);
        m.logs.unshift(`<span class="log-goal">📈 Jam terbang uji coba bikin skill ${lucky.name} naik jadi ${lucky.skill}!</span>`);
      }

      state.players.forEach((p) => {
        if (p.isStarter) {
          p.stamina = Math.max(20, p.stamina - (7 + Math.floor(Math.random() * 5)));
        }
      });

      advanceCalendarWeek();
      saveGame();
      return;
    }

    let userWon = false;
    let penNote = "";
    let prize = 0;

    if (m.userScore > m.oppScore) {
      userWon = true;
      prize = state.stage === "FINAL" ? 650000 : 180000;
      state.morale = Math.min(100, state.morale + 10);
      m.logs.unshift(`<span class="log-goal">90' 🏁 PELUIT PANJANG! Menang ${m.userScore}-${m.oppScore}! Lolos ke babak berikutnya & saweran +${formatRp(prize)}.</span>`);
    } else if (m.userScore === m.oppScore) {
      const penWin = Math.random() < 0.56;
      userWon = penWin;
      penNote = penWin ? "(P 4-3)" : "(P 3-4)";
      if (userWon) {
        prize = state.stage === "FINAL" ? 650000 : 150000;
        state.morale = Math.min(100, state.morale + 8);
        m.logs.unshift(`<span class="log-goal">90' 🥅 ADU PENALTI! Seri ${m.userScore}-${m.oppScore}, ${state.userShortRw} menang penalti 4-3! Saweran +${formatRp(prize)}.</span>`);
      } else {
        prize = 45000;
        state.morale = Math.max(15, state.morale - 12);
        m.logs.unshift(`<span class="log-danger">90' 🥅 ADU PENALTI! Seri ${m.userScore}-${m.oppScore}, kalah adu penalti 3-4. Langkah terhenti!</span>`);
      }
    } else {
      userWon = false;
      prize = 40000;
      state.morale = Math.max(15, state.morale - 12);
      m.logs.unshift(`<span class="log-danger">90' 🏁 Kalah ${m.userScore}-${m.oppScore}. ${state.userShortRw} gugur dari turnamen RW Cup!</span>`);
    }

    state.cash += prize;

    const injuryRisk = state.tactic === "HIGH_PRESS" ? 0.2 : 0.09;
    state.players.forEach((p) => {
      if (p.isStarter) {
        p.stamina = Math.max(15, p.stamina - (10 + Math.floor(Math.random() * 8)));
        if (!p.injured && Math.random() < injuryRisk) {
          p.injured = true;
          m.logs.unshift(`<span class="log-danger">🚑 ${p.name} keseleo engkel seusai laga! Butuh tukang urut.</span>`);
        }
      }
    });

    // Pemain bon selesai kontrak 1 laga turnamen
    state.players = state.players.filter((p) => p.wage === 0);
    Object.keys(state.bonBids || {}).forEach((k) => {
      if (state.bonBids[k]) state.bonBids[k].userHired = false;
    });
    while (state.players.filter((p) => p.isStarter).length < 11) {
      const nextSub = state.players.find((p) => !p.isStarter);
      if (!nextSub) break;
      nextSub.isStarter = true;
    }

    const otherLogs = advanceKnockoutBracketAfterUserMatch(m.bracketSlot, userWon, m.userScore, m.oppScore, penNote);
    otherLogs.forEach((txt) => {
      m.logs.unshift(`<span class="log-half">📢 ${txt}</span>`);
    });

    // Majukan pekan di bulan Agustus (1 babak = 1 minggu di bulan Agustus)
    if (state.weekInMonth < 4) state.weekInMonth += 1;

    if (userWon && state.stage === "DONE") {
      const gokilQuote = CHAMPION_GOKIL_QUOTES[Math.floor(Math.random() * CHAMPION_GOKIL_QUOTES.length)];
      state.trophies.push({ year: state.year, title: `Juara RW Cup ${state.year}` });
      state.showChampCelebration = true;
      state.lastChampQuote = gokilQuote;
      m.logs.unshift(`<span class="log-goal">🏆 SELAMAT!! ${state.userTeamName} RESMI JUARA PIALA RW CUP ${state.year}!</span>`);
    }

    saveGame();
  }

  function renderLiveMatch() {
    updateHeader();
    const main = document.getElementById("mainContent");
    const m = liveMatch;
    const curSpeed = getTickMs();

    let phaseBadge = `${m.stageLabel} • ${m.minute}'`;
    if (m.paused) phaseBadge = `⏸️ PAUSE • ${m.minute}'`;
    else if (m.phase === "HALF_TIME") phaseBadge = `HALF TIME (45')`;
    else if (m.phase === "SECOND_HALF") phaseBadge = `${m.stageLabel} • ${m.minute}'`;
    else if (m.phase === "FULL_TIME") phaseBadge = `FULL TIME (90')`;

    let actionArea = "";
    if (m.phase === "HALF_TIME") {
      actionArea = `
        <div class="ht-panel">
          <div style="font-size:11px;font-weight:700;color:var(--accent);margin-bottom:4px;">
            ⏸️ Turun Minum — Ubah Taktik Babak Kedua
          </div>
          <select id="selHtTactic" style="margin-bottom:6px;padding:6px 8px;font-size:11px;">
            ${Object.values(TACTICS).map((t) => `<option value="${t.id}" ${state.tactic === t.id ? "selected" : ""}>${t.label}</option>`).join("")}
          </select>
          <div class="live-controls">
            <button class="btn btn-sec" id="btnHtSub">🔄 Ganti Pemain (${m.subsUsed}/${m.maxSubs})</button>
            <button class="btn btn-amber" id="btnKickOff2">▶️ KICK-OFF BABAK 2</button>
          </div>
        </div>
      `;
    } else if (m.phase === "FULL_TIME") {
      actionArea = `<button class="btn" id="btnBackMarkas">Kembali ke Markas RW</button>`;
    } else {
      actionArea = `
        <div class="live-controls">
          <button class="btn btn-amber" id="btnPauseTactic">Pause</button>
          <button class="btn btn-sec" disabled>${m.paused ? "Laga Dijeda..." : `Berjalan (${m.minute}' / ${m.half === 1 ? "45'" : "90'"})`}</button>
        </div>
      `;
    }

    main.innerHTML = `
      <div class="card card-grow pc-live-split">
        <div class="pc-live-left">
          <div class="card-title">
            <span>🔴 LIVE RW CUP • ${TACTICS[state.tactic].short}</span>
            <span class="badge">${phaseBadge}</span>
          </div>
          <div class="scoreboard">
            <div style="width:38%;font-size:12px;font-weight:800;">${state.userShortRw}</div>
            <div class="score-num">${m.userScore} - ${m.oppScore}</div>
            <div style="width:38%;font-size:12px;font-weight:800;">${m.opp.shortName}</div>
          </div>
          <canvas id="pitchCanvas"></canvas>

          <div class="speed-bar" style="margin-bottom:0;">
            <span class="speed-label">⏱️ Tempo Teks:</span>
            <div class="speed-group">
              <button type="button" class="speed-btn ${curSpeed === 3000 ? "active" : ""}" data-speed="3000">3 detik</button>
              <button type="button" class="speed-btn ${curSpeed === 2000 ? "active" : ""}" data-speed="2000">2 detik</button>
              <button type="button" class="speed-btn ${curSpeed === 1000 ? "active" : ""}" data-speed="1000">1 detik</button>
            </div>
          </div>
        </div>

        <div class="pc-live-right">
          <div class="match-feed">
            ${m.logs.map((l) => `<div class="log-item">${l}</div>`).join("")}
          </div>
          ${actionArea}
        </div>
      </div>
    `;

    startPitchAnimation();

    document.querySelectorAll("[data-speed]").forEach((btn) => {
      btn.onclick = () => setMatchSpeed(Number(btn.getAttribute("data-speed")));
    });

    if (m.phase === "HALF_TIME") {
      document.getElementById("selHtTactic").onchange = (e) => {
        state.tactic = e.target.value;
        saveGame();
      };
      document.getElementById("btnHtSub").onclick = () => {
        selectedSubOutId = null;
        renderPauseModalContent();
      };
      document.getElementById("btnKickOff2").onclick = startSecondHalf;
    } else if (m.phase === "FULL_TIME") {
      document.getElementById("btnBackMarkas").onclick = () => {
        if (animFrameId) cancelAnimationFrame(animFrameId);
        liveMatch = null;
        render();
      };
    } else {
      document.getElementById("btnPauseTactic").onclick = openPauseModal;
    }
  }

  function openEditPlayerNameModal(playerId) {
    const player = state.players.find((p) => p.id === playerId);
    if (!player || player.wage > 0) return;

    const safeVal = player.name.replace(/"/g, "&quot;");
    showModal(`
      <h3 style="margin-bottom:6px;font-size:15px;">✏️ Edit Nama Pemain</h3>
      <p style="font-size:11.5px;color:var(--muted);margin-bottom:8px;">
        Ubah nama <strong>${player.role}</strong> (${player.tag}) sesuai warga atau julukan di kampungmu.
      </p>
      <input type="text" id="inpEditPlayerName" maxlength="26" value="${safeVal}" placeholder="Masukkan nama pemain..." />
      <div class="grid-2" style="margin-top:6px;">
        <button class="btn btn-sec" id="btnCancelEditName">Batal</button>
        <button class="btn" id="btnSaveEditName">Simpan Nama</button>
      </div>
    `);

    const inp = document.getElementById("inpEditPlayerName");
    if (inp) {
      inp.focus();
      inp.select();
    }

    document.getElementById("btnCancelEditName").onclick = closeModal;
    document.getElementById("btnSaveEditName").onclick = () => {
      const trimmed = (inp.value || "").trim();
      if (!trimmed) {
        showToast("⚠️ Nama pemain tidak boleh kosong!");
        return;
      }
      player.name = trimmed;
      saveGame();
      closeModal();
      renderSquad();
      showToast(`✅ Nama diubah menjadi ${trimmed}`);
    };
  }

  function renderSquad() {
    const main = document.getElementById("mainContent");
    const xiIds = new Set(getStartingEleven().map((p) => p.id));
    const listHtml = state.players
      .map(
        (p) => `
        <div class="player-row">
          <div class="player-info">
            <h4>
              ${p.name}
              ${p.wage === 0 ? `<button type="button" class="btn-edit-name" data-edit-player="${p.id}" title="Edit Nama Pemain">Edit</button>` : ""}
              <span class="badge">${p.role}</span>
              ${xiIds.has(p.id) ? '<span class="badge" style="color:#6ee7b7;">INTI</span>' : '<span class="badge" style="color:#94a3b8;">CAD</span>'}
              ${p.wage > 0 ? '<span class="badge" style="color:#f59e0b;">BON</span>' : ""}
            </h4>
            <p>${p.tag} • Skill: <strong>${p.skill}</strong> • Stamina: <strong style="color:${p.stamina < 45 ? "#ef4444" : "#10b981"}">${p.stamina}%</strong></p>
          </div>
          <div>
            ${
              p.injured
                ? `<span class="badge" style="background:#7f1d1d;color:#fca5a5;">KESELEO</span>`
                : `<span class="badge" style="background:#064e3b;color:#6ee7b7;">SIAP</span>`
            }
          </div>
        </div>
      `
      )
      .join("");

    main.innerHTML = `
      <div class="card card-grow">
        <div class="card-title">
          <span>👕 Daftar Pemain RW</span>
          <span class="badge">11 Inti / ${state.players.length} Total</span>
        </div>
        <div class="squad-list" style="overflow-y:auto;">
          ${listHtml}
        </div>
      </div>
    `;

    document.querySelectorAll("[data-edit-player]").forEach((btn) => {
      btn.onclick = () => {
        const id = Number(btn.getAttribute("data-edit-player"));
        openEditPlayerNameModal(id);
      };
    });
  }

  function openBonLobbyModal(bonId) {
    const target = BON_MARKET.find((b) => b.id === bonId);
    if (!target) return;
    if (!state.bonBids) state.bonBids = generateBonMarketBids(state.userShortRw);
    const bidInfo = state.bonBids[bonId] || { rivalName: "RW 01", rivalOffer: target.wage + 20000, lockedByRival: false, userHired: false };

    const outbidPrice = bidInfo.rivalOffer + 15000;
    const sweetTalkPrice = Math.max(target.wage, bidInfo.rivalOffer - 10000);

    showModal(`
      <h3 style="margin-bottom:4px;font-size:15px;">🤝 Lobi & Rebutan Pemain Bon</h3>
      <p style="font-size:11px;color:var(--muted);margin-bottom:6px;">
        <strong>${target.name}</strong> (${target.role} • Skill ${target.skill}) lagi diincar oleh <strong>${bidInfo.rivalName}</strong>!
      </p>

      <div class="lobby-bid-box">
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;">
          <span style="color:var(--muted);">Tarif Dasar:</span>
          <strong>${formatRp(target.wage)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;">
          <span style="color:#fca5a5;">Tawaran ${bidInfo.rivalName}:</span>
          <strong style="color:#f87171;">${formatRp(bidInfo.rivalOffer)} + Es Teh</strong>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;">
          <span style="color:#6ee7b7;">Kas RW Kita:</span>
          <strong style="color:#34d399;">${formatRp(state.cash)}</strong>
        </div>
      </div>

      <button class="btn" style="margin-bottom:6px;font-size:11px;" id="btnBidOutprice">
        💰 Salip Tawaran (${formatRp(outbidPrice)}) — Pasti Deal!
      </button>
      <button class="btn btn-amber" style="margin-bottom:6px;font-size:11px;" id="btnBidSweetTalk">
        🍛 Lobi Nasi Padang + ${formatRp(sweetTalkPrice)} (Peluang 65%)
      </button>
      <button class="btn btn-sec" style="font-size:11px;" id="btnCloseLobby">Batal Lobi</button>
    `);

    const completeBonSigning = (finalWage) => {
      const starters = getStartingEleven();
      const weakestStarter = [...starters].sort((a, b) => a.skill - b.skill)[0];
      if (weakestStarter) weakestStarter.isStarter = false;

      state.players.push({ ...target, wage: finalWage, age: 26, injured: false, isStarter: true });
      bidInfo.userHired = true;
      saveGame();
      closeModal();
      renderBonMarket();
      showToast(`🤝 Deal! ${target.name} sukses direbut dari ${bidInfo.rivalName} (${formatRp(finalWage)})!`);
    };

    document.getElementById("btnBidOutprice").onclick = () => {
      if (state.cash < outbidPrice) return alert("Kas RW nggak cukup buat nyalip tawaran RW sebelah!");
      completeBonSigning(outbidPrice);
    };

    document.getElementById("btnBidSweetTalk").onclick = () => {
      if (state.cash < sweetTalkPrice) return alert("Kas RW kurang buat bayar DP lobi ini!");
      if (Math.random() < 0.65) {
        completeBonSigning(sweetTalkPrice);
      } else {
        bidInfo.rivalOffer += 20000;
        saveGame();
        showToast(`😤 ${bidInfo.rivalName} langsung naikin tawaran jadi ${formatRp(bidInfo.rivalOffer)}!`);
        openBonLobbyModal(bonId);
      }
    };

    document.getElementById("btnCloseLobby").onclick = closeModal;
  }

  function renderBonMarket() {
    const main = document.getElementById("mainContent");
    if (!state.bonBids) state.bonBids = generateBonMarketBids(state.userShortRw);
    const hiredCount = state.players.filter((p) => p.wage > 0).length;

    const listHtml = BON_MARKET.map((b) => {
      const hiredPlayer = state.players.find((p) => p.id === b.id);
      const bidInfo = state.bonBids[b.id] || { rivalName: "RW 01", rivalOffer: b.wage + 15000, lockedByRival: false };
      const displayName = hiredPlayer ? hiredPlayer.name : b.name;

      let statusHtml = `<span class="bon-rival-alert">🔥 Diincar ${bidInfo.rivalName} (${formatRp(bidInfo.rivalOffer)})</span>`;
      let btnLabel = "Lobi & Rebut";
      let btnDisabled = false;
      let btnClass = "btn btn-sm";

      if (hiredPlayer) {
        statusHtml = `<span style="color:#34d399;font-size:9.5px;font-weight:700;">✅ Deal ${formatRp(hiredPlayer.wage)}</span>`;
        btnLabel = "Terkontrak";
        btnDisabled = true;
        btnClass = "btn btn-sm btn-sec";
      } else if (bidInfo.lockedByRival) {
        statusHtml = `<span style="color:#94a3b8;font-size:9.5px;font-weight:700;">🔒 Direbut ${bidInfo.rivalName} bulan ini</span>`;
        btnLabel = "Dibajak";
        btnDisabled = true;
        btnClass = "btn btn-sm btn-sec";
      }

      return `
        <div class="bon-card-item">
          <div class="player-info" style="min-width:0;flex:1;">
            <h4 style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${displayName} <span class="badge">${b.role}</span>
            </h4>
            <p style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${b.tag} • Skill <strong>${b.skill}</strong> • Stm <strong>${b.stamina}%</strong>
            </p>
            <div>${statusHtml}</div>
          </div>
          <div style="flex-shrink:0;">
            <button class="${btnClass}" data-hire="${b.id}" ${btnDisabled ? "disabled" : ""}>
              ${btnLabel}
            </button>
          </div>
        </div>
      `;
    }).join("");

    main.innerHTML = `
      <div class="card card-grow">
        <div class="card-title">
          <span>🤝 Bursa & Lobi Pemain Bon</span>
          <span class="badge">${hiredCount} Deal • Siap RW Cup</span>
        </div>
        <p style="font-size:10.5px;color:var(--muted);margin-bottom:6px;line-height:1.3;">
          Lobi dan rebutan pemain bintang tarkam sebelum dibajak RW lain! Kontrak aktif saat Turnamen RW Cup.
        </p>
        <div class="bon-list-compact">
          ${listHtml}
        </div>
      </div>
    `;

    document.querySelectorAll("[data-hire]").forEach((btn) => {
      btn.onclick = () => {
        const id = Number(btn.getAttribute("data-hire"));
        openBonLobbyModal(id);
      };
    });
  }

  function renderBracketMatchCard(slot, placeholderHome, placeholderAway, extraClass) {
    const hName = slot.home ? slot.home.shortName : placeholderHome;
    const aName = slot.away ? slot.away.shortName : placeholderAway;
    const hIsUser = slot.home && slot.home.isUser;
    const aIsUser = slot.away && slot.away.isUser;
    const hWon = slot.played && slot.winner && slot.winner.id === (slot.home && slot.home.id);
    const aWon = slot.played && slot.winner && slot.winner.id === (slot.away && slot.away.id);
    const hasUser = hIsUser || aIsUser;

    return `
      <div class="bracket-match-card ${hasUser ? "user-match" : ""} ${extraClass || ""}">
        <div class="b-tag">
          <span>${slot.label}</span>
          <span>${slot.played ? (slot.penNote || "FT") : "⏳"}</span>
        </div>
        <div class="b-team-row ${hWon ? "winner" : ""} ${hIsUser ? "is-user" : ""}">
          <span>${hName}</span>
          <span class="b-score">${slot.played ? slot.homeScore : "-"}</span>
        </div>
        <div class="b-team-row ${aWon ? "winner" : ""} ${aIsUser ? "is-user" : ""}">
          <span>${aName}</span>
          <span class="b-score">${slot.played ? slot.awayScore : "-"}</span>
        </div>
      </div>
    `;
  }

  function renderTable() {
    const main = document.getElementById("mainContent");
    const b = state.bracket;

    const topScorers = [...(state.topScorers || [])].sort((a, b) => b.count - a.count).slice(0, 3);
    const topAssists = [...(state.topAssists || [])].sort((a, b) => b.count - a.count).slice(0, 3);

    const scorerListHtml = topScorers.length
      ? topScorers
          .map(
            (s, idx) => `
          <div class="stat-leader-row">
            <span><strong>${idx + 1}.</strong> ${s.name} <span class="badge">${s.team}</span></span>
            <strong style="color:#34d399;">${s.count}</strong>
          </div>
        `
          )
          .join("")
      : `<div style="font-size:10px;color:var(--muted);padding:4px 0;">Belum ada gol tercipta.</div>`;

    const assistListHtml = topAssists.length
      ? topAssists
          .map(
            (a, idx) => `
          <div class="stat-leader-row">
            <span><strong>${idx + 1}.</strong> ${a.name} <span class="badge">${a.team}</span></span>
            <strong style="color:#38bdf8;">${a.count}</strong>
          </div>
        `
          )
          .join("")
      : `<div style="font-size:10px;color:var(--muted);padding:4px 0;">Belum ada assist tercatat.</div>`;

    const champText = b.champion ? `Juara: ${b.champion.shortName}` : "9 Tim Gugur";

    main.innerHTML = `
      <div class="card card-grow" style="overflow-y:auto;gap:8px;">
        <div>
          <div class="card-title">
            <span>🏆 Bagan Turnamen RW Cup</span>
            <span class="badge">${getStageShortLabel(state.stage)}</span>
          </div>

          <div class="bracket-wrap">
            <!-- Baris Atas: Babak Play-Off (2 Tim berebut tiket ke 1/4 Final) -->
            <div style="max-width:210px;width:100%;margin:0 auto;">
              ${renderBracketMatchCard(b.playoff, state.userShortRw, "RW 09", "playoff-card")}
            </div>

            <!-- Grid Utama 3 Kolom: Kiri (1/4 Final & Semi Final 1) - Tengah (Piala RW Cup & Final) - Kanan (1/4 Final & Semi Final 2) -->
            <div class="bracket-grid">
              <!-- Kolom Kiri -->
              <div class="bracket-col">
                ${renderBracketMatchCard(b.qf[0], "RW 01", "Pemenang PO", "")}
                ${renderBracketMatchCard(b.sf[0], "Pemenang QF1", "Pemenang QF2", "")}
                ${renderBracketMatchCard(b.qf[1], "RW 05", "RW 06", "")}
              </div>

              <!-- Kolom Tengah: Piala RW Cup + Final -->
              <div class="bracket-center-hub">
                <div class="trophy-showcase">
                  ${renderRwCupTrophySvg()}
                  <div class="trophy-title">PIALA RW CUP</div>
                  <div class="trophy-champ">${champText}</div>
                </div>
                <div style="width:100%;">
                  ${renderBracketMatchCard(b.final, "Finalis Kiri", "Finalis Kanan", "playoff-card")}
                </div>
              </div>

              <!-- Kolom Kanan -->
              <div class="bracket-col">
                ${renderBracketMatchCard(b.qf[2], "RW 07", "RW 08", "")}
                ${renderBracketMatchCard(b.sf[1], "Pemenang QF3", "Pemenang QF4", "")}
                ${renderBracketMatchCard(b.qf[3], "RW 02", "RW 03", "")}
              </div>
            </div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;">
          <div class="leader-box">
            <div class="leader-title">⚽ Top Skorer</div>
            ${scorerListHtml}
          </div>
          <div class="leader-box">
            <div class="leader-title">👟 Top Assist</div>
            ${assistListHtml}
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    updateHeader();
    if (currentScene === "TITLE") {
      renderTitleScreen();
      return;
    }
    if (currentScene === "SETUP" || !state) {
      renderSetup();
      return;
    }
    if (liveMatch) {
      renderLiveMatch();
      return;
    }

    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tab") === currentTab);
    });

    if (currentTab === "home") renderHome();
    else if (currentTab === "squad") renderSquad();
    else if (currentTab === "bon") renderBonMarket();
    else if (currentTab === "table") renderTable();
  }

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.onclick = () => {
      if (liveMatch) return;
      currentTab = btn.getAttribute("data-tab");
      render();
    };
  });

  document.getElementById("btnSave").onclick = manualSaveGame;
  document.getElementById("btnLoad").onclick = manualLoadGame;

  document.getElementById("btnReset").onclick = () => {
    if (confirm("Kembali ke Layar Utama dan reset progres aktif?")) {
      if (matchTimer) clearInterval(matchTimer);
      if (animFrameId) cancelAnimationFrame(animFrameId);
      closeModal();
      localStorage.removeItem(SAVE_KEY);
      state = null;
      liveMatch = null;
      currentTab = "home";
      currentScene = "TITLE";
      render();
    }
  };

  state = loadGame();
  currentScene = "TITLE";
  render();
})();
