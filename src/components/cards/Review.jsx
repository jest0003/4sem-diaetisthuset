import "./cardStyles.css";

export default function ReviewCard({
  title,
  cardtext,
  user,
  stars = 5,
}) {
  return (
    <section className="review-card">
      
          <div className="review-stars">
        {Array.from({ length: stars }).map((_, index) => (
          <img
            key={index}
            src="/TrustPilotStar.svg"
            alt="Trustpilot-stjerner"
            height={18}
            width={18}
          />
        ))}
      </div>
      <p className="font-semibold">
        {title}
      </p>
      <p className="small-text">{cardtext}</p>
      <p className="small-text italic">{user}, Trustpilot</p>
    </section>
  );
}