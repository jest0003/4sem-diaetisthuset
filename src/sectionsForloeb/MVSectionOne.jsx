import "./forloebStyling.css";

export default function MVSectionOne({}) {
	return (
		<article className="mblock grid-1-1">
			<section className="spacing">
				<p className="italic !mb-0">Medicinsk vægttabsforløbet</p>
				<h2>En tryg start på dit vægttab</h2>
				<p>
					Et medicinsk vægttabsforløb kan hjælpe dig med at dæmpe appetitten og gøre det lettere at opnå et
					vægttab. Men et godt behandlingsforløb handler også om at sikre, at du får den rette næring og skaber
					gode kostvaner undervejs.
				</p>

				<p>
					Derfor tilbyder vi et medicinsk vægttabsforløb, hvor du får en online opstartssamtale, blodprøve og
					recept på vægttabsmedicin, hvis du opfylder kriterierne. Undervejs følger vi løbende op på din
					behandling, og du får en standardkostplan, der er tilpasset dig og dine behov under det medicinske
					vægttab.
				</p>
			</section>
			<section className="image-background-blue">
				<img src="/InjectionPens.png" alt="Illustration af en skriveplade med en tjekliste." />
			</section>
		</article>
	);
}
