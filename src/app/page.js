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
      <FPSectionSix href="/forloeb"/>
      <FPSectionSeven />

    </main>
  );
}
