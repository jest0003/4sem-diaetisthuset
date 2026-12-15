import "./prisStyles.css";

export default function BluePrisCard({
	h3text,
	cardtext1,
	cardtext2,
	cardtext3,
	cardtext4,
	cardtext5,
	description1,
	pris,
	item1,
	item2,
	item3,
	item4,
	item5,
	item6,
	item7,
	item8,
	item9,
}) {
	return (
		<section className="blue-apple-card">
			<h3 className="kameron-font font-medium">{h3text}</h3>
			<div className="!mb-(--space-s)">
				<p>{cardtext1}</p>
				<p className="italic">{description1}</p>
			</div>

			<p>{cardtext2}</p>

			<p>{cardtext3}</p>

			<ul className="list-disc pl-6">
				<li>{item1}</li>
				<li>{item2}</li>
				<li>{item3}</li>
				<li>{item4}</li>
				<li>{item5}</li>
			</ul>

			<p>{cardtext4}</p>

			<ul className="list-disc pl-6">
				{item6 && <li>{item6}</li>}
				{item7 && <li>{item7}</li>}
				{item8 && <li>{item8}</li>}
				{item9 && <li>{item9}</li>}
			</ul>

			<p className="font-bold !mt-(--space-m)">{pris}</p>

			{cardtext5 && (
				<p>
					{cardtext5.split("*").map((text, index) => (
						<span key={index}>
							{index !== 0 && "*"}
							{text.trim()}
							<br />
						</span>
					))}
				</p>
			)}
		</section>
	);
}
