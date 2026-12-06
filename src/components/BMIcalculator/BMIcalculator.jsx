"use client";

import "./bmiStyl.css";
import SecondaryButton from "../buttons/SecondaryBtn";
import { useState } from "react";

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function calculateBMI(e) {
    e.preventDefault();

    const heightInMeters = Number(height) / 100;
    const weightInKg = Number(weight);

    // Tjek at begge værdier er gyldige
    if (
      !height ||
      !weight ||
      !Number.isFinite(heightInMeters) ||
      !Number.isFinite(weightInKg) ||
      heightInMeters <= 0 ||
      weightInKg <= 0
    ) {
      setError("Indtast venligst en gyldig højde og vægt.");
      setResult(null);
      return;
    }

    // Beregn BMI
    const bmi = weightInKg / (heightInMeters * heightInMeters);

    // Find BMI-kategori
    let category = "";

    if (bmi < 18.5) {
      category = "Undervægt";
    } else if (bmi < 25) {
      category = "Normalvægt";
    } else if (bmi < 30) {
      category = "Overvægt";
    } else if (bmi < 35) {
      category = "Svær overvægt grad I";
    } else if (bmi < 40) {
      category = "Svær overvægt grad II";
    } else {
      category = "Svær overvægt grad III";
    }

    setResult({
      bmi: bmi.toFixed(1),
      category: category,
    });

    setError("");
  }

  return (
    <section className="bmi-calculator">

      <h2>Beregn dit BMI</h2>

      <form onSubmit={calculateBMI}>

        <div>
          <label htmlFor="height">Din højde (cm)</label>
          <input
            id="height"
            type="number"
            placeholder="F.eks. 175"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="weight">Din vægt (kg)</label>
          <input
            id="weight"
            type="number"
            placeholder="F.eks. 70"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <SecondaryButton BtnText="Beregn BMI" type="submit"/>

      </form>

      {error && (
        <p role="alert">{error}</p>
      )}

      {result && (
        <div className="bmi-result" aria-live="polite">
          <h3>Dit BMI-resultat</h3>

          <p>
            Dit BMI er:
            <strong> {result.bmi}</strong>
          </p>

          <p>
            Kategori:
            <strong> {result.category}</strong>
          </p>
        </div>
      )}

    </section>
  );
}