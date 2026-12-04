import Image from "next/image";
import PrimaryButton from "@/components/buttons/PrimaryBtn";
import SecondaryButton from "@/components/buttons/SecondaryBtn";
import AppleCard from "@/components/cards/AppleCard";
import BlueAppleCard from "@/components/cards/BlueAppleCard";

export default function Home() {
  return (
    <main>
      <h1>H1 test TEST</h1>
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

      <p className="italic">Eyebrow</p>
      <p>Normal brødtekst</p>
      <p className="font-semibold">
        font-semibold
      </p>

      <SecondaryButton
        BtnText="Knap Test"
        href="/"
      />

      <AppleCard
        h3text="Overskrift"
        litextOne="Vægttabsmedicin er receptpligtig og ordineres af en læge"
        litextTwo="Den kan regulere appetitten, øge mæthedsfornemmelsen og reducere sulten"
        litextThree="Flere præparater efterligner kroppens eget mæthedshormon GLP-1"
        litextFour="Kan fås i injektion og pille form"
        litextFive="Medicinen bruges som et lægefagligt redsskab til at opnå vægttab, men skal ikke erstattes sund kost og fysisk aktivitet"
      />
      <BlueAppleCard
        h3text="Overskrift"
        cardtext="Vægttabsmedicin er receptpligtig og ordineres af en læge. Den kan regulere appetitten, øge mæthedsfornemmelsen og reducere sulten. Flere præparater efterligner kroppens eget mæthedshormon GLP-1. Kan fås i injektion og pille form. Medicinen bruges som et lægefagligt redsskab til at opnå vægttab, men skal ikke erstattes sund kost og fysisk aktivitet."
      />
    </main>
  );
}
