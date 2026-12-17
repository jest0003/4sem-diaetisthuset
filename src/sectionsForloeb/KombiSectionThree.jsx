import "./forloebStyling.css";


export default function KombiSectionThree({

}) {
  return (
    <article className="grid-1-1 mblock flex flex-col-reverse">
        <section className="image-background-green">
            <img
            loading="lazy"
    src="/food-plate.png"
    alt="Plate of a vararity of healthy foods."
  />
        </section>
        <section className="spacing">
        <p className="italic !mb-0 !mt-12">Personlig vejledning</p>
        <h2>Hvad hjælper diætisten med?</h2>
        <p>Når du spiser mindre, bliver det ekstra vigtigt, at de måltider, du spiser, indeholder den næring, kroppen har brug for. Din kliniske diætist hjælper dig med at tilpasse kosten til din appetit og dine behov og med at opbygge kostvaner, du kan holde fast i – også når den medicinske behandling ændres eller afsluttes.</p>
        
        </section>
    </article>
  );
}