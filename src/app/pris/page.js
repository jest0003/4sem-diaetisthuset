import PrisSectionOne from "@/components/sectionsPris/PrisSectionOne";
import PrisSectionTwo from "@/components/sectionsPris/PrisSectionTwo";
import BluePrisCard from "@/components/sectionsPris/BluePrisCard";

export const metadata = {
	title: "Priser | Diætisthuset medicinsk vægttab",
	description: "Læs om vores forskellige forløb vedr. medicinsk vægttab",
};

export default function Home() {
	return (
		<main>
			<PrisSectionOne />
			<section className="my-(--space-xl)">
				<p className="italic">Pris</p>
				<h3>Hvad koster et forløb?</h3>
				<p className="max-w-[500px]">
					Hos Diætisthuset kan du vælge mellem et almindeligt medicinsk vægttabsforløb og et kombinationsforløb med
					personlig diætistvejledning.
				</p>
				<div className="flex flex-wrap sm:flex-nowrap justify-center gap-(--space-s) my-(--space-l)">
					<BluePrisCard
						h3text="Medicinsk vægttabsforløb"
						cardtext1="Medicinsk vægttabsforløb"
						cardtext2="Medicinsk vægttab"
						item1="Online opstartssamtale"
						item2="Blodprøve"
						item3="Recept på vægttabsmedicin"
						item4="Løbende evaluering"
						item5="Standard kostplan til dig i behandling med vægttabsmedicin"
						pris="295 kr. pr. 4. uge*"
						cardtext5="*Prisen er ekskl. medicin. *Opsigelsesvarsel: løbende periode + 28 dage. "
					/>

					<BluePrisCard
						h3text="Kombinationsforløb"
						cardtext1="Medicinsk vægttab + Diætistforløb"
						description1="Medicinsk vægttab og digitalt diætistforløb i én pakke."
						cardtext3="Medicinsk vægttab"
						item1="Online opstartssamtale"
						item2="Blodprøve"
						item3="Recept på vægttabsmedicin"
						item4="Løbende evaluering"
						item5="Standard kostplan til dig i behandling med vægttabsmedicin"
						cardtext4="Digitalt diætistforløb (3 måneder)"
						item6="Opstartskonsultation på video med din diætist (45 min.)"
						item7="11 ugentlige opfølgninger via video- og tekstbeskeder"
						item8="Personlig kostvejledning og hjælp til vaneændring"
						item9="Mulighed for at skrive til din diætist undervejs i forløbet"
						pris="699 kr. pr. 4. uge*"
						cardtext5="*Prisen er ekskl. medicin. *Der er 3 måneders binding på det digitale diætistforløb. Herefter fortsætter det automatisk som abonnement til 295 kr. pr. 4. uge, indtil du opsiger det. *Opsigelsesvarsel: løbende periode + 28 dage. *Den medicinske behandling kan have en anden varighed end diætistforløbet"
					/>
				</div>
			</section>
			<PrisSectionTwo />
		</main>
	);
}
