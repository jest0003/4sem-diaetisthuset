import ForloebSectionTwo from "@/sectionsForloeb/ForloebSectionTwo";
import KombiSectionTwo from "@/sectionsForloeb/KombiSectionTwo";
import LoopDevider from "@/components/LoopDevider";
import KombiSectionOne from "@/sectionsForloeb/KombiSectionOne";
import KombiSectionThree from "@/sectionsForloeb/KombiSectionThree";

export default function Home() {
    return (
<main>
    <ForloebSectionTwo />
        <LoopDevider />
        <h2 className="kameron-font">Kombinations forløb</h2>
        <KombiSectionOne />
    <KombiSectionTwo />
        <KombiSectionThree />
    <LoopDevider />
</main>
)
}