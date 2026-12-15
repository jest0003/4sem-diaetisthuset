import "./forloebStyling.css";
import StepByStep from "@/components/cards/StepByStep";
import PrimaryButton from "@/components/buttons/PrimaryBtn";


export default function KombiSectionEight({

}) {
  return (
    <article className="mblock">
        <section className="grid-1-1 spacing !mb-8">
            
        <h2>Sådan kommer du i gang</h2>
        </section>
        <section className="flex-big-screen gap-4 mb-8 spacing">
        <StepByStep variant="one"
        title="Se om du er egnet"
        cardtext="Vælg kombinationsforløbet og følg flowet."
        cardtexttwo="Her indsamler vi de nødvendige oplysninger og vurderer, om medicinsk vægttabsbehandling kan være relevant for dig."/>
         <StepByStep variant="two"
        title="Opstartssamtale og blodprøve"
        cardtext="Du får en online opstartssamtale om den medicinske behandling og eventuelt en henvisning til en blodprøve."
        cardtexttwo="Når prøven er gennemgået, vurderer vores læge, om du er egnet til behandlingen og kan få udskrevet en recept på vægttabsmedicin."
        />
         <StepByStep variant="three"
        title="Mød din diætist"
        cardtext="Du får adgang til Diætisthusets app, hvor du booker en online opstartssamtale med din diætist."
        cardtexttwo="Sammen lægger I en plan for kost og vaner, så du får den rette støtte fra begyndelsen af dit vægttabsforløb."
        />
        </section>
        <div className="flex justify-center"><PrimaryButton BtnText="Er jeg egnet?"/></div> 
    </article>
  );
}