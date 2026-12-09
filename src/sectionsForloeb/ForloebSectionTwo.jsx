import "./forloebStyling.css";
import SplitCard from "@/components/cards/SplitColorCard";


export default function ForloebSectionTwo({

}) {
  return (
    <article className="mblock spacing">
       <h2>Forløbene kort fortalt</h2>
       <section className="grid-1-1">
        <SplitCard h3text="Kombinationsforløb"
        subtext="Medicinskvægttab + Diætistforløb"
        cardtext="Kombinationsforløbet hos Diætisthuset består af et medicinsk vægttabsforløb og et digitalt diætistforløb på tre måneder, som kører sideløbende. Du får din egen autoriserede kliniske diætist, som hjælper dig med kost, måltidsrytme og vaner, mens du er i medicinsk behandling."
        BtnText="Læs mere" href="/"
        image="/kombiPic.png"
        imageAlt="Illustration af en terlerken med sund mad samt injektioner"/>
        <SplitCard h3text="Medicinsk vægttabsforløb"
        
        cardtext="Det medicinske vægttabsforløb består af en individuel vurdering, opstart af behandling og løbende opfølgning. Du får vejledning gennem hele forløbet, hvor vi følger din udvikling og tilpasser behandlingen efter dine behov for at støtte dig i at nå dine vægttabsmål."
        BtnText="Læs mere" href="/"
        image="/MVPic.png"
        imageAlt="Illustration af medicinske injektions penne"/>
       </section>
    </article>
  );
}