import "./frontpageStyling.css";
import AppleLinkCard from "@/components/cards/AppleLink";

export default function FPSectionFour({

}) {
  return (
   
    <section className="grid-1-1 mblock">
        <div className="spacing-2xl">
            <AppleLinkCard title="Forløb" cardtext="Dyk ned i vores univers og læs om de forskellige forløb vi tilbyder. Du kan også læse om potientielle bivirkninger, pris og generelle spørgsmål." href="/forloeb" />
            <AppleLinkCard imageFirst={false} title="Pen eller Pille?" cardtext="Er du i tvivl om, du skal vælge pen eller pille? Læs om forskellene, og bliv klogere på, hvilken behandlingsform der passer bedst til dig." href="/" />
            
        </div>
      <div className="spacing-2xl">
        <AppleLinkCard title="Priser" cardtext="Få et overblik over priserne på vores forskellige vægttabsforløb, og læs mere om, hvad der er inkluderet i behandlingen." href="/pris"/>
        <AppleLinkCard imageFirst={false} title="Bivirkninger" cardtext="Bliv klogere på de mulige bivirkninger ved medicinsk vægttab, hvad du kan opleve under behandlingen, og hvordan du skal forholde dig." href="/" />
        
         </div> 
    </section>
  );
}