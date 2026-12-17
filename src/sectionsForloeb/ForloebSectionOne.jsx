import "./forloebStyling.css";

import PrimaryButton from "@/components/buttons/PrimaryBtn";


export default function ForloebSectionOne({
hrefKombi,
hrefMV
}) {
  return (
    <article className="full-width accent-one mb-24">
        
        <section className="spacing">
       
       <section className="grid-1-1 spacing">
        <div className="mb-12 spacing">
            <h1>Vores forløb</h1>
        <p>Diætisthuset tilbyder medicinsk vægttabsforløb, hvor du kan starte et medicinsk vægttab eller indgå i et kombinationsforløb med vores onlineklinik.</p>
        <p>Læs mere her</p>
        <PrimaryButton href={hrefKombi} BtnText="Kombinationsforløb"/>
        <PrimaryButton href={hrefMV} BtnText="Medicinskvægttabs forløb"/>
        </div>
        <div className="flex relative min-h-85">
        <img
        loading="lazy"
        src="/forloebHero.png"
        alt="Illustration af kettlebell, frugter, lommeregner samt vandflaske."
        className="right maxheight-600"/>
        </div>
       </section>
       </section>
    </article>
  );
}