import "./prisStyles.css";

const PrisSectionTwo = () => {
	return (
		<section className="grid-1-1 mblock">
			<div className="spacing">
				<h3 className="font-bold">Det får du ekstra med en diætist </h3>
				<p>
					Når du vælger et kombinationsforløb frem for et medicinsk forløb alene, får du din egen autoriserede
					kliniske diætist, som følger dig gennem tre måneder. Du får personlig hjælp til at få nok protein og
					næring, finde en måltidsrytme, der fungerer med din appetit, og håndtere kostrelaterede gener under
					behandlingen.
				</p>

				<p>
					Samtidig arbejder I med de vaner og strategier, der kan hjælpe dig med at passe på kroppen og fastholde
					dit vægttab, når behandlingen ændres eller afsluttes.
				</p>
			</div>
			<div className="flex flex-col justify-center items-center">
				<img src="/MilleKliniskDiatist.png" alt="Portræt af Mille Stærh" className="green-background-image" />
				<p className="italic">Mille Stæhr, klinisk diætist.</p>
			</div>
		</section>
	);
};

export default PrisSectionTwo;
