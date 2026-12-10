import ForloebSectionTwo from "@/sectionsForloeb/ForloebSectionTwo";
import KombiSectionTwo from "@/sectionsForloeb/KombiSectionTwo";
import LoopDevider from "@/components/LoopDevider";
import KombiSectionOne from "@/sectionsForloeb/KombiSectionOne";

export default function Home() {
    return (
<main>
    <ForloebSectionTwo />
        <LoopDevider />
        <h2 className="kameron-font">Kombinations forløb</h2>
        <KombiSectionOne />
    <KombiSectionTwo />

    <LoopDevider />
</main>
)
}