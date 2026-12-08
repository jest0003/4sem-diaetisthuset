import "./cardStyles.css";

export default function SimpleCardL({
  h3text,
  cardtext,
  cardtexttwo
}) {
  return (
    <section className="simple-card-l">
      <h3 className="kameron font-medium">
        {h3text}
      </h3>
      <p>{cardtext}</p>
      <p>{cardtexttwo}</p>
    </section>
  );
}