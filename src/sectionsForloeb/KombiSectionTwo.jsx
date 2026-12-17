import "./forloebStyling.css";


export default function KombiSectionTwo({

}) {
  return (
    <article className="full-width accent-three kombi-section-two">
        
        <section className="spacing">
       
       <section className="grid-1-1">
        <div className="mb-12">
            <h2 className="kameron-font">Sådan foregår det</h2>
        <p>Du starter med en online opstartssamtale om den medicinske behandling og får derefter en separat opstartssamtale med din egen diætist. Herefter følger diætisten dig ugentligt gennem Diætisthusets app med personlig vejledning via video- og tekstbeskeder.</p>
        <p>Passer til dig, der starter på vægttabsmedicin og gerne vil have professionel hjælp til kosten og til at fastholde resultatet</p>
        </div>
        <div className="flex relative min-h-85">
        <img
        loading="lazy"
        src="/MilleRound.png"
        alt="Potræt af Mille, klinisk diætist"
        className="max-height-350 right"/>
        <span className="apple-label" />
        <p className="apple-label-text font-semibold">699 kr. pr. 4. uge, <br/>ekskl. medicin</p>
        </div>
       </section>
       </section>
    </article>
  );
}