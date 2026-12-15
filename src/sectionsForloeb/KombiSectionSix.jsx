import "./forloebStyling.css";
import StepByStep from "@/components/cards/StepByStep";


export default function KombiSectionSix({

}) {
  return (
    <article className="mblock">
        <section className="grid-1-1 spacing !mb-8">
            <div className="spacing">
        <p className="italic !mb-0">Støtte, der følger din behandling</p>
        <h2>Sådan foregår det digitale diætistforløb</h2>
        <p>I kombinationsforløbet får du din egen kliniske diætist, som følger dig gennem Diætisthusets app i tre måneder sideløbende med din medicinske behandling. </p>
        </div></section>
        <section className="flex-big-screen gap-4 spacing">
        <StepByStep variant="one"
        title="Vi tager udgangspunkt i dig og din behandling "
        cardtext="Når du starter, får du adgang til Diætisthusets app, hvor du booker en opstartssamtale på video med din diætist"
        cardtexttwo="Her taler I om dine mål, dine kostvaner og dine tidligere erfaringer – og om, hvordan medicinen påvirker din appetit og dine måltider lige nu. "
        cardtextthree="Ud fra det lægger I en plan, der passer til dig, din hverdag og det sted i behandlingen, du er."/>
         <StepByStep variant="two"
        title="Få hjælp, mens kroppen vænner sig til medicinen"
        cardtext="I de første uger kan appetit og mæthed ændre sig meget, og nogle oplever kvalme eller forstoppelse. "
        cardtexttwo="
Her hjælper din diætist dig med at finde en måltidsrytme, der fungerer, og med at få nok protein, næring og væske, selvom du spiser mindre. "
        cardtextthree="
Din diætist følger op én gang om ugen, og du kan dele billeder af dine måltider og skrive i appen, hvis du får spørgsmål undervejs"/>
         <StepByStep variant="three"
        title="Byg vaner, der holder "
        cardtext="Efterhånden som vægten falder, flytter fokus sig mod de vaner og rutiner, der kan hjælpe dig med at vedligeholde dit vægttab, når din dosis ændres, eller din behandling afsluttes. "
        cardtexttwo="
Inden de tre måneder er gået, lægger I sammen en plan for, hvordan du holder fast i dine vaner – og hvis du ønsker det, kan du fortsætte med din diætist."
        />
        </section>
    </article>
  );
}