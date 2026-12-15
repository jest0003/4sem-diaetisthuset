import Image from "next/image";

const PrisSectionOne = () => {
	return (
		<section className="full-width relative">
			<div className="absolute bottom-0 left-0 w-full h-[35%] md:h-[30%] bg-(--accent-one)" />

			<div className="relative z-10">
				<div className="grid grid-cols-1 md:grid-cols-2">
					<div className="p-(--space-m) md:p-(--space-l)">
						<h1>Priser over de forskellige forløb</h1>
						<p>
							Her kan du få et overblik over vores priser på medicinsk vægttab og de forskellige
							behandlingsforløb. Har du spørgsmål til priserne eller brug for hjælp til at finde det rette
							forløb, er du altid velkommen til at kontakte os.
						</p>
					</div>

					<div className="flex justify-center items-center">
						<Image
							src="/apple-price.svg"
							width={517}
							height={493}
							alt="Illustration af et æble med et prisskilt"
							className="w-[75%] md:w-full max-w-[450px]"
						/>
					</div>
				</div>
			</div>
		</section>
	);
};

export default PrisSectionOne;
