import "./cardStyles.css";

export default function AppleLinkCard({
  title,
  cardtext,
  href,
  imageFirst = true,
}) {
    const apple = (
    <span className="apple-icon" aria-hidden="true" />
  );

  const text = (
    <div>
      <p className="font-semibold">{title}</p>
      <p>{cardtext}</p>
    </div>
  );

  return (
    <a href={href} className="apple-link-card flex">
      {imageFirst ? (
        <>
          {apple}
          {text}
        </>
      ) : (
        <>
          {text}
          {apple}
        </>
      )}
    </a>
  );
}