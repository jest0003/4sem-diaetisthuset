import "./frontpageStyling.css";
import PrimaryButton from "@/components/buttons/PrimaryBtn";

export default function SideEffects({

}) {
  return (
    <section className="full-width accent-one-bg">
      <section>
        <div className="grid-1-1">
      <div className="spacing">
        <h2>Bivirkninger ved vægttabsmedicin</h2>
        <p>Det er helt naturligt at være opmærksom på mulige bivirkninger, når du overvejer at begynde på vægttabsmedicin.</p>
        <p>Som med al anden receptpligtig medicin kan der være bivirkninger og risici forbundet med behandlingen. Hvilke bivirkninger du kan opleve, afhænger blandt andet af det konkrete præparat, dosis og din individuelle reaktion på medicinen.</p>
      <PrimaryButton BtnText="Læs mere" href="/" />
      </div>

      <img 
      src="/birvirkninger.png"
      alt="Illustatuioin af dame med hovedpine"
      className="max-h-headache"
      />
      
      </div>

         </section>
    </section>
  );
}