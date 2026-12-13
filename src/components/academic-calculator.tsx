"use client";

import { useMemo, useState } from "react";
import { Calculator, RotateCcw } from "lucide-react";

export function AcademicCalculator() {
  const [scores, setScores] = useState(["", "", ""]);
  const [weights, setWeights] = useState(["", "", ""]);

  const result = useMemo(() => {
    const parsedScores = scores.map(Number);
    const parsedWeights = weights.map(Number);
    const valid = scores.every((value) => value.trim() !== "") &&
      weights.every((value) => value.trim() !== "") &&
      parsedScores.every((value) => Number.isFinite(value) && value >= 0 && value <= 100) &&
      parsedWeights.every((value) => Number.isFinite(value) && value >= 0);
    const totalWeight = parsedWeights.reduce((sum, value) => sum + value, 0);
    if (!valid || totalWeight <= 0) return null;
    return parsedScores.reduce((sum, score, index) => sum + score * parsedWeights[index], 0) / totalWeight;
  }, [scores, weights]);

  function update(
    setter: typeof setScores,
    current: string[],
    index: number,
    value: string,
  ) {
    setter(current.map((item, itemIndex) => itemIndex === index ? value : item));
  }

  function reset() {
    setScores(["", "", ""]);
    setWeights(["", "", ""]);
  }

  return (
    <section className="workspace-panel">
      <div className="workspace-heading">
        <div>
          <span className="eyebrow">KALKULATOR AKADEMIK</span>
          <h2>Hitung nilai berbobot</h2>
          <p>Masukkan nilai dan bobot setiap komponen. Total bobot tidak harus 100 karena hasil akan dinormalisasi.</p>
        </div>
        <span className="tool-icon green"><Calculator size={21} /></span>
      </div>

      <div className="score-table">
        <div className="score-row score-header">
          <span>Komponen</span>
          <span>Nilai (0–100)</span>
          <span>Bobot</span>
        </div>
        {["Tugas", "Ujian tengah", "Ujian akhir"].map((label, index) => (
          <div className="score-row" key={label}>
            <strong>{label}</strong>
            <input
              aria-label={`Nilai ${label}`}
              type="number"
              min="0"
              max="100"
              placeholder="0–100"
              value={scores[index]}
              onChange={(event) => update(setScores, scores, index, event.target.value)}
            />
            <input
              aria-label={`Bobot ${label}`}
              type="number"
              min="0"
              placeholder="Bobot"
              value={weights[index]}
              onChange={(event) => update(setWeights, weights, index, event.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="calculator-result">
        <div>
          <span className="eyebrow">NILAI AKHIR</span>
          <div className="result-number">{result === null ? "—" : result.toFixed(2)}</div>
          <p>{result === null ? "Isi semua nilai dan bobot dengan angka yang valid." : "Hasil dihitung dari nilai × bobot."}</p>
        </div>
        <button className="button button-quiet" onClick={reset} type="button">
          <RotateCcw size={15} /> Reset
        </button>
      </div>
      <p className="helper-note">Catatan: rumus penilaian tiap sekolah atau kampus bisa berbeda. Sesuaikan bobot dengan ketentuan pengajar.</p>
    </section>
  );
}
