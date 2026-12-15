import "./forloebStyling.css";
import BlueAppleButtonCard from "@/components/cards/BlueAppleButtonCard";

export default function KombiSectionFive({

}) {
  return (
    <article className="grid-1-1 mblock">
        <section className="spacing mb-(--space-m)">
            <p className="italic !mb-0">Professionel støtte under behandlingen </p>
            <h2>Har jeg brug for en diætist, når jeg er i medicinsk behandling?</h2>
            <p>Det er ikke et krav at have en diætist, når du er i behandling med vægttabsmedicin, men for mange kan det gøre en stor forskel. Vægttabsmedicinen hjælper med at regulere appetitten, så du spiser mindre, men den ændrer ikke på, hvordan du sammensætter dine måltider, så du får den rigtige næring, eller hvordan du håndterer hverdagen, når sulten kommer tilbage.</p>
            <p>En diætist kan hjælpe dig med at få tilstrækkelig næring, arbejde med dine kostvaner og forberede dig på at vedligeholde dit vægttab, når behandlingen ændres eller afsluttes. 
Har du allerede godt styr på din kost og dine vaner, kan et medicinsk forløb uden diætist sagtens være det rette for dig.</p>
        </section>
        <BlueAppleButtonCard h3text="Det viser forskningen"
        cardtext="I et stort internationalt studie stoppede deltagerne med vægttabsmedicin efter 68 ugers behandling. Et år senere havde de i gennemsnit taget omkring to tredjedele af deres vægttab på igen."
        cardtext2="Det betyder ikke, at medicinen ikke virker. Det viser, at appetitten ofte vender tilbage, når behandlingen stopper – og at det derfor giver mening at arbejde med kost og vaner, mens du stadig er i behandling."
        href="/" BtnText="Læs studiet"/>
    </article>
  );
}