import type { Fakta, Karir, RiasecCode, Rule } from "./forward-chain";

export const CATEGORY_META: Record<
  RiasecCode,
  { nama: string; kode: string; signal: string; warna: string }
> = {
  R: {
    nama: "Realistic",
    kode: "Maker",
    signal: "Suka praktik, alat, mesin, dan kerja nyata.",
    warna: "var(--electric-cyan)",
  },
  I: {
    nama: "Investigative",
    kode: "Analyzer",
    signal: "Suka riset, logika, data, dan problem solving.",
    warna: "var(--highlight)",
  },
  A: {
    nama: "Artistic",
    kode: "Creator",
    signal: "Suka ide visual, desain, ekspresi, dan kreativitas.",
    warna: "var(--hot-coral)",
  },
  S: {
    nama: "Social",
    kode: "Helper",
    signal: "Suka membantu, mengajar, mendengar, dan bekerja dengan orang.",
    warna: "var(--acid-green)",
  },
  E: {
    nama: "Enterprising",
    kode: "Leader",
    signal: "Suka memimpin, menjual ide, negosiasi, dan bisnis.",
    warna: "var(--orange-pop)",
  },
  C: {
    nama: "Conventional",
    kode: "Organizer",
    signal: "Suka data rapi, aturan jelas, administrasi, dan ketelitian.",
    warna: "var(--soft-lilac)",
  },
};

export const DAFTAR_FAKTA: Fakta[] = [
  {
    id: "F01",
    pertanyaan:
      "Kamu suka merakit, memperbaiki, atau mengotak-atik barang elektronik/mesin?",
    kategori: "R",
  },
  {
    id: "F02",
    pertanyaan:
      "Kamu lebih suka aktivitas luar ruangan yang melibatkan fisik dibanding duduk di meja?",
    kategori: "R",
  },
  {
    id: "F03",
    pertanyaan: "Kamu senang memecahkan teka-teki logika atau menganalisis data?",
    kategori: "I",
  },
  {
    id: "F04",
    pertanyaan:
      "Kamu selalu penasaran tentang bagaimana cara kerja alam semesta atau teknologi baru?",
    kategori: "I",
  },
  {
    id: "F05",
    pertanyaan:
      "Kamu suka mengekspresikan diri melalui seni, tulisan, desain, atau musik?",
    kategori: "A",
  },
  {
    id: "F06",
    pertanyaan:
      "Kamu merasa terkekang jika harus bekerja dengan aturan yang terlalu kaku dan monoton?",
    kategori: "A",
  },
  {
    id: "F07",
    pertanyaan:
      "Kamu merasa bahagia jika bisa membantu, mengajar, atau mendengarkan curhatan teman?",
    kategori: "S",
  },
  {
    id: "F08",
    pertanyaan: "Kamu senang berkolaborasi dalam tim dibanding bekerja sendirian?",
    kategori: "S",
  },
  {
    id: "F09",
    pertanyaan: "Kamu suka memimpin kelompok, bernegosiasi, atau meyakinkan orang lain?",
    kategori: "E",
  },
  {
    id: "F10",
    pertanyaan:
      "Kamu punya ketertarikan tinggi dalam dunia bisnis, jualan, atau dunia startup?",
    kategori: "E",
  },
  {
    id: "F11",
    pertanyaan:
      "Kamu suka menyusun jadwal, dokumen, atau keuangan secara rapi dan terstruktur?",
    kategori: "C",
  },
  {
    id: "F12",
    pertanyaan: "Kamu lebih nyaman bekerja dengan instruksi dan data yang jelas dan pasti?",
    kategori: "C",
  },
];

export const DAFTAR_KARIR: Record<string, Karir> = {
  K01: {
    id: "K01",
    nama: "Software Engineer & Tech Developer",
    deskripsi:
      "Profesi yang merancang, membangun, menguji, dan memelihara aplikasi, website, sistem internal, atau produk digital.",
    tugasUtama: [
      "Menulis dan memperbaiki kode program",
      "Membuat fitur aplikasi sesuai kebutuhan pengguna",
      "Menguji bug dan meningkatkan performa sistem",
    ],
    lingkunganKerja: [
      "Perusahaan teknologi",
      "Startup digital",
      "Tim IT perusahaan non-teknologi",
      "Freelance atau remote project",
    ],
    jalurMulaiKarir: [
      "Membuat portofolio aplikasi sederhana",
      "Belajar dasar pemrograman web atau mobile",
      "Mengikuti magang, lomba coding, atau proyek freelance kecil",
    ],
    skillsDibutuhkan: ["Coding", "Problem Solving", "Algoritma"],
  },
  K02: {
    id: "K02",
    nama: "UI/UX Designer & Creative Digital Specialist",
    deskripsi:
      "Profesi yang merancang tampilan, alur, dan pengalaman pengguna agar aplikasi digital mudah, nyaman, dan menarik digunakan.",
    tugasUtama: [
      "Membuat wireframe dan prototype aplikasi",
      "Meneliti kebutuhan dan kebiasaan pengguna",
      "Menyusun tampilan visual yang konsisten dan mudah dipakai",
    ],
    lingkunganKerja: [
      "Startup produk digital",
      "Agensi kreatif",
      "Perusahaan software",
      "Tim produk internal perusahaan",
    ],
    jalurMulaiKarir: [
      "Membuat studi kasus desain aplikasi",
      "Belajar Figma dan prinsip desain antarmuka",
      "Membangun portofolio redesign aplikasi populer",
    ],
    skillsDibutuhkan: ["Wireframing", "Slicing Design", "Empati Pengguna"],
  },
  K03: {
    id: "K03",
    nama: "Data Scientist & AI Researcher",
    deskripsi:
      "Profesi yang mengolah data, menemukan pola, membuat prediksi, dan membangun model kecerdasan buatan untuk membantu keputusan bisnis atau riset.",
    tugasUtama: [
      "Membersihkan dan menganalisis data",
      "Membuat dashboard, prediksi, atau model machine learning",
      "Menjelaskan insight data kepada tim bisnis atau produk",
    ],
    lingkunganKerja: [
      "Perusahaan teknologi",
      "Bank dan fintech",
      "E-commerce",
      "Lembaga riset atau tim AI",
    ],
    jalurMulaiKarir: [
      "Belajar Python dan spreadsheet",
      "Mengerjakan proyek analisis data sederhana",
      "Membuat portofolio dashboard atau model prediksi",
    ],
    skillsDibutuhkan: ["Analisis Statistik", "Python", "Machine Learning"],
  },
  K04: {
    id: "K04",
    nama: "Digital Entrepreneur & Product Manager",
    deskripsi:
      "Profesi yang memimpin arah produk digital, memahami kebutuhan pasar, menyusun strategi bisnis, dan menghubungkan tim teknis, desain, serta pemasaran.",
    tugasUtama: [
      "Menentukan prioritas fitur produk",
      "Menganalisis kebutuhan pelanggan dan peluang pasar",
      "Mengkoordinasikan tim desain, teknologi, dan bisnis",
    ],
    lingkunganKerja: [
      "Startup",
      "Perusahaan teknologi",
      "Bisnis digital mandiri",
      "Tim inovasi perusahaan",
    ],
    jalurMulaiKarir: [
      "Mencoba membuat produk atau bisnis kecil",
      "Belajar dasar riset pasar dan validasi ide",
      "Mengikuti organisasi, kompetisi bisnis, atau proyek produk digital",
    ],
    skillsDibutuhkan: ["Leadership", "Analisis Pasar", "Public Speaking"],
  },
  K05: {
    id: "K05",
    nama: "Financial Analyst & Accountant",
    deskripsi:
      "Profesi yang mengelola, membaca, dan mengevaluasi data keuangan agar perusahaan dapat mengambil keputusan finansial yang tepat.",
    tugasUtama: [
      "Menyusun dan memeriksa laporan keuangan",
      "Menganalisis arus kas, biaya, dan anggaran",
      "Membantu membuat rekomendasi keuangan berbasis data",
    ],
    lingkunganKerja: [
      "Kantor akuntan",
      "Bank dan lembaga keuangan",
      "Perusahaan swasta",
      "Divisi finance atau audit",
    ],
    jalurMulaiKarir: [
      "Belajar spreadsheet dan dasar laporan keuangan",
      "Melatih ketelitian lewat simulasi pencatatan transaksi",
      "Mengikuti magang administrasi, finance, atau koperasi sekolah",
    ],
    skillsDibutuhkan: ["Ketelitian Data", "Microsoft Excel", "Financial Auditing"],
  },
  K06: {
    id: "K06",
    nama: "Counselor, People Development & HR Specialist",
    deskripsi:
      "Profesi yang membantu orang memahami diri, mengembangkan potensi, menyelesaikan masalah interpersonal, dan membangun lingkungan kerja yang sehat.",
    tugasUtama: [
      "Mendengarkan dan membantu proses konseling dasar sesuai kewenangan",
      "Mendukung rekrutmen, pelatihan, dan pengembangan karyawan",
      "Menganalisis kebutuhan manusia di dalam organisasi",
    ],
    lingkunganKerja: [
      "Sekolah atau lembaga konseling",
      "Divisi Human Resources",
      "Perusahaan konsultan SDM",
      "Organisasi sosial atau komunitas",
    ],
    jalurMulaiKarir: [
      "Aktif dalam kegiatan mentoring, organisasi, atau peer counseling",
      "Belajar komunikasi empatik dan dasar observasi perilaku",
      "Membuat pengalaman relawan yang berhubungan dengan pengembangan manusia",
    ],
    skillsDibutuhkan: ["Konseling", "Empati", "Asesmen Karakter"],
  },
};

export const ATURAN_PAKAR: Rule[] = [
  {
    id: "R01",
    kondisi: ["R", "I"],
    kesimpulanKeselarasan: "Teknologi Praktis & Engineering",
    karirTerpilih: ["K01"],
  },
  {
    id: "R02",
    kondisi: ["I", "A"],
    kesimpulanKeselarasan: "Riset Kreatif & Desain UI/UX",
    karirTerpilih: ["K02"],
  },
  {
    id: "R03",
    kondisi: ["I", "C"],
    kesimpulanKeselarasan: "Analisis Data Eksak",
    karirTerpilih: ["K03"],
  },
  {
    id: "R04",
    kondisi: ["A", "E"],
    kesimpulanKeselarasan: "Industri Kreatif & Startup",
    karirTerpilih: ["K04"],
  },
  {
    id: "R05",
    kondisi: ["E", "C"],
    kesimpulanKeselarasan: "Bisnis, Finansial & Administrasi Terstruktur",
    karirTerpilih: ["K05"],
  },
  {
    id: "R06",
    kondisi: ["S", "A"],
    kesimpulanKeselarasan: "Sosial Humaniora & People Development",
    karirTerpilih: ["K06"],
  },
];
