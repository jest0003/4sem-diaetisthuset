import "./cardStyles.css";

export default function BlueAppleCard({
  h3text,
  cardtext,
}) {
  return (
    <section className="blue-apple-card">
      <h3 className="kameron-font font-medium">
        {h3text}
      </h3>
      <p>{cardtext}</p>
    </section>
  );
}
