import "./frontpageStyling.css";

export default function FPSectionOne({

}) {
  return (
    <section className="grid-1-1 mblock">
      <div className="spacing mt-xs">
        <h1>Vægttabsmedicin</h1>
        <h2>Få hjælp til dit vægttab med lægefaglig støtte</h2>
        <p>Det kan være en stor beslutning at begynde på vægttabsmedicin. Måske har du allerede prøvet forskellige kostændringer, træningsformer og vægttabsforløb uden at opnå det ønskede resultat. Eller måske oplever du, at sult og appetit gør det svært at fastholde et vægttab.</p>
        <p>Her kan vægttabsmedicin være en mulighed. Hos Diætisthuset hjælper vi dig med et trygt og individuelt tilrettelagt vægttabsforløb, hvor din sundhed er i centrum.</p>
         </div>
         <img 
         src="/MVPillePen.png"
         alt="Illustration af piller i film og en injektions pen"
         className="green-background-image"/> 
    </section>
  );
}