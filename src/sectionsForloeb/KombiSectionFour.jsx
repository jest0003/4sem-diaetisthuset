import "./forloebStyling.css";
import AppleCard from "@/components/cards/AppleCard";

export default function KombiSectionFour({

}) {
  return (
    <article className="grid-1-1 mblock ">
        <AppleCard h3text="Kost og ernæring under behandlingen" boldBeforeColon="true" litextOne="Protein og muskelmasse: Lær at sammensætte måltider med nok protein, så du bedre kan bevare din muskelmasse under vægttabet."
        litextTwo="Måltidsrytme og apetit: Find en rytme, hvor du får spist regelmæssigt og tilstrækkeligt, også på dage hvor sulten næsten ikke melder sig."
        litextThree="Næringsrig mad: Få idéer til måltider, der giver kroppen vitaminer, mineraler og væske, selvom portionerne er mindre"
        litextFour="Fordøjelse og velvære: Få kostråd, hvis du oplever kvalme, forstoppelse eller andre gener fra maven. "/>
        <AppleCard h3text="Kostvaner, der holder på sigt" boldBeforeColon="true" litextOne="Forstå dine vaner: Bliv klogere på dine spisemønstre, og hvad der påvirker dine valg i hverdagen"
        litextTwo="Skab realistiske rutiner: Arbejd med små, overskuelige ændringer, der passer ind i dit liv og er til at holde fast i."
        litextThree="Find balancen: Bliv tryg i sociale situationer, ved familiemåltider og i perioder, hvor appetitten ændrer sig."
        litextFour="Kom videre efter tilbagefald: Få redskaber til at finde tilbage til dine gode vaner – uden dårlig samvittighed – når hverdagen ikke går som planlagt."/>
    </article>
  );
}