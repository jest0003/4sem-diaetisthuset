import "./forloebStyling.css";
import ReviewCard from "@/components/cards/Review";

export default function TrustPilot({
}) {
  return (
    <article className="full-width accent-two">
        
        <section className="mblock">
       
       <section className="flex justify-center mb-8">
        <h2 className="kameron-font">Det siger vores klienter</h2>
        </section>
        <section>
        <div className="review-carousel">
        <ReviewCard title="Vægttab 17 kg – uden besvær."
        stars="5"
        cardtext="Er så glad og tilfreds. Vægttab på 17 kg på 8 måneder. Ingen bivirkninger, kun at jeg ikke tænker på mad hele tiden og er ikke sulten."
        user="Hanne"/>
        <ReviewCard title="Mine varmeste anbefalinger."
        stars="5"
        cardtext="Har nu tabt 22 kg og aldrig været gladere. Et liv med konstante kure og nederlag er slut. Endolet har givet mig madro."
        user="Caroline Bjerring"/>
        <ReviewCard title="Anbefales varmt."
        stars="4"
        cardtext="Jeg har fulgt et individuelt forløb hos Jane Agergaard med stort udbytte. Jeg blev ikke bare klogere på mad men også på mig."
        user="Louise Juhl Dalsgaard"/>
        <ReviewCard title="Den bedste gave til mig selv."
        stars="5"
        cardtext="Jeg har smidt 20 kg på 8 mdr. Vil helt klart anbefale dette til ALLE jeg kender, og ikke kender som godt kunne tænke sig at tabe sig."
        user="Linda Toustrup Dyhm"/>
        </div>
        </section>
       </section>
    </article>
  );
}