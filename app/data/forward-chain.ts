import {
  ATURAN_PAKAR,
  CATEGORY_META,
  DAFTAR_FAKTA,
  DAFTAR_KARIR,
} from "./knowledgeBase";

export type RiasecCode = "R" | "I" | "A" | "S" | "E" | "C";

export interface Fakta {
  id: string;
  pertanyaan: string;
  kategori: RiasecCode;
}

export interface Karir {
  id: string;
  nama: string;
  deskripsi: string;
  tugasUtama: string[];
  lingkunganKerja: string[];
  jalurMulaiKarir: string[];
  skillsDibutuhkan: string[];
}

export interface Rule {
  id: string;
  kondisi: RiasecCode[];
  kesimpulanKeselarasan: string;
  karirTerpilih: string[];
}

export interface ScoreItem {
  code: RiasecCode;
  score: number;
}

export interface Evaluation {
  dominantCodes: RiasecCode[];
  scoreBoard: ScoreItem[];
  cluster: string;
  careers: Karir[];
  matchedRule: Rule | null;
  confidence: number;
}

export const CATEGORY_ORDER: RiasecCode[] = ["R", "I", "A", "S", "E", "C"];
export const MINIMUM_FACTS = 3;

// Karir cadangan kalau tidak ada aturan pakar yang cocok
const KARIR_CADANGAN: Record<RiasecCode, string[]> = {
  R: ["K01"],
  I: ["K03"],
  A: ["K02"],
  S: ["K06"],
  E: ["K04"],
  C: ["K05"],
};

export function evaluateCareer(faktaTerpilih: string[]): Evaluation {
  // Langkah 1: Hitung skor tiap kategori RIASEC (R, I, A, S, E, C)
  const skor: Record<RiasecCode, number> = {
    R: 0,
    I: 0,
    A: 0,
    S: 0,
    E: 0,
    C: 0,
  };

  for (const fakta of DAFTAR_FAKTA) {
    if (faktaTerpilih.includes(fakta.id)) {
      skor[fakta.kategori] = skor[fakta.kategori] + 1;
    }
  }

  // Langkah 2: Bikin daftar skor lalu urutkan dari skor terbesar
  const daftarSkor: ScoreItem[] = [];
  for (const kode of CATEGORY_ORDER) {
    daftarSkor.push({ code: kode, score: skor[kode] });
  }
  daftarSkor.sort((a, b) => b.score - a.score);

  // Langkah 3: Ambil 2 kategori dengan skor tertinggi (skor harus > 0)
  const kodeDominan: RiasecCode[] = [];
  for (const item of daftarSkor) {
    if (item.score > 0 && kodeDominan.length < 2) {
      kodeDominan.push(item.code);
    }
  }

  // Langkah 4: Cari aturan pakar yang kondisinya cocok dengan kode dominan
  let aturanCocok: Rule | null = null;
  if (kodeDominan.length >= 2) {
    for (const aturan of ATURAN_PAKAR) {
      const semuaCocok = aturan.kondisi.every((kode) =>
        kodeDominan.includes(kode),
      );
      if (semuaCocok) {
        aturanCocok = aturan;
        break;
      }
    }
  }

  // Langkah 5: Tentukan daftar karir dari aturan, atau pakai cadangan
  const kodeTeratas = kodeDominan[0] ?? "I";
  const idKarir = aturanCocok
    ? aturanCocok.karirTerpilih
    : KARIR_CADANGAN[kodeTeratas];

  const daftarKarir: Karir[] = [];
  for (const id of idKarir) {
    const karir = DAFTAR_KARIR[id];
    if (karir) {
      daftarKarir.push(karir);
    }
  }

  // Langkah 6: Hitung confidence = skor 2 kategori teratas / total fakta dipilih
  const skorDominan = daftarSkor[0].score + (daftarSkor[1]?.score ?? 0);
  let confidence = 0;
  if (faktaTerpilih.length > 0) {
    confidence = Math.round((skorDominan / faktaTerpilih.length) * 100);
  }

  // Langkah 7: Tentukan nama kluster karir
  let kluster = `${CATEGORY_META[kodeTeratas].nama} Career Track`;
  if (aturanCocok) {
    kluster = aturanCocok.kesimpulanKeselarasan;
  }

  return {
    dominantCodes: kodeDominan,
    scoreBoard: daftarSkor,
    cluster: kluster,
    careers: daftarKarir,
    matchedRule: aturanCocok,
    confidence,
  };
}
