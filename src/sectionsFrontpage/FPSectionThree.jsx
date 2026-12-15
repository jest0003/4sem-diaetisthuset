import "./frontpageStyling.css";

export default function FPSectionThree({

}) {
  return (
    <section className="grid-1-1 mblock">
        <div className="flex flex-col justify-center items-center !mb-(--space-l)">
        <img 
         src="/MilleKliniskDiatist.png"
         alt="Portræt af Mille Stærh"
         className="blue-background-image"/>
         <p className="italic">Mille Stæhr, klinisk diætist.</p>
         </div>
      <div className="spacing">
        <p className="italic">Er medicinsk vægttab det rigtige valg for mig?</p>
        <h2>Vores tilgang til en tryg behandling med vægttabsmedicin</h2>
        <p>Det er helt naturligt at have spørgsmål, inden du beslutter dig for at begynde på vægttabsmedicin.</p>
        <p>Måske er du usikker på, om du opfylder BMI-kriterierne. Måske vil du gerne vide mere om mulige bivirkninger, eller om behandlingen passer til din hverdag og dit helbred.</p>
        <p>Hos Diætisthuset lægger vi vægt på, at du får en individuel vurdering, realistiske forventninger og den nødvendige opfølgning gennem dit forløb.
Vi tror på, at de bedste forudsætninger for et godt vægttabsforløb skabes gennem en kombination af lægefaglig behandling, gode kostvaner og realistiske livsstilsændringer.</p>
         </div>
    </section>
  );
}