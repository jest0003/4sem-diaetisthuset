import "./cardStyles.css";
import SecondaryButton from "../buttons/SecondaryBtn";

export default function BlueAppleButtonCard({
  h3text,
  cardtext,
  BtnText,
  href,
}) {
  return (
    <section className="blue-apple-button-card">
      <h3 className="kameron-font font-medium">
        {h3text}
      </h3>
      <p>{cardtext}</p>
      <span className="button-right"><SecondaryButton BtnText={BtnText} href={href} /></span>
    </section>
  );
}