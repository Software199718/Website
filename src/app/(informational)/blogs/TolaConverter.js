"use client";

import { useState } from "react";
import styles from "./blogs.module.css";

const gramsPerTola = 11.6638038;
const grams = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 4 });

export default function TolaConverter() {
  const [weight, setWeight] = useState("1");
  const value = Number(weight);
  const converted = value * gramsPerTola;

  return <div className={styles.weightConverter}>
    <label htmlFor="tola-weight">Gold weight in tola (tulam)</label>
    <input id="tola-weight" type="number" min="0" step="any" inputMode="decimal" value={weight} onChange={event => setWeight(event.target.value)} />
    <div className={styles.tolaPresets} role="group" aria-label="Common tola weights">
      {["0.5", "1", "2", "5", "10"].map(amount => (
        <button key={amount} type="button" aria-pressed={weight === amount} onClick={() => setWeight(amount)}>{amount} tola</button>
      ))}
    </div>
    <output htmlFor="tola-weight" aria-live="polite">{weight && value >= 0 && Number.isFinite(converted) ? `${grams.format(converted)} grams` : "Enter a non-negative weight in tola"}</output>
    <a href="/gold-rate-calculation">Estimate gold value using the result in grams</a>
  </div>;
}
