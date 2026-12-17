import SideEffects from "@/sectionsFrontpage/sideeffects";
import FPSectionTwo from "@/sectionsFrontpage/FPSectionTwo";
import FPSectionOne from "@/sectionsFrontpage/FPSectionOne";
import FPSectionThree from "@/sectionsFrontpage/FPSectionThree";
import FPSectionSeven from "@/sectionsFrontpage/FPSectionSeven";
import FPSectionFour from "@/sectionsFrontpage/FPSectionFour";
import FPSectionSix from "@/sectionsFrontpage/FPSectionSix";

export const metadata = {
	title: "Medicinsk vægttab | Diætisthuset",
	description: "Læs om vores medicinsk vægttabsforløb",
};

export default function Home() {
	return (
		<main>
			<FPSectionOne />
			<FPSectionTwo />
			<FPSectionThree />
			<FPSectionFour />
			<SideEffects />
			<FPSectionSix href="/forloeb" />
			<FPSectionSeven />
		</main>
	);
}
