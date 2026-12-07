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

    
    if (
      !height ||
      !weight ||
      !Number.isFinite(heightInMeters) ||
      !Number.isFinite(weightInKg) ||
      heightInMeters <= 0 ||
      weightInKg <= 0
    ) {
      setError("Indtast venligst både højde og vægt.");
      setResult(null);
      return;
    }

    
    const bmi = weightInKg / (heightInMeters * heightInMeters);

    
    let category = "";

    if (bmi < 18.5) {
      category = "Undervægtig";
    } else if (bmi < 25) {
      category = "Normalvægtig";
    } else if (bmi < 30) {
      category = "Overvægtig";
    } else if (bmi < 35) {
      category = "Svær overvægtig, grad I";
    } else if (bmi < 40) {
      category = "Svær overvægtig, grad II";
    } else {
      category = "Svær overvægtig, grad III";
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

        <div className="m-auto"><SecondaryButton BtnText="Beregn BMI" type="submit"/></div>

      </form>

      {error && (
        <p className="bmi-error" role="alert">{error}</p>
      )}

      {result && (
        <div className="bmi-result">
          <h3>Dit BMI-resultat</h3>
        <div className="flex justify-between">
          <p>
            Dit BMI er:
          </p> <p>{result.bmi}</p>
</div>
<div className="flex justify-between">
          <p>
            Kategori:</p> <p>{result.category}</p>
          </div>
        </div>
      )}

      <p className="bmi-disclaimer">BMI er et vejledende måleredskab for voksne og kan ikke stå alene som vurdering af din sundhed.</p>

    </section>
  );
}