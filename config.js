/*
 * ARUNIKA — Simulasi Menteri Keuangan
 * Konfigurasi awal dan data statis. Seluruh nilai ekonomi merupakan model
 * edukatif fiktif, bukan proyeksi/angka resmi Indonesia.
 */
(() => {
  'use strict';
  window.GAME_CONFIG = {
    title: 'ARUNIKA',
    subtitle: 'Simulasi Menteri Keuangan',
    startDate: '2026-01-01',
    dayDurationMs: 20_000, // 1 hari game = 20 detik nyata pada kecepatan 1x
    saveKey: 'arunika-minister-sim-v1',
    taxYieldPerCitizen: 10_000, // rupiah/orang/hari; parameter kalibrasi penerimaan efektif model
    referenceTaxRate: 12,
    minApproval: 20,
    sectors: [
      { id: 'administration', name: 'Administrasi negara', short: 'Administrasi', value: 19, min: 8, max: 45, unit: 'T/tahun', color: '#91a2b7', description: 'Operasional lembaga dan layanan administrasi.' },
      { id: 'civil', name: 'Gaji & aparatur', short: 'Aparatur', value: 25, min: 12, max: 55, unit: 'T/tahun', color: '#7d9fe5', description: 'Gaji, pelatihan, dan reformasi birokrasi.' },
      { id: 'education', name: 'Pendidikan', short: 'Pendidikan', value: 26, min: 8, max: 60, unit: 'T/tahun', color: '#69b6a0', description: 'Sekolah, beasiswa, guru, dan fasilitas belajar.' },
      { id: 'health', name: 'Kesehatan', short: 'Kesehatan', value: 23, min: 8, max: 55, unit: 'T/tahun', color: '#d38d94', description: 'Rumah sakit, puskesmas, obat, dan pencegahan penyakit.' },
      { id: 'infrastructure', name: 'Infrastruktur', short: 'Infrastruktur', value: 28, min: 8, max: 70, unit: 'T/tahun', color: '#d9a65d', description: 'Jalan, pelabuhan, air, listrik, dan konektivitas.' },
      { id: 'subsidies', name: 'Subsidi & bansos', short: 'Subsidi', value: 17, min: 4, max: 60, unit: 'T/tahun', color: '#b49bd9', description: 'Bantuan terarah, energi, pangan, dan perlindungan sosial.' },
      { id: 'defense', name: 'Pertahanan', short: 'Pertahanan', value: 11, min: 4, max: 45, unit: 'T/tahun', color: '#7eaaa9', description: 'Kesiapan pertahanan dan keamanan nasional.' },
      { id: 'research', name: 'Riset & teknologi', short: 'Riset', value: 9, min: 2, max: 35, unit: 'T/tahun', color: '#8e9ce1', description: 'Inovasi, produktivitas, dan transformasi digital.' },
      { id: 'environment', name: 'Lingkungan', short: 'Lingkungan', value: 7, min: 1, max: 25, unit: 'T/tahun', color: '#7dbb76', description: 'Konservasi, pengendalian polusi, dan mitigasi bencana.' },
      { id: 'culture', name: 'Kebudayaan', short: 'Budaya', value: 4, min: 1, max: 20, unit: 'T/tahun', color: '#c78cae', description: 'Warisan budaya, ekonomi kreatif, dan pariwisata.' },
      { id: 'energy', name: 'Energi & transisi', short: 'Energi', value: 6, min: 1, max: 30, unit: 'T/tahun', color: '#e1ba65', description: 'Keandalan listrik, energi terbarukan, dan ketahanan pasokan.' },
      { id: 'agriculture', name: 'Pertanian & pangan', short: 'Pertanian', value: 5, min: 1, max: 30, unit: 'T/tahun', color: '#82b879', description: 'Produktivitas petani, irigasi, stok pangan, dan distribusi.' }
    ],
    countries: [
      { id: 'arunika', name: 'Arunika', flag: 'arunika', gdp: 1850, growth: 4.1, population: 36.0, education: 56, health: 62, environment: 49, defense: 53, culture: 54, infrastructure: 57, energy: 51, agriculture: 55, research: 43, player: true },
      { id: 'veloria', name: 'Veloria', flag: 'veloria', gdp: 8900, growth: 3.2, baseGrowth: 3.2, population: 82.0, education: 84, health: 81, environment: 72, defense: 77, culture: 74, infrastructure: 86, energy: 80, agriculture: 64, research: 86 },
      { id: 'darsana', name: 'Darsana', flag: 'darsana', gdp: 4250, growth: 5.1, baseGrowth: 5.1, population: 61.0, education: 68, health: 66, environment: 58, defense: 69, culture: 71, infrastructure: 70, energy: 70, agriculture: 56, research: 65 },
      { id: 'meridia', name: 'Meridia', flag: 'meridia', gdp: 3180, growth: 2.5, baseGrowth: 2.5, population: 43.0, education: 79, health: 83, environment: 86, defense: 58, culture: 82, infrastructure: 74, energy: 78, agriculture: 61, research: 82 },
      { id: 'karsia', name: 'Karsia', flag: 'karsia', gdp: 2440, growth: 4.4, baseGrowth: 4.4, population: 29.0, education: 62, health: 67, environment: 61, defense: 84, culture: 57, infrastructure: 63, energy: 63, agriculture: 67, research: 57 },
      { id: 'norvane', name: 'Norvane', flag: 'norvane', gdp: 2110, growth: 3.7, baseGrowth: 3.7, population: 25.0, education: 73, health: 76, environment: 78, defense: 64, culture: 69, infrastructure: 79, energy: 80, agriculture: 71, research: 75 },
      { id: 'lydora', name: 'Lydora', flag: 'lydora', gdp: 1460, growth: 5.7, baseGrowth: 5.7, population: 31.0, education: 59, health: 61, environment: 67, defense: 49, culture: 76, infrastructure: 58, energy: 63, agriculture: 72, research: 55 }
    ],
    events: [
      {
        id: 'flood', category: 'BENCANA', title: 'Banjir besar melanda koridor industri', severity: 'critical',
        description: 'Hujan ekstrem merendam kawasan industri dan permukiman. Distribusi barang terganggu, ribuan keluarga membutuhkan bantuan, dan pemulihan infrastruktur tidak bisa ditunda.',
        deadline: 5,
        choices: [
          { label: 'Paket tanggap darurat + rekonstruksi', note: 'Anggaran besar, pemulihan lebih cepat.', effects: { cash: -8, approval: 7, inflation: 0.15, gdp: 0.10, unemployment: -0.12, environment: 0.5 } },
          { label: 'Bantuan minimum, fokus relokasi', note: 'Lebih hemat hari ini, pemulihan ekonomi melambat.', effects: { cash: -3, approval: -5, inflation: 0.35, gdp: -0.35, unemployment: 0.45, environment: 0.2 } }
        ],
        expiry: { cash: -4, approval: -9, gdp: -0.45, unemployment: 0.55, inflation: 0.25 }
      },
      {
        id: 'energy', category: 'KRISIS ENERGI', title: 'Harga energi global melonjak', severity: 'critical',
        description: 'Gangguan pasokan internasional mendorong harga energi naik. Biaya logistik dan produksi meningkat; rumah tangga berpendapatan rendah paling rentan.',
        deadline: 5,
        choices: [
          { label: 'Subsidi energi sementara dan terarah', note: 'Menahan tekanan harga, menambah beban APBN.', effects: { cash: -6, approval: 6, inflation: -0.35, gdp: 0.05, investment: -0.2 } },
          { label: 'Bantuan tunai + percepat energi alternatif', note: 'Lebih terarah, efek inflasi jangka pendek tetap terasa.', effects: { cash: -4, approval: 2, inflation: 0.25, gdp: 0.12, environment: 0.8, investment: 0.45 } }
        ],
        expiry: { cash: -2, approval: -7, inflation: 0.9, gdp: -0.25 }
      },
      {
        id: 'market', category: 'PASAR MODAL', title: 'Arus modal asing keluar mendadak', severity: 'high',
        description: 'Sentimen global memburuk. Investor menjual aset berisiko dan nilai tukar tertekan. Kebijakan fiskal perlu diselaraskan dengan bank sentral.',
        deadline: 4,
        choices: [
          { label: 'Koordinasi stabilisasi dan jaminan likuiditas', note: 'Biaya fiskal terbatas, kepercayaan berpotensi pulih.', effects: { cash: -3, approval: 2, market: 3.5, investment: 0.6, inflation: 0.1 } },
          { label: 'Biarkan pasar menyesuaikan', note: 'Menjaga ruang fiskal, tetapi volatilitas meningkat.', effects: { cash: 0, approval: -3, market: -6.5, investment: -1.2, inflation: 0.2 } }
        ],
        expiry: { approval: -6, market: -8, investment: -1.1, inflation: 0.35 }
      },
      {
        id: 'food', category: 'BIAYA HIDUP', title: 'Harga pangan naik menjelang musim paceklik', severity: 'high',
        description: 'Produksi pangan turun di beberapa wilayah. Harga beras dan bahan pokok naik, sementara daya beli kelompok rentan melemah.',
        deadline: 5,
        choices: [
          { label: 'Operasi logistik dan bantuan pangan', note: 'Menekan harga, butuh koordinasi lintas daerah.', effects: { cash: -4, approval: 5, inflation: -0.45, gdp: 0.05 } },
          { label: 'Impor darurat terbatas', note: 'Pasokan cepat, ada tekanan pada produsen lokal.', effects: { cash: -2, approval: 1, inflation: -0.2, gdp: 0.08, investment: -0.25 } }
        ],
        expiry: { approval: -7, inflation: 0.8, gdp: -0.18 }
      },
      {
        id: 'scandal', category: 'TATA KELOLA', title: 'Dugaan korupsi proyek strategis mencuat', severity: 'high',
        description: 'Audit awal menemukan indikasi penyimpangan pengadaan. Publik menuntut transparansi, tetapi penghentian proyek dapat mengganggu layanan.',
        deadline: 6,
        choices: [
          { label: 'Audit independen dan buka data kontrak', note: 'Memulihkan kepercayaan, proyek melambat sementara.', effects: { cash: -1.5, approval: 7, investment: 0.4, gdp: -0.08 } },
          { label: 'Pertahankan proyek sambil evaluasi internal', note: 'Eksekusi lebih cepat, risiko kepercayaan publik.', effects: { approval: -6, investment: -0.7, market: -1.5 } }
        ],
        expiry: { approval: -10, investment: -1.2, market: -2.5 }
      },
      {
        id: 'strike', category: 'KETENAGAKERJAAN', title: 'Gelombang protes pekerja meluas', severity: 'high',
        description: 'Pekerja menuntut upah yang lebih layak di tengah kenaikan biaya hidup. Dunia usaha memperingatkan risiko kenaikan biaya produksi.',
        deadline: 5,
        choices: [
          { label: 'Dialog tripartit dan insentif produktivitas', note: 'Biaya moderat, kompromi perlu waktu.', effects: { cash: -2, approval: 4, unemployment: -0.25, gdp: 0.1 } },
          { label: 'Tunda kebijakan upah, bantu pelaku usaha', note: 'Menjaga biaya usaha, kepuasan pekerja turun.', effects: { cash: -1, approval: -5, unemployment: 0.1, investment: 0.25 } }
        ],
        expiry: { approval: -8, unemployment: 0.5, gdp: -0.25 }
      },
      {
        id: 'outbreak', category: 'KESEHATAN', title: 'Wabah penyakit muncul di beberapa provinsi', severity: 'critical',
        description: 'Fasilitas kesehatan mulai kewalahan. Pemerintah perlu memilih kecepatan respons, perlindungan tenaga medis, dan kesinambungan kegiatan ekonomi.',
        deadline: 5,
        choices: [
          { label: 'Perkuat layanan kesehatan dan surveilans', note: 'Belanja naik, risiko penyebaran turun.', effects: { cash: -5, approval: 6, health: 1.6, gdp: 0.05, unemployment: -0.08 } },
          { label: 'Pembatasan terbatas pada wilayah terdampak', note: 'Tekan penyebaran, aktivitas ekonomi lokal melambat.', effects: { cash: -2.5, approval: -1, health: 0.8, gdp: -0.35, unemployment: 0.25 } }
        ],
        expiry: { approval: -9, health: -1.5, gdp: -0.55, unemployment: 0.65 }
      },
      {
        id: 'drought', category: 'IKLIM', title: 'Kekeringan mengancam produksi pangan', severity: 'high',
        description: 'Curah hujan jauh di bawah normal. Petani membutuhkan irigasi dan dukungan benih; risiko kenaikan harga pangan meningkat.',
        deadline: 6,
        choices: [
          { label: 'Dana irigasi darurat dan benih', note: 'Investasi jangka panjang dengan biaya awal.', effects: { cash: -4, approval: 4, environment: 0.5, inflation: -0.2, gdp: 0.12 } },
          { label: 'Bantuan tunai untuk petani', note: 'Cepat disalurkan, dampak produksi lebih terbatas.', effects: { cash: -2.5, approval: 3, inflation: 0.15, gdp: 0.02 } }
        ],
        expiry: { approval: -6, inflation: 0.65, gdp: -0.28, environment: -0.6 }
      },
      {
        id: 'tradeboom', category: 'PELUANG', title: 'Permintaan ekspor komoditas meningkat', severity: 'opportunity',
        description: 'Mitra dagang menawarkan kontrak jangka panjang. Namun, ketergantungan pada komoditas berisiko jika harga dunia berbalik.',
        deadline: 7,
        choices: [
          { label: 'Gunakan windfall untuk diversifikasi industri', note: 'Manfaat jangka panjang, hasil tidak instan.', effects: { cash: 3.5, approval: 3, investment: 1.2, gdp: 0.3, environment: -0.1 } },
          { label: 'Tambahkan ke cadangan fiskal', note: 'Memperkuat bantalan krisis.', effects: { cash: 6, approval: 1, market: 1.2, investment: 0.35 } }
        ],
        expiry: { cash: 1.5, investment: 0.2 }
      },
      {
        id: 'global', category: 'EKONOMI GLOBAL', title: 'Ekonomi dunia melambat', severity: 'critical',
        description: 'Permintaan ekspor melemah dan pembiayaan global mengetat. Negara berkembang menghadapi risiko perlambatan investasi dan tekanan mata uang.',
        deadline: 5,
        choices: [
          { label: 'Stimulus terukur pada proyek siap jalan', note: 'Menahan perlambatan, defisit bertambah.', effects: { cash: -7, approval: 4, gdp: 0.45, unemployment: -0.35, investment: 0.2 } },
          { label: 'Konsolidasi APBN dan lindungi kelompok rentan', note: 'Menjaga fiskal, pertumbuhan lebih rendah.', effects: { cash: -2, approval: 2, gdp: -0.08, unemployment: 0.18, inflation: -0.12 } }
        ],
        expiry: { approval: -7, gdp: -0.6, unemployment: 0.55, market: -3 }
      },
      {
        id: 'tech', category: 'INOVASI', title: 'Pusat teknologi regional menawarkan kerja sama', severity: 'opportunity',
        description: 'Konsorsium internasional siap membangun pusat riset dan manufaktur teknologi. Pemerintah diminta menyiapkan pendidikan vokasi dan kepastian regulasi.',
        deadline: 7,
        choices: [
          { label: 'Co-investment riset dan pendidikan vokasi', note: 'Belanja awal, potensi produktivitas tinggi.', effects: { cash: -4, investment: 1.7, gdp: 0.25, approval: 3, education: 0.8 } },
          { label: 'Berikan insentif pajak terbatas', note: 'Menarik modal, penerimaan pajak jangka pendek turun.', effects: { cash: -1, investment: 1.1, gdp: 0.22, approval: 1 } }
        ],
        expiry: { investment: -0.2 }
      },
      {
        id: 'cyber', category: 'KEAMANAN DIGITAL', title: 'Gangguan siber melumpuhkan layanan pembayaran', severity: 'high',
        description: 'Sistem pembayaran beberapa layanan publik terganggu. Masyarakat kesulitan mengakses transaksi dan kepercayaan terhadap layanan digital terancam.',
        deadline: 4,
        choices: [
          { label: 'Pulihkan sistem dan audit keamanan', note: 'Biaya pemulihan, ketahanan digital meningkat.', effects: { cash: -3, approval: 3, investment: 0.55, gdp: 0.1, administration: 0.5 } },
          { label: 'Alihkan ke sistem manual sementara', note: 'Lebih murah, efisiensi dan kepercayaan turun.', effects: { cash: -0.8, approval: -3, gdp: -0.18, investment: -0.4, socialTension: 3 } }
        ],
        expiry: { approval: -8, gdp: -0.35, investment: -0.8 }
      },
      {
        id: 'housing', category: 'KRISIS PERKOTAAN', title: 'Hunian terjangkau makin sulit diakses', severity: 'high',
        description: 'Harga sewa tumbuh lebih cepat daripada pendapatan pekerja. Waktu perjalanan meningkat dan perusahaan mulai kesulitan mempertahankan tenaga kerja di pusat produktif.',
        deadline: 5,
        choices: [
          { label: 'Bangun hunian terjangkau berbasis transportasi', note: 'Belanja modal besar, dampak produktivitas bertahap.', effects: { cash: -5, approval: 3.5, housingPressure: -9, infrastructure: 0.7, investment: 0.4 } },
          { label: 'Bantuan sewa terarah untuk keluarga rentan', note: 'Lebih cepat, tetapi tidak menambah pasokan hunian.', effects: { cash: -3, approval: 3, purchasingPower: 0.8, housingPressure: -4, inequality: -1 } },
          { label: 'Reformasi tata ruang dan percepat perizinan', note: 'Biaya fiskal rendah, hasil bergantung pada pelaksanaan daerah.', effects: { cash: -1, approval: 0.5, housingPressure: -2, investment: 0.5, administration: 0.4 } }
        ],
        expiry: { approval: -7, housingPressure: 8, socialTension: 5 }
      },
      {
        id: 'water', category: 'LAYANAN DASAR', title: 'Krisis air bersih menekan sejumlah kota', severity: 'critical',
        description: 'Kekeringan dan jaringan distribusi yang menua mengganggu pasokan air. Klinik, sekolah, rumah tangga, dan industri kecil membutuhkan respons yang terkoordinasi.',
        deadline: 4,
        choices: [
          { label: 'Distribusi darurat dan perbaikan jaringan', note: 'Pulihkan layanan prioritas sembari memperbaiki jaringan.', effects: { cash: -3.5, approval: 4, health: 0.5, infrastructure: 0.6, socialTension: -3 } },
          { label: 'Bangun kapasitas pengolahan air jangka menengah', note: 'Lebih lambat, tetapi meningkatkan ketahanan struktural.', effects: { cash: -4.5, environment: 1.0, infrastructure: 0.8, investment: 0.35, approval: 1.5 } },
          { label: 'Pembatasan layanan dengan tarif darurat', note: 'Menghemat kas, namun rumah tangga miskin menanggung beban lebih besar.', effects: { cash: -0.5, approval: -4, purchasingPower: -1.0, inequality: 1.5, socialTension: 5 } }
        ],
        expiry: { approval: -8, health: -0.8, socialTension: 7 }
      },
      {
        id: 'youthjobs', category: 'PASAR TENAGA KERJA', title: 'Pengangguran lulusan muda meningkat', severity: 'high',
        description: 'Banyak lulusan belum memiliki keterampilan yang dibutuhkan industri. Dunia usaha mengeluhkan ketidakcocokan kompetensi, sementara tekanan sosial di kota pendidikan meningkat.',
        deadline: 6,
        choices: [
          { label: 'Pelatihan vokasi dengan target penempatan kerja', note: 'Belanja pendidikan harus diikat dengan kebutuhan industri.', effects: { cash: -2.8, education: 0.8, research: 0.4, unemployment: -0.25, approval: 2.4, socialTension: -3 } },
          { label: 'Program padat karya untuk proyek publik', note: 'Menciptakan pekerjaan lebih cepat, tetapi sementara.', effects: { cash: -3.2, unemployment: -0.3, infrastructure: 0.4, approval: 2.3 } },
          { label: 'Tunda program dan jaga kas', note: 'Belanja terkendali, namun masalah keterampilan terus menumpuk.', effects: { approval: -3, unemployment: 0.3, socialTension: 5 } }
        ],
        expiry: { approval: -7, unemployment: 0.65, socialTension: 5 }
      },
      {
        id: 'transport', category: 'GANGGUAN MOBILITAS', title: 'Pemogokan transportasi menghambat distribusi', severity: 'high',
        description: 'Sengketa kontrak dan biaya operasi memicu penghentian layanan. Logistik melambat, pekerja terlambat, dan harga barang mulai tertekan.',
        deadline: 4,
        choices: [
          { label: 'Mediasi tripartit dan layanan minimum', note: 'Mencari kompromi tanpa subsidi permanen.', effects: { cash: -1.8, approval: 2.5, inflation: -0.08, infrastructure: 0.25, socialTension: -3 } },
          { label: 'Subsidi transportasi publik sementara', note: 'Menahan tarif penumpang, tetapi meningkatkan belanja.', effects: { cash: -2.6, approval: 3, purchasingPower: 0.7, socialTension: -2 } },
          { label: 'Tidak melakukan intervensi', note: 'Hindari biaya langsung, dengan risiko gangguan ekonomi meluas.', effects: { approval: -4, inflation: 0.2, growth: -0.2, socialTension: 6 } }
        ],
        expiry: { approval: -6, inflation: 0.35, growth: -0.3, socialTension: 7 }
      },
      {
        id: 'bankstress', category: 'STABILITAS KEUANGAN', title: 'Bank menengah menghadapi tekanan likuiditas', severity: 'critical',
        description: 'Penarikan simpanan meningkat dan kredit bermasalah mulai naik. Kementerian Keuangan harus berkoordinasi dengan bank sentral dan otoritas pengawas tanpa menjanjikan penyelamatan tanpa syarat.',
        deadline: 3,
        choices: [
          { label: 'Dukungan likuiditas bersyarat dan audit independen', note: 'Bantuan sementara dengan kewajiban rencana pemulihan.', effects: { cash: -3, approval: 2, market: 5, nplRate: -0.2, bondYield: -0.1 } },
          { label: 'Resolusi bank dan lindungi deposan sesuai aturan', note: 'Biaya awal terkendali, risiko volatilitas jangka pendek.', effects: { cash: -1.5, market: -2, approval: 0.5, nplRate: -0.35, socialTension: 1 } },
          { label: 'Tunda respons dan tunggu pasar', note: 'Menghindari komitmen langsung, tetapi kepanikan dapat menyebar.', effects: { approval: -5, market: -8, nplRate: 0.8, bondYield: 0.4, socialTension: 4 } }
        ],
        expiry: { approval: -8, market: -10, nplRate: 1.2, bondYield: 0.7 }
      },
      {
        id: 'sovereign', category: 'RISIKO UTANG', title: 'Lelang obligasi pemerintah kurang diminati', severity: 'critical',
        description: 'Investor meminta imbal hasil lebih tinggi akibat defisit dan ketidakpastian kebijakan. Kebutuhan pembiayaan tetap berjalan, tetapi biaya utang baru meningkat.',
        deadline: 4,
        choices: [
          { label: 'Kredibilitas fiskal dan rencana pembiayaan menengah', note: 'Konsolidasi bertahap dan transparansi jadwal utang.', effects: { approval: 1, bondYield: -0.35, market: 2, investment: 0.25 } },
          { label: 'Penerbitan lebih pendek dan diversifikasi investor', note: 'Kurangi konsentrasi pembeli, namun risiko refinancing naik.', effects: { bondYield: 0.15, market: 0.5, foreignReserves: 0.2 } },
          { label: 'Tunda sebagian belanja modal', note: 'Turunkan kebutuhan pembiayaan sekarang, tetapi proyek produktif tertunda.', effects: { cash: 1.5, growth: -0.25, approval: -1.5, bondYield: -0.2 } }
        ],
        expiry: { bondYield: 0.8, market: -6, investment: -0.8, approval: -5 }
      }
    ]
  };
})();
