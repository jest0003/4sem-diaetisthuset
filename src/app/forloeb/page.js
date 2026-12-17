import ForloebSectionTwo from "@/sectionsForloeb/ForloebSectionTwo";
import KombiSectionTwo from "@/sectionsForloeb/KombiSectionTwo";
import LoopDevider from "@/components/LoopDevider";
import KombiSectionOne from "@/sectionsForloeb/KombiSectionOne";
import KombiSectionThree from "@/sectionsForloeb/KombiSectionThree";
import KombiSectionFour from "@/sectionsForloeb/KombiSectionFour";
import KombiSectionFive from "@/sectionsForloeb/KombiSectionFive";
import KombiSectionSix from "@/sectionsForloeb/KombiSectionSix";
import KombiSectionEight from "@/sectionsForloeb/KombiSectionEight";
import KombiSectionNine from "@/sectionsForloeb/KombiSectionNine";
import MVSectionOne from "@/sectionsForloeb/MVSectionOne";
import ForloebSectionOne from "@/sectionsForloeb/ForloebSectionOne";
import TrustPilot from "@/sectionsForloeb/TrustPilot";

export const metadata = {
	title: "Forløb | Diætisthuset medicinsk vægttab",
	description: "Læs om vores priser vedr. medicinsk vægttabsforløb",
};

export default function Home() {
	return (
		<main>
			<ForloebSectionOne hrefKombi="#kombi" hrefMV="#medicinsk" />
			<ForloebSectionTwo hrefKombi="#kombi" hrefMV="#medicinsk" />
			<LoopDevider />
			<h2 id="kombi" className="kameron-font">
				Kombinations forløb
			</h2>
			<KombiSectionOne />
			<KombiSectionTwo />
			<KombiSectionThree />
			<KombiSectionFour />
			<KombiSectionFive />
			<KombiSectionSix />
			<TrustPilot />
			<KombiSectionEight />
			<KombiSectionNine />
			<LoopDevider />
			<h2 id="medicinsk" className="kameron-font">
				Medicinskvægttabs forløb
			</h2>
			<MVSectionOne />
		</main>
	);
}
