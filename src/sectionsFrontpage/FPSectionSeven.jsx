import "./frontpageStyling.css";
import BMICalculator from "@/components/BMIcalculator/BMIcalculator";
import PrimaryButton from "@/components/buttons/PrimaryBtn";

export default function FPSectionSeven({

}) {
  return (
    <article className="mblock">
        <h2>Kan jeg få vægttabsmedicin?</h2>
    <section className="grid-1-1 mt-xs spacing">
        <BMICalculator />
      <div className="spacing">
        <p>Vægttabsmedicin er receptpligtig medicin, som kun kan ordineres af en læge efter en individuel vurdering af dit BMI, din helbredstilstand og eventuelle følgesygdomme.</p>
        <p>For flere godkendte typer vægttabsmedicin gælder følgende BMI-kriterier for voksne:</p>
        <ul>
            <li>BMI under 27: Opfylder som udgangspunkt ikke BMI-kriterierne</li>
            <li>BMI 27-29,9: Kan komme i betragtning ved mindst én vægtrelateret følgesygdom </li>
            <li>BMI på 30 eller derover: Kan komme i betragtning på baggrund af BMI </li>
        </ul>
        <p>Det er vigtigt at understrege, at et bestemt BMI-tak ikke automatisk giver adgang til behandling. Lægen skal også vurdere din blodprøve, sygehistorik, eventuelle sygdomme, øvrige medicin og den samlede helbredstilstand. Læs mere om, hvilke faktorer der kan få betydning for BMI-kriterierne her.</p>
         <PrimaryButton BtnText="Er jeg egnet?"/>
         </div> 
    </section>
    </article>
  );
}