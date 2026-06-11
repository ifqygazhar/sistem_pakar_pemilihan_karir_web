"use client";

import { type CSSProperties, FormEvent, useMemo, useState } from "react";
import { CATEGORY_META, DAFTAR_FAKTA } from "../data/knowledgeBase";
import {
  CATEGORY_ORDER,
  MINIMUM_FACTS,
  evaluateCareer,
  type Evaluation,
} from "../data/forward-chain";

type Stage = "identity" | "facts" | "loading" | "result";

interface StudentProfile {
  nama: string;
  kelas: string;
}

const LOADING_DURATION_MS = 2100;

const CLASS_OPTIONS = [
  "Kelas 10 SMA",
  "Kelas 11 SMA",
  "Kelas 12 SMA",
  "Kelas 10 SMK",
  "Kelas 11 SMK",
  "Kelas 12 SMK",
];

const stageLabels: Record<Stage, string> = {
  identity: "Profil",
  facts: "Fakta",
  loading: "Scan",
  result: "Hasil",
};

function ProgressRail({ stage }: { stage: Stage }) {
  const stages = Object.keys(stageLabels) as Stage[];
  const activeIndex = stages.indexOf(stage);

  return (
    <nav className="progress-rail" aria-label="Tahapan konsultasi karir">
      {stages.map((item, index) => (
        <div
          className={`progress-node ${index <= activeIndex ? "is-active" : ""}`}
          key={item}
        >
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{stageLabels[item]}</strong>
        </div>
      ))}
    </nav>
  );
}

function SignalBoard({
  selectedCount,
  evaluation,
}: {
  selectedCount: number;
  evaluation: Evaluation;
}) {
  const topSignals = evaluation.scoreBoard.slice(0, 3);

  return (
    <aside className="signal-board" aria-label="Visual sinyal kepribadian">
      <div className="signal-board__header">
        <span>Career Signal Lab</span>
        <strong>{selectedCount.toString().padStart(2, "0")} fakta</strong>
      </div>
      <div className="signal-stack" aria-hidden="true">
        {topSignals.map((item, index) => (
          <span
            className="signal-bar"
            key={item.code}
            style={
              {
                "--bar-size": `${34 + item.score * 22 + index * 8}%`,
                "--bar-color": CATEGORY_META[item.code].warna,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="signal-codes">
        {CATEGORY_ORDER.map((code) => (
          <span
            className="signal-code"
            key={code}
            style={{ borderColor: CATEGORY_META[code].warna }}
          >
            {code}
          </span>
        ))}
      </div>
    </aside>
  );
}

function IdentityStep({
  profile,
  onChange,
  onSubmit,
}: {
  profile: StudentProfile;
  onChange: (profile: StudentProfile) => void;
  onSubmit: () => void;
}) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <section
      className="stage-panel stage-panel-in"
      aria-labelledby="profile-title"
    >
      <div>
        <p className="kicker">Step 01 / Student Profile</p>
        <h2 id="profile-title" className="section-title">
          Masukkan data singkat sebelum scan karir.
        </h2>
        <p className="section-copy">
          Nama dan kelas dipakai untuk membuat hasil rekomendasi terasa
          personal. Data ini tidak dikirim ke server.
        </p>
      </div>

      <form className="identity-form" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="nama">
          Nama
        </label>
        <input
          className="neo-input"
          id="nama"
          maxLength={40}
          onChange={(event) =>
            onChange({ ...profile, nama: event.currentTarget.value })
          }
          placeholder="Contoh: Ifqy"
          required
          type="text"
          value={profile.nama}
        />

        <label className="field-label" htmlFor="kelas">
          Kelas
        </label>
        <select
          className="neo-input"
          id="kelas"
          onChange={(event) =>
            onChange({ ...profile, kelas: event.currentTarget.value })
          }
          required
          value={profile.kelas}
        >
          <option value="">Pilih kelas</option>
          {CLASS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <button className="btn-primary scan-button" type="submit">
          Mulai Scan Karir
        </button>
      </form>
    </section>
  );
}

function FactStep({
  profile,
  selectedFactIds,
  onBack,
  onAnalyze,
  onReset,
  onToggleFact,
}: {
  profile: StudentProfile;
  selectedFactIds: string[];
  onBack: () => void;
  onAnalyze: () => void;
  onReset: () => void;
  onToggleFact: (factId: string) => void;
}) {
  const selectedSet = useMemo(
    () => new Set(selectedFactIds),
    [selectedFactIds],
  );
  const progress = Math.round(
    (selectedFactIds.length / DAFTAR_FAKTA.length) * 100,
  );
  const canAnalyze = selectedFactIds.length >= MINIMUM_FACTS;

  return (
    <section
      className="stage-panel stage-panel-in"
      aria-labelledby="facts-title"
    >
      <div className="facts-header">
        <div>
          <p className="kicker">Step 02 / Multiple Facts</p>
          <h2 id="facts-title" className="section-title">
            Pilih fakta yang paling menggambarkan kamu, {profile.nama.trim()}.
          </h2>
          <p className="section-copy">
            Pilih lebih dari satu. Sistem akan mencari dua sinyal RIASEC terkuat
            lalu menjalankan aturan forward chaining.
          </p>
        </div>
        <div className="progress-box" aria-label={`${progress}% fakta dipilih`}>
          <strong>{progress}%</strong>
          <span>
            {selectedFactIds.length} dari {DAFTAR_FAKTA.length}
          </span>
        </div>
      </div>

      <div className="fact-meter" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="fact-grid">
        {DAFTAR_FAKTA.map((fact) => {
          const isSelected = selectedSet.has(fact.id);
          const category = CATEGORY_META[fact.kategori];

          return (
            <button
              aria-pressed={isSelected}
              className={`fact-card neo-card ${isSelected ? "neo-card-selected" : ""}`}
              key={fact.id}
              onClick={() => onToggleFact(fact.id)}
              type="button"
            >
              <span
                className="fact-chip"
                style={{ backgroundColor: category.warna }}
              >
                {fact.kategori} / {category.kode}
              </span>
              <strong>{fact.pertanyaan}</strong>
              <small>{category.signal}</small>
            </button>
          );
        })}
      </div>

      <div className="command-dock">
        <button className="btn-secondary" onClick={onBack} type="button">
          Edit Profil
        </button>
        <button className="btn-secondary" onClick={onReset} type="button">
          Reset Fakta
        </button>
        <button
          className="btn-primary"
          disabled={!canAnalyze}
          onClick={onAnalyze}
          type="button"
        >
          Analisis Karir Kerja
        </button>
      </div>
      {!canAnalyze ? (
        <p className="hint" role="status">
          Pilih minimal {MINIMUM_FACTS} fakta agar hasil lebih akurat.
        </p>
      ) : null}
    </section>
  );
}

function LoadingStep({ profile }: { profile: StudentProfile }) {
  return (
    <section
      className="loading-panel stage-panel-in"
      aria-labelledby="loading-title"
      aria-live="polite"
    >
      <div className="scan-terminal" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <p className="kicker">Forward Chaining Engine</p>
      <h2 id="loading-title" className="section-title">
        Menganalisis pola karir {profile.nama.trim()}...
      </h2>
      <div className="loading-steps">
        <span>Membaca fakta terpilih</span>
        <span>Menghitung skor RIASEC</span>
        <span>Mencocokkan aturan pakar</span>
      </div>
    </section>
  );
}

function ResultStep({
  profile,
  evaluation,
  onEditFacts,
  onRestart,
}: {
  profile: StudentProfile;
  evaluation: Evaluation;
  onEditFacts: () => void;
  onRestart: () => void;
}) {
  return (
    <section
      className="stage-panel stage-panel-in"
      aria-labelledby="result-title"
    >
      <div className="result-hero">
        <div>
          <p className="kicker">Step 04 / Career Output</p>
          <h2 id="result-title" className="section-title">
            Rekomendasi karir kerja untuk {profile.nama.trim()}
          </h2>
          <p className="section-copy">
            {profile.kelas} memiliki sinyal dominan{" "}
            <strong>{evaluation.dominantCodes.join(" + ")}</strong> dengan
            kluster <strong>{evaluation.cluster}</strong>.
          </p>
        </div>
        <div className="score-badge">
          <span>Confidence</span>
          <strong>{evaluation.confidence}%</strong>
        </div>
      </div>

      <div className="dominant-grid">
        {evaluation.scoreBoard.map((item) => {
          const category = CATEGORY_META[item.code];

          return (
            <article className="dominant-chip" key={item.code}>
              <span style={{ backgroundColor: category.warna }}>
                {item.code}
              </span>
              <div>
                <strong>{category.nama}</strong>
                <small>{item.score} fakta cocok</small>
              </div>
            </article>
          );
        })}
      </div>

      <div className="career-grid">
        {evaluation.careers.map((career) => (
          <article className="career-card neo-card" key={career.id}>
            <span className="career-id">{career.id}</span>
            <h3>{career.nama}</h3>
            <p>{career.deskripsi}</p>

            <CareerList title="Tugas utama" items={career.tugasUtama} />
            <CareerList
              title="Lingkungan kerja"
              items={career.lingkunganKerja}
            />
            <CareerList
              title="Jalur mulai karir"
              items={career.jalurMulaiKarir}
            />

            <div className="skill-row" aria-label="Skill yang perlu dipelajari">
              {career.skillsDibutuhkan.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="command-dock">
        <button className="btn-secondary" onClick={onEditFacts} type="button">
          Edit Fakta
        </button>
        <button className="btn-primary" onClick={onRestart} type="button">
          Scan Ulang
        </button>
      </div>
    </section>
  );
}

function CareerList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="career-list">
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function CareerAdvisor() {
  const [stage, setStage] = useState<Stage>("identity");
  const [profile, setProfile] = useState<StudentProfile>({
    nama: "",
    kelas: "",
  });
  const [selectedFactIds, setSelectedFactIds] = useState<string[]>([]);

  const evaluation = useMemo(
    () => evaluateCareer(selectedFactIds),
    [selectedFactIds],
  );

  function handleProfileSubmit() {
    if (!profile.nama.trim() || !profile.kelas) {
      return;
    }

    setProfile((current) => ({ ...current, nama: current.nama.trim() }));
    setStage("facts");
  }

  function handleToggleFact(factId: string) {
    setSelectedFactIds((current) =>
      current.includes(factId)
        ? current.filter((selectedId) => selectedId !== factId)
        : [...current, factId],
    );
  }

  function handleAnalyze() {
    if (selectedFactIds.length < MINIMUM_FACTS) {
      return;
    }

    setStage("loading");
    window.setTimeout(() => {
      setStage("result");
    }, LOADING_DURATION_MS);
  }

  function handleRestart() {
    setSelectedFactIds([]);
    setStage("identity");
  }

  return (
    <main className="career-app">
      <div className="career-shell">
        <header className="career-header">
          <div className="career-intro">
            <p className="kicker">Sistem Pakar Karir Kerja / RIASEC</p>
            <h1>Temukan arah kerja yang cocok dengan cara kamu berpikir.</h1>
            <p>
              Pilih fakta kepribadian yang paling terasa benar. Mesin inferensi
              akan memetakan sinyal dominanmu ke profesi, tugas kerja, dan
              langkah mulai karir yang praktis.
            </p>
          </div>
          <SignalBoard
            evaluation={evaluation}
            selectedCount={selectedFactIds.length}
          />
        </header>

        <ProgressRail stage={stage} />

        {stage === "identity" ? (
          <IdentityStep
            onChange={setProfile}
            onSubmit={handleProfileSubmit}
            profile={profile}
          />
        ) : null}

        {stage === "facts" ? (
          <FactStep
            onAnalyze={handleAnalyze}
            onBack={() => setStage("identity")}
            onReset={() => setSelectedFactIds([])}
            onToggleFact={handleToggleFact}
            profile={profile}
            selectedFactIds={selectedFactIds}
          />
        ) : null}

        {stage === "loading" ? <LoadingStep profile={profile} /> : null}

        {stage === "result" ? (
          <ResultStep
            evaluation={evaluation}
            onEditFacts={() => setStage("facts")}
            onRestart={handleRestart}
            profile={profile}
          />
        ) : null}
      </div>
    </main>
  );
}
