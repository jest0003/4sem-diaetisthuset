import ForloebSectionTwo from "@/sectionsForloeb/ForloebSectionTwo";
import KombiSectionTwo from "@/sectionsForloeb/KombiSectionTwo";
import LoopDevider from "@/components/LoopDevider";
import KombiSectionOne from "@/sectionsForloeb/KombiSectionOne";
import KombiSectionThree from "@/sectionsForloeb/KombiSectionThree";
import KombiSectionFour from "@/sectionsForloeb/KombiSectionFour";
import KombiSectionFive from "@/sectionsForloeb/KombiSectionFive";
import KombiSectionSix from "@/sectionsForloeb/KombiSectionSix";

export default function Home() {
    return (
<main>
    <ForloebSectionTwo />
        <LoopDevider />
        <h2 className="kameron-font">Kombinations forløb</h2>
        <KombiSectionOne />
    <KombiSectionTwo />
        <KombiSectionThree />
        <KombiSectionFour />
        <KombiSectionFive />
        <KombiSectionSix />
    <LoopDevider />
</main>
)
}