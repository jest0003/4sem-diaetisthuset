import "./frontpageStyling.css";
import StepByStep from "@/components/cards/StepByStep";
import PrimaryButton from "@/components/buttons/PrimaryBtn";

export default function FPSectionSix({

}) {
  return (
    <article className="mblock spacing">
        <h2 className="max-w-50px">Sådan foregår et forløb med vægttabsmedicin hos Diætisthuset</h2>
        <p>Det skal være trygt at komme i gang med vægttabsmedicin. Derfor har vi tilrettelagt et forløb, hvor du får en individuel lægefaglig vurdering og løbende opfølgning gennem behandlingen.
Du bliver fulgt af sundhedsfaglige personer, så vi kan holde øje med din udvikling, behandlingens effekt og eventuelle bivirkninger.</p>
         <div className="flex-big-screen gap-20 spacing-block-m spacing">
        <StepByStep title="Indledende afklaring" variant="one" cardtext="Beregn dit BMI, besvar spørgsmål om din sundhed, og deltag i en indledende online samtale. Du får også en henvisning til en blodprøve, så vi kan vurdere dine muligheder for behandling."/>
        <StepByStep title="Lægefaglig vurdering" variant="two" cardtext="Lægen gennemgår dine oplysninger og blodprøver for at vurdere, om medicinsk vægttabsbehandling er relevant og forsvarlig for dig. Hvis du godkendes til behandling, kan lægen udstede en recept og vejlede dig om medicinen."/>
        <StepByStep title="Opfølgning og behandling" variant="three" cardtext="Vi følger løbende din udvikling med opfølgning hver 4. uge. Her evaluerer vi blandt andet din vægt, behandlingens effekt og eventuelle bivirkninger, så forløbet kan tilpasses dine behov."/>
         </div>
         <div className="flex justify-center"><PrimaryButton BtnText="Læs mere"/></div>
         
         
    </article>
  );
}