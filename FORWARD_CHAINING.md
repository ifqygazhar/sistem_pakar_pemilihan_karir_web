# Penjelasan Forward Chaining

Dokumen ini menjelaskan letak dan cara kerja metode **Forward Chaining** pada aplikasi Sistem Pakar Rekomendasi Karir Kerja.

## Lokasi File Penting

Implementasi utama forward chaining ada di:

```text
app/data/forward-chain.ts
```

Data fakta, aturan pakar, kategori RIASEC, dan daftar karir ada di:

```text
app/data/knowledgeBase.ts
```

Bagian UI yang memanggil proses forward chaining ada di:

```text
app/_components/CareerAdvisor.tsx
```

• RIASEC adalah model minat/kepribadian karir yang membagi kecenderungan seseorang ke 6 tipe:

- R = Realistic: suka praktik langsung, alat, mesin, aktivitas fisik, teknis.
- I = Investigative: suka analisis, riset, logika, data, memecahkan masalah.
- A = Artistic: suka kreativitas, desain, seni, tulisan, musik, ide bebas.
- S = Social: suka membantu, mengajar, mendengar, bekerja dengan orang.
- E = Enterprising: suka memimpin, bisnis, negosiasi, mempengaruhi orang.
- C = Conventional: suka data rapi, administrasi, aturan jelas, ketelitian.

Di aplikasi kamu, RIASEC dipakai sebagai kategori fakta. Misalnya siswa memilih pertanyaan tentang analisis data,
maka skor I bertambah. Setelah semua fakta dipilih, sistem mengambil kategori paling dominan, lalu mencocokkannya
dengan aturan forward chaining untuk memberi rekomendasi karir kerja.

## Apa Itu Forward Chaining di Aplikasi Ini?

Forward chaining adalah metode inferensi yang berjalan dari **fakta menuju kesimpulan**.

Pada aplikasi ini, fakta berasal dari pilihan siswa terhadap beberapa pernyataan kepribadian. Setelah siswa memilih fakta yang sesuai, sistem menghitung kategori RIASEC yang dominan, lalu mencocokkannya dengan aturan pakar untuk menghasilkan rekomendasi karir kerja.

Alurnya:

```text
Fakta yang dipilih siswa
        ↓
Hitung skor kategori RIASEC
        ↓
Ambil 2 kategori tertinggi
        ↓
Cocokkan dengan aturan pakar
        ↓
Tampilkan rekomendasi karir kerja
```

## Struktur Fakta

Fakta didefinisikan dengan interface `Fakta` di `forward-chain.ts`.

```ts
export interface Fakta {
  id: string;
  pertanyaan: string;
  kategori: RiasecCode;
}
```

Contoh data fakta ada di `knowledgeBase.ts`:

```ts
{
  id: "F03",
  pertanyaan: "Kamu senang memecahkan teka-teki logika atau menganalisis data?",
  kategori: "I",
}
```

Artinya, jika siswa memilih fakta `F03`, maka skor kategori `I` atau `Investigative` bertambah.

## Struktur Aturan Pakar

Aturan pakar didefinisikan dengan interface `Rule`.

```ts
export interface Rule {
  id: string;
  kondisi: RiasecCode[];
  kesimpulanKeselarasan: string;
  karirTerpilih: string[];
}
```

Contoh aturan di `knowledgeBase.ts`:

```ts
{
  id: "R03",
  kondisi: ["I", "C"],
  kesimpulanKeselarasan: "Analisis Data Eksak",
  karirTerpilih: ["K03"],
}
```

Artinya, jika dua kategori dominan siswa adalah `I` dan `C`, maka sistem menghasilkan kluster **Analisis Data Eksak** dan memilih karir `K03`.

## Fungsi Utama Forward Chaining

Fungsi utama ada di `forward-chain.ts`:

```ts
export function evaluateCareer(selectedFactIds: string[]): Evaluation;
```

Fungsi ini menerima daftar ID fakta yang dipilih siswa, misalnya:

```ts
["F03", "F04", "F11", "F12"];
```

Lalu fungsi menjalankan proses inferensi untuk menghasilkan object `Evaluation`.

## Tahapan Inferensi di Kode

### 1. Membuat Set Fakta Terpilih

```ts
const selectedSet = new Set(selectedFactIds);
```

Tujuannya agar pengecekan fakta yang dipilih siswa lebih cepat dan rapi.

### 2. Menyiapkan Skor Awal RIASEC

```ts
const scoreMap = CATEGORY_ORDER.reduce(
  (scores, code) => ({ ...scores, [code]: 0 }),
  {} as Record<RiasecCode, number>,
);
```

Semua kategori dimulai dari skor `0`.

Kategori yang dipakai:

```text
R = Realistic
I = Investigative
A = Artistic
S = Social
E = Enterprising
C = Conventional
```

### 3. Menghitung Skor Berdasarkan Fakta

```ts
for (const fact of DAFTAR_FAKTA) {
  if (selectedSet.has(fact.id)) {
    scoreMap[fact.kategori] += 1;
  }
}
```

Jika siswa memilih suatu fakta, maka kategori fakta tersebut akan mendapat tambahan skor.

Contoh:

```text
F03 dipilih → kategori I bertambah 1
F04 dipilih → kategori I bertambah 1
F11 dipilih → kategori C bertambah 1
F12 dipilih → kategori C bertambah 1
```

Hasil skor:

```text
I = 2
C = 2
R = 0
A = 0
S = 0
E = 0
```

### 4. Mengurutkan Skor Tertinggi

```ts
const scoreBoard = CATEGORY_ORDER.map((code) => ({
  code,
  score: scoreMap[code],
})).sort((first, second) => {
  if (second.score !== first.score) {
    return second.score - first.score;
  }

  return (
    CATEGORY_ORDER.indexOf(first.code) - CATEGORY_ORDER.indexOf(second.code)
  );
});
```

Sistem mengurutkan kategori dari skor tertinggi ke terendah.

Jika ada skor yang sama, sistem memakai urutan tetap `R, I, A, S, E, C` agar hasil tetap konsisten.

### 5. Mengambil 2 Kategori Dominan

```ts
const dominantCodes = scoreBoard
  .filter((item) => item.score > 0)
  .slice(0, 2)
  .map((item) => item.code);
```

Sistem mengambil maksimal 2 kategori teratas yang memiliki skor lebih dari 0.

Contoh:

```text
dominantCodes = ["I", "C"]
```

### 6. Mencocokkan dengan Aturan Pakar

```ts
const matchedRule =
  dominantCodes.length >= 2
    ? (ATURAN_PAKAR.find((rule) =>
        rule.kondisi.every((code) => dominantCodes.includes(code)),
      ) ?? null)
    : null;
```

Sistem mencari aturan yang kondisinya cocok dengan dua kategori dominan.

Contoh:

```text
dominantCodes = ["I", "C"]
```

Akan cocok dengan aturan:

```ts
{
  id: "R03",
  kondisi: ["I", "C"],
  kesimpulanKeselarasan: "Analisis Data Eksak",
  karirTerpilih: ["K03"],
}
```

### 7. Mengambil Karir yang Direkomendasikan

```ts
const careerIds = matchedRule?.karirTerpilih ?? CATEGORY_FALLBACK[topCode];
const careers = careerIds.map((id) => DAFTAR_KARIR[id]).filter(Boolean);
```

Jika ada aturan yang cocok, sistem mengambil karir dari `karirTerpilih`.

Jika tidak ada aturan yang cocok, sistem memakai fallback berdasarkan kategori tertinggi.

## Fallback

Fallback digunakan saat kombinasi kategori dominan tidak ditemukan di `ATURAN_PAKAR`.

Contoh mapping fallback:

```ts
const CATEGORY_FALLBACK: Record<RiasecCode, string[]> = {
  R: ["K01"],
  I: ["K03"],
  A: ["K02"],
  S: ["K06"],
  E: ["K04"],
  C: ["K05"],
};
```

Artinya, jika kategori tertinggi adalah `I` tetapi tidak ada rule kombinasi yang cocok, sistem tetap bisa memberi rekomendasi karir `K03`.

## Output Evaluasi

Fungsi `evaluateCareer()` menghasilkan object `Evaluation`.

```ts
export interface Evaluation {
  dominantCodes: RiasecCode[];
  scoreBoard: ScoreItem[];
  cluster: string;
  careers: Karir[];
  matchedRule: Rule | null;
  confidence: number;
}
```

Penjelasan:

- `dominantCodes`: dua kategori RIASEC paling dominan.
- `scoreBoard`: daftar skor semua kategori.
- `cluster`: nama kluster karir hasil aturan pakar.
- `careers`: daftar karir kerja yang direkomendasikan.
- `matchedRule`: rule yang berhasil cocok.
- `confidence`: persentase dominasi dua kategori teratas dibanding total fakta yang dipilih.

## Dimana Fungsi Ini Dipanggil?

Fungsi forward chaining dipanggil di `CareerAdvisor.tsx`.

```ts
const evaluation = useMemo(
  () => evaluateCareer(selectedFactIds),
  [selectedFactIds],
);
```

Artinya, setiap kali siswa mengubah pilihan fakta, sistem menghitung ulang hasil inferensi berdasarkan fakta terbaru.

Saat siswa menekan tombol **Analisis Karir Kerja**, aplikasi menampilkan animasi loading terlebih dahulu, lalu membuka halaman hasil berdasarkan object `evaluation`.

## Contoh Jawaban Jika Ditanya

Jika ditanya **"Forward chaining-nya ada di mana?"**, jawab:

```text
Forward chaining ada di file app/data/forward-chain.ts, terutama pada fungsi evaluateCareer().
File itu menerima fakta yang dipilih siswa, menghitung skor kategori RIASEC, mengambil dua kategori tertinggi, mencocokkannya dengan ATURAN_PAKAR dari knowledgeBase.ts, lalu menghasilkan rekomendasi karir kerja.
```

Jika ditanya **"Knowledge base-nya ada di mana?"**, jawab:

```text
Knowledge base ada di app/data/knowledgeBase.ts. Di sana ada DAFTAR_FAKTA, DAFTAR_KARIR, ATURAN_PAKAR, dan metadata kategori RIASEC.
```

Jika ditanya **"UI memanggil forward chaining di mana?"**, jawab:

```text
UI memanggil fungsi evaluateCareer() di app/_components/CareerAdvisor.tsx menggunakan useMemo berdasarkan selectedFactIds.
```
