import "./frontpageStyling.css";
import AppleCard from "@/components/cards/AppleCard";

export default function FPSectionTwo({}) {
	return (
		<section className="grid-1-1 mblock">
			<div className="spacing mt-xs !mb-(--space-l)">
				<h2>Hvad er vægttabsmedicin?</h2>
				<p>
					Vægttabsmedicin er receptpligtig medicin, der påvirker kroppens naturlige regulering af appetit og
					mæthed. Medicinen kan blandt andet reducere sultfølelsen, øge mæthedsfornemmelsen og gøre det lettere at
					spise mindre.
				</p>
				<p>
					Mange moderne typer vægttabsmedicin påvirker kroppens naturlige hormoner, som spiller en vigtig rolle i
					reguleringen af appetit, mæthed og blodsukker. Et af de vigtigste hormoner i denne sammenhæng er GLP-1
					(glukagonlignende peptid-1). Ved at påvirke disse hormonsignaler kan vægttabsmedicin hjælpe med at
					regulere appetitten og understøtte et vægttab.
				</p>
			</div>
			<AppleCard
				h3text="Fakta om vægttabsmedicin"
				litextOne="Vægttabsmedicin er receptpligtig og ordineres af en læge"
				litextTwo="Den kan regulere appetitten, øge mæthedsfornemmelsen og reducere sulten "
				litextThree="Flere præparater efterligner kroppens eget mæthedshormon GLP-1"
				litextFour="Kan fås i injektion og pille form"
				litextFive="Medicinen bruges som et lægefagligt redsskab til at opnå vægttab, men skal ikke erstattes sund kost og fysisk aktivitet"
			/>
		</section>
	);
}
