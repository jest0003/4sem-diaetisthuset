import "./forloebStyling.css";
import SimpleCardS from "@/components/cards/SimpleS";

export default function KombiSectionOne({}) {
	return (
		<article className="grid-1-1 mblock">
			<section>
				<section className="spacing">
					<p className="italic !mb-0">Kombinationsforløbet</p>
					<h2>Få hjælp til vægttabet - og støtte til at holde fast </h2>
					<p>
						Vægttabsmedicin kan dæmpe appetitten og hjælpe dig med at spise mindre. Men medicinen lærer dig ikke,
						hvordan du får den rette næring, sammensætter dine måltider eller skaber gode vaner, der kan hjælpe
						dig med at fastholde dit vægttab, når den medicinske behandling justeres eller afsluttes. 
					</p>
					<p>
						Derfor har vi sammensat ét forløb, hvor du får både medicinsk vægttabsbehandling og personlig
						vejledning fra din egen autoriserede kliniske diætist, så du kan opbygge nye kostvaner, der støtter
						dit vægttab på sigt.  
					</p>
				</section>
			</section>
			<section className="step-wrapper">
				<img src="/LoopyLine.svg" alt="Illustration af en bølget linje" className="step-line" />
				<section className="grid-1fr-1fr">
					<SimpleCardS
						className="!z-<1>"
						fattext="Hvad får du"
						cardtext="Medicinsk vægttabsbehandling kombineret med et digitalt diætistforløb"
					/>
					<span className="hidden-area"> </span>
					<span className="hidden-area"> </span>
					<SimpleCardS
						fattext="Hvem vejleder dig"
						cardtext="Autoriserede kliniske diætister med faglig viden om kost, ernæring og vægttab"
					/>
					<SimpleCardS
						fattext="Varighed"
						cardtext="Diætistforløbet varer tre måneder og overgår herefter til et løbende abonnement. Den medicinske behandling kan vare længere"
					/>
					<span className="hidden-area"> </span>
				</section>
			</section>
		</article>
	);
}
