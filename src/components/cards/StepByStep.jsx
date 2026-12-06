import "./cardStyles.css";

const variants = {
    one: {
        number: "1",
        image: "/Apple.svg",
        imageAlt: "A grafic drawing of a whole apple",
    },
    two: {
     number: "2",
        image: "/EatingApple.svg",
        imageAlt: "A grafic drawing of an apple with one bite taken out of it",
    },
    three: {
        number: "3",
        image: "/EatenApple.svg",
        imageAlt: "A grafic drawing of an eaten apple",
    },
}

export default function StepByStep({
    variant,
  title,
  cardtext,
  cardtexttwo,
  cardtextthree,
}) {
    const selectedVariant = variants[variant];
  return (
    <section className="step-by-step">
        <div className="flex"><h2 className="kameron">{selectedVariant.number}</h2>
        
          <img
            src={selectedVariant.image}
            alt={selectedVariant.imageAlt}
            className="step-by-step-image"
          />
        </div>
      <p className="font-semibold">
        {title}
      </p>
      <p>{cardtext}</p>
      <p>{cardtexttwo}</p>
      <p>{cardtextthree}</p>
    </section>
  );
}