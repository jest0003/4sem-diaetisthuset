import "./cardStyles.css";

export default function SimpleCardS({
  fattext,
  cardtext,
}) {
  return (
    <section className="simple-card-s">
      <p className="font-semibold">
        {fattext}
      </p>
      <p>{cardtext}</p>
    </section>
  );
}