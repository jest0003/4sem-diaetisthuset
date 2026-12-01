import Image from "next/image";
import PrimaryButton from "@/components/buttons/PrimaryBtn";

export default function Home() {
  return (
      <main>
        <h1>H1 test TEST</h1>
        <h2>H2 test TEST Montserrat g her er noget mere tekst for at sammenligne fonts</h2>
        <h2 className="kameron-font">H2 test TEST kameron g her er noget mere tekst for at sammenligne fonts</h2>

        <PrimaryButton BtnText="Knap Test" href="/"/>

        <p className="italic">Eyebrow</p>
        <p>Normal brødtekst</p>
        <p className="font-semibold">font-semibold</p>
      </main>
);
}
