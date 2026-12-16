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
    <label htmlFor="tola-weight">Gold weight in tola</label>
    <input id="tola-weight" type="number" min="0" step="any" inputMode="decimal" value={weight} onChange={event => setWeight(event.target.value)} />
    <output htmlFor="tola-weight" aria-live="polite">{weight && value >= 0 && Number.isFinite(converted) ? `${grams.format(converted)} grams` : "Enter a non-negative weight in tola"}</output>
  </div>;
}
