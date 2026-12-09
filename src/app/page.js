import Image from "next/image";
import PrimaryButton from "@/components/buttons/PrimaryBtn";
import SecondaryButton from "@/components/buttons/SecondaryBtn";
import AppleCard from "@/components/cards/AppleCard";
import BlueAppleCard from "@/components/cards/BlueAppleCard";
import BlueAppleButtonCard from "@/components/cards/BlueAppleButtonCard";
import SplitCard from "@/components/cards/SplitColorCard";
import SimpelCardS from "@/components/cards/SimpleS"
import SimpleCardL from "@/components/cards/SimpleL";
import StepByStep from "@/components/cards/StepByStep";
import BMICalculator from "@/components/BMIcalculator/BMIcalculator";
import ReviewCard from "@/components/cards/Review";
import AppleLinkCard from "@/components/cards/AppleLink";
import SideEffects from "@/sectionsFrontpage/sideeffects";
import FPSectionTwo from "@/sectionsFrontpage/FPSectionTwo";
import FPSectionOne from "@/sectionsFrontpage/FPSectionOne";
import FPSectionThree from "@/sectionsFrontpage/FPSectionThree";
import FPSectionSeven from "@/sectionsFrontpage/FPSectionSeven";
import FPSectionFour from "@/sectionsFrontpage/FPSectionFour";
import FPSectionSix from "@/sectionsFrontpage/FPSectionSix";

export default function Home() {
  return (
    <main>
      <h2>
        H2 test TEST Montserrat g her er noget
        mere tekst for at sammenligne fonts
      </h2>
      <h2 className="kameron-font">
        H2 test TEST kameron g her er noget mere
        tekst for at sammenligne fonts
      </h2>

      <PrimaryButton
        BtnText="Knap Test"
        href="/"
      />
      
      <FPSectionOne />
      <FPSectionTwo/>
      <FPSectionThree />
      <FPSectionFour />
      <SideEffects />
      <FPSectionSix />
      <FPSectionSeven />

      <p className="italic">Eyebrow</p>
      <p>Normal brødtekst</p>
      <p className="font-semibold">
        font-semibold
      </p>

      <SecondaryButton
        BtnText="Knap Test"
        href="/"
      />

      <ReviewCard title="Vægttab 17 kg - uden besvær" stars="3" cardtext="Er så glad og tilfreds. Vægttab på 17 kg på 8 måneder. Ingen bivirkninger, kun at jeg ikke tænker på mad hele tiden og er ikke sulten." user="Hanne"/>
      <StepByStep title="Titel" variant="one" cardtext="Flere præparater efterligner kroppens eget mæthedshormon GLP-1 Flere præparater efterligner kroppens eget mæthedshormon GLP-1 Flere præparater efterligner kroppens eget mæthedshormon GLP-1" />
      <AppleLinkCard href="/" title="Forløb" cardtext="Dyk ned i vores univers og læs om de forskellige forløb vi tilbyder. Du kan også læse om potientielle bivirkninger, pris og generelle spørgsmål."/>
      <AppleLinkCard href="/" imageFirst={false} title="Forløb" cardtext="Dyk ned i vores univers og læs om de forskellige forløb vi tilbyder. Du kan også læse om potientielle bivirkninger, pris og generelle spørgsmål."/>
      <SimpelCardS fattext="Overskrift" cardtext="Medicinsk vægttabsbehandling kombineret med et digitalt diætistforløb" />

      <SimpleCardL h3text="Pille hver dag" cardtext="Pillen er et godt alternativ, hvis tanken om nåle fylder meget for dig. Den skal tages på tom mave efter mindst 8 timers faste med en lille slurk vand. Derefter skal du vente mindst 30 minutter med morgenmad, kaffe og anden medicin."
      cardtexttwo="Hvis du glemmer en dosis, springer du den over og fortsætter som normalt dagen efter. Du må ikke tage en dobbeltdosis, og har du glemt pillen flere dage i træk, skal du kontakte din behandlingsansvarlige sundhedsperson." />

      <AppleCard
        h3text="Overskrift"
        litextOne="Vægttabsmedicin er receptpligtig og ordineres af en læge"
        litextTwo="Den kan regulere appetitten, øge mæthedsfornemmelsen og reducere sulten"
        litextThree="Flere præparater efterligner kroppens eget mæthedshormon GLP-1"
        litextFour="Kan fås i injektion og pille form"
        litextFive="Medicinen bruges som et lægefagligt redsskab til at opnå vægttab, men skal ikke erstattes sund kost og fysisk aktivitet"
      />
      <BlueAppleButtonCard h3text="Studie omkring et eller andet" cardtext="I et stort internationalt studie stoppede deltagerne med vægttabsmedicin efter 68 ugers behandling. Et år senere havde de i gennemsnit taget omkring to tredjedele af deres vægttab på igen.
Det betyder ikke, at medicinen ikke virker. Det viser, at appetitten ofte vender tilbage, når behandlingen stopper – og at det derfor giver mening at arbejde med kost og vaner, mens du stadig er i behandling.
" BtnText="Læs studiet" href="/"/>

<SplitCard h3text="Kombinationsforløb" subtext="Medicinsk vægttab + Diætiskforløb" cardtext="Kombinationsforløbet hos Diætisthuset består af et medicinsk vægttabsforløb og et digitalt diætistforløb på tre måneder, som kører sideløbende. Du får din egen autoriserede kliniske diætist, som hjælper dig med kost, måltidsrytme og vaner, mens du er i medicinsk behandling."
BtnText="Læs mere" href="/"
image="/kombiPic.png"
  imageAlt="Illustration af en terlerken med sund mad samt injektioner"/>

      <BlueAppleCard
        h3text="Overskrift"
        cardtext="Vægttabsmedicin er receptpligtig og ordineres af en læge. Den kan regulere appetitten, øge mæthedsfornemmelsen og reducere sulten. Flere præparater efterligner kroppens eget mæthedshormon GLP-1. Kan fås i injektion og pille form. Medicinen bruges som et lægefagligt redsskab til at opnå vægttab, men skal ikke erstattes sund kost og fysisk aktivitet."
      />

      <BMICalculator />
    </main>
  );
}
