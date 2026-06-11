```markdown
markdown_content = """# Spesifikasi Projek: Sistem Pakar Pemilihan Karir Berdasarkan Kepribadian Siswa SMA

Dokumen ini ditujukan untuk **AI Agent** sebagai panduan lengkap, terstruktur, dan siap eksekusi untuk membangun aplikasi **Sistem Pakar Pemilihan Karir**. Sistem ini menggunakan metode **Forward Chaining** (pelacakan ke depan) untuk mencocokkan fakta-fakta kepribadian siswa dengan rekomendasi karir yang paling relevan.

---

## 1. Ringkasan Projek & Target Pengguna

- **Nama Sistem:** Sistem Pakar Rekomendasi Karir Kerja Berdasarkan Kepribadian Siswa SMA (RIASEC Framework).
- **Target Pengguna:** Siswa SMA/SMK kelas 10-12 yang sedang bingung memilih arah pekerjaan, profesi, atau dunia kerja yang cocok.
- **Fokus Output:** Rekomendasi utama harus berupa **karir kerja/profesi**. Halaman hasil tidak perlu memuat daftar program studi; arahkan siswa ke pekerjaan nyata, aktivitas kerja, lingkungan kerja, dan langkah awal membangun portofolio.
- **Pendekatan UX:** _Gamified_, interaktif, santai, tidak kaku, _mobile-first responsiveness_, dan fokus pada kemudahan pengisian (kemiskinan interaksi teks, kekayaan interaksi klik/pilihan).

---

## 2. Tech Stack & Konfigurasi Arsitektur

- **Framework:** Next.js 15.4.8 (App Router).
- **Bahasa:** TypeScript (.ts / .tsx).
- **Gaya & Desain:** Memanfaatkan `global.css` yang sudah ada. AI Agent wajib menggunakan class utilities (misalnya Tailwind CSS jika dikonfigurasi di sana, atau class semantik) tanpa merusak atau menimpa variabel inti dari `global.css`.
- **Manajemen State:** React Context atau State lokal (`useState`) karena proses inferensi Forward Chaining dilakukan secara _client-side_ demi kecepatan respons tanpa _loading_ server.

---

## 3. Struktur File Projek

AI Agent harus membuat struktur folder seperti berikut:
```

````text
File sistem-pakar-karir-forward-chaining.md sukses dibuat.

```text
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout dengan global.css
│   │   ├── page.tsx           # Landing Page (Interaktif & Eye-catching)
│   │   ├── konsultasi/
│   │   │   └── page.tsx       # Halaman Kuesioner/Wizard (Step-by-step)
│   │   └── hasil/
│   │       └── page.tsx       # Halaman Output Rekomendasi Karir
│   ├── components/
│   │   ├── ProgressBar.tsx    # Indikator progres kuesioner
│   │   ├── QuestionCard.tsx   # Kartu pertanyaan yang interaktif
│   │   └── CareerCard.tsx     # Kartu detail karir dengan visual menarik
│   └── data/
│       └── knowledgeBase.ts   # Fakta, Aturan (Rules), dan Definisi Karir
├── public/                    # Aset gambar/vektor pendukung
└── global.css                 # Sudah disediakan (jangan di-overwrite variabel intinya)

````

---

## 4. Struktur Data & Mesin Inferensi Forward Chaining (`knowledgeBase.ts`)

Fakta dan aturan inferensi wajib disimpan dalam format array/map TypeScript. Sistem pakar ini menggunakan basis kepribadian **RIASEC** (Realistic, Investigative, Artistic, Social, Enterprising, Conventional).

AI Agent silakan buat file `src/data/knowledgeBase.ts` dengan kode berikut:

```typescript
// 1. Definisi Tipe Data Fakta (Gejala/Karakteristik Kepribadian)
export interface Fakta {
  id: string; // Contoh: 'F01', 'F02'
  pertanyaan: string; // Pertanyaan ramah remaja SMA
  kategori: string; // R / I / A / S / E / C
}

// 2. Definisi Hasil Karir
export interface Karir {
  id: string; // Contoh: 'K01'
  nama: string; // Nama profesi/pekerjaan
  deskripsi: string;
  tugasUtama: string[];
  lingkunganKerja: string[];
  jalurMulaiKarir: string[];
  skillsDibutuhkan: string[];
}

// 3. Definisi Aturan (Rule) Forward Chaining
export interface Rule {
  id: string; // Contoh: 'R01'
  kondisi: string[]; // Kumpulan ID Kategori Kepribadian dominan (misal: ['A', 'I'])
  kesimpulanKeselarasan: string; // Nama Kluster Karir
  karirTerpilih: string[]; // Kumpulan ID Karir yang cocok
}

// ==========================================
// DATASET UTAMA (KNOWLEDGE BASE)
// ==========================================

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
    pertanyaan:
      "Kamu senang memecahkan teka-teki logika atau menganalisis data?",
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
    pertanyaan:
      "Kamu senang berkolaborasi dalam tim dibanding bekerja sendirian?",
    kategori: "S",
  },
  {
    id: "F09",
    pertanyaan:
      "Kamu suka memimpin kelompok, bernegosiasi, atau meyakinkan orang lain?",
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
    pertanyaan:
      "Kamu lebih nyaman bekerja dengan instruksi dan data yang jelas dan pasti?",
    kategori: "C",
  },
];

export const DAFTAR_KARIR: Record<string, Karir> = {
  K01: {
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
    skillsDibutuhkan: [
      "Ketelitian Data",
      "Microsoft Excel",
      "Financial Auditing",
    ],
  },
  K06: {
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
    kesimpulanKeselarasan: "Sosial Humaniora & Konseling",
    karirTerpilih: ["K06"],
  },
];
```

### Logika Algoritma Forward Chaining (Untuk Diimplementasikan AI Agent):

1. Siswa menjawab `Ya` atau `Tidak` pada setiap fakta pertanyaan.
2. Hitung total skor jawaban `Ya` untuk masing-masing kategori kepribadian (`R, I, A, S, E, C`).
3. Ambil **2 Kategori Tertinggi** sebagai representasi tipe kepribadian siswa (Fakta Baru).
4. Lakukan pencocokan (_matching loop_) dengan `ATURAN_PAKAR`. Jika kombinasi 2 kategori tersebut ada di dalam `kondisi` sebuah aturan (urutan tidak mempermasalahkan, bisa dicek menggunakan `.every` atau `.includes`), maka aturan tersebut **FIRE** (Aktif).
5. Keluarkan `kesimpulanKeselarasan` dan ambil detail objek karir dari `DAFTAR_KARIR` berdasarkan `karirTerpilih`.
6. _Fallback_: Jika tidak ada aturan yang _fire_ secara eksak, tampilkan karir dari kategori tunggal yang paling tinggi skornya.

---

## 5. Panduan Desain UX & Responsivitas (Target: Anak SMA)

Anak SMA menyukai aplikasi yang cepat, interaktif, dan berkesan modern seperti aplikasi media sosial. Patuhi aturan UX berikut:

### A. Landing Page (`src/app/page.tsx`)

- **Hero Section:** Judul yang memotivasi, contoh: _"Temukan Karir Impianmu Sebelum Lulus SMA! 🚀"_. Jangan gunakan kalimat akademis yang membosankan.
- **Call to Action (CTA):** Tombol besar yang mencolok dengan teks _"Mulai Tes Kepribadian Sekarang (Gratis 5 Menit)"_.
- **Visual:** Ilustrasi modern atau bentuk abstrak melengkung yang estetik sesuai tren Gen-Z.

### B. Halaman Konsultasi (`src/app/konsultasi/page.tsx`)

- **Sistem Wizard / Satu Pertanyaan Per Halaman:** Jangan tampilkan seluruh pertanyaan sekaligus karena akan membuat siswa malas mengisi (_cognitive overload_). Tampilkan satu kartu besar berisi satu pertanyaan.
- **Tombol Navigasi:** Dua tombol interaksi utama:
- `Tombol YA` (Aksen positif/menarik)
- `Tombol TIDAK` (Aksen netral)

- **Progress Bar:** Wajib dipasang di bagian atas agar siswa tahu sisa pertanyaan mereka. Tambahkan animasi transisi saat progres bergeser.
- **Fitur Back:** Berikan tombol kecil di sudut atas untuk kembali ke pertanyaan sebelumnya jika mereka salah klik.

### C. Halaman Hasil (`src/app/hasil/page.tsx`)

- **Efek WOW:** Berikan selebrasi visual sederhana saat halaman dimuat (misal ucapan _"Selamat! Tipe Kepribadianmu adalah [X]"_).
- **Presentasi Karir:** Gunakan layout grid. Setiap rekomendasi karir dibungkus di dalam kartu (`CareerCard`) yang bersih.
- **Detail Dunia Kerja:** Jangan hanya nama karir. Tampilkan deskripsi pekerjaan, tugas utama, lingkungan kerja, jalur mulai karir, dan skill yang perlu dipelajari sejak SMA.

### D. Responsivitas (Mobile-First Constraints)

- **Mobile (< 768px):** Lebar container harus `width: 100%` dengan padding lateral minimal `16px` (`px-4`). Ukuran font heading berkisar `1.5rem` hingga `1.75rem` agar tidak memenuhi layar. Tombol navigasi kuesioner diletakkan di area terjangkau jempol bawah layar (_thumb zone_).
- **Tablet (768px - 1024px):** Grid rekomendasi karir berubah menjadi 2 kolom. Jarak margin mulai melebar secara proporsional.
- **Desktop (> 1024px):** Grid rekomendasi karir menjadi 3 kolom. Maksimal lebar konten utama dibatasi (`max-w-6xl` atau sekitar `1140px`) dan diposisikan di tengah layar (`margin: 0 auto`) agar tidak terlalu melar ke samping.

---

## 6. Instruksi Langkah Demi Langkah untuk AI Agent

Hei AI Agent, ikuti panduan berikut saat kamu membuat kode aplikasi ini:

1. **Langkah 1:** Buat file `src/data/knowledgeBase.ts` persis seperti struktur di atas.
2. **Langkah 2:** Buat komponen UI pendukung (`ProgressBar.tsx`, `QuestionCard.tsx`) dengan memastikan element HTML menggunakan pendekatan semantik yang ramah pembaca layar.
3. **Langkah 3:** Di `src/app/konsultasi/page.tsx`, gunakan React State untuk mencatat array jawaban siswa. Implementasikan fungsi evaluasi Forward Chaining saat pertanyaan terakhir dijawab, lalu simpan hasilnya ke dalam state atau kirim via query params/router push ke `/hasil`.
4. **Langkah 4:** Desain halaman `/hasil` agar menampilkan detail karir kerja secara komprehensif, rapi, dan mudah dibaca (gunakan elemen list `<ul>` untuk tugas utama, lingkungan kerja, jalur mulai karir, dan kompetensi skill).
5. **Langkah 5:** Lakukan pengujian responsivitas simulasi layar dengan memastikan tidak ada elemen teks yang terpotong (_overlap_) atau keluar dari container samping (_overflow-x_).
   """

import os

file_name = "sistem-pakar-karir-forward-chaining.md"
with open(file_name, "w", encoding="utf-8") as f:
f.write(markdown_content)

print(f"File {file_name} sukses dibuat.")

```
File Markdown Anda sudah siap.
[file-tag: code-generated-file-0-1781144910797702783]

Dokumen spesifikasi proyek di atas dirancang khusus untuk memandu AI Agent dalam membangun Sistem Pakar Pemilihan Karir dengan ekosistem Next.js.

Di dalam file tersebut, saya telah menyusun:
* **Arsitektur & Tech Stack:** Instruksi penggunaan Next.js 15.4.8 dan pemanfaatan `global.css` agar sistem desain tetap bersih tanpa tumpang tindih variabel.
* **Struktur Knowledge Base (`.ts`):** Fakta, definisi karir, dan *rules* untuk mesin inferensi Forward Chaining sudah dikonstruksi dalam bentuk *Array* dan *Record* TypeScript yang rapi dan siap dieksekusi secara *client-side*. Framework kepribadian yang digunakan berbasis RIASEC yang sangat relevan untuk anak usia sekolah.
* **Panduan UI/UX:** Aturan ketat mengenai tata letak *gamified* berupa *wizard* (satu pertanyaan per layar), hierarki tipografi, dan *breakpoint* responsif (mobile, tablet, desktop) yang mengutamakan kenyamanan interaksi bagi audiens siswa SMA.

Anda bisa langsung mengunduh file `.md` tersebut dan memasukkannya sebagai *prompt* atau panduan utama ke AI Agent Anda untuk memulai inisiasi *codebase*. Jika ada struktur fakta atau aturan inferensi yang ingin ditambahkan bobotnya, letakkan saja modifikasinya di bagian dataset dalam panduan tersebut.

```
