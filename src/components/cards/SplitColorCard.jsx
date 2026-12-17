import "./cardStyles.css";
import SecondaryButton from "../buttons/SecondaryBtn";

export default function SplitCard({
  h3text,
  cardtext,
  subtext,
BtnText,
  href,
  image,
  imageAlt
}) {
  return (
    <article className="flex justify-center">
      <section>
        <section className="split-card-top">
        {image && (
          <img
          loading="lazy"
            src={image}
            alt={imageAlt}
            className="split-card-image"
          />
        )}
        </section>
    <section className="split-card">
      <h3 className="font-medium">
        {h3text}
      </h3>
      <p>{subtext}</p>
      <p>{cardtext}</p>
      <span className="button-right"><SecondaryButton BtnText={BtnText} href={href} /></span>
    </section>
    </section>
    </article>
  );
}