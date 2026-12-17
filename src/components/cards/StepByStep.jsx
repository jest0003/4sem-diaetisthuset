import "./cardStyles.css";

const variants = {
	one: {
		number: "1",
		image: "/Apple.svg",
		imageAlt: "En illustration af et blåt æblet",
	},
	two: {
		number: "2",
		image: "/EatingApple.svg",
		imageAlt: "En illustration af et blåt æblet, hvor der er taget en bid af æblet",
	},
	three: {
		number: "3",
		image: "/EatenApple.svg",
		imageAlt: "En illustration af et spist blåt æble",
	},
};

export default function StepByStep({ variant, title, cardtext, cardtexttwo, cardtextthree }) {
	const selectedVariant = variants[variant];
	return (
		<section className="step-by-step">
			<div className="flex">
				<h2 className="kameron">{selectedVariant.number}</h2>

				<img src={selectedVariant.image} alt={selectedVariant.imageAlt} className="step-by-step-image" />
			</div>
			<p className="font-semibold">{title}</p>
			<p>{cardtext}</p>
			<p>{cardtexttwo}</p>
			<p>{cardtextthree}</p>
		</section>
	);
}
