import { RxInstagramLogo } from "react-icons/rx";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

import Image from "next/image";

import "../app/globals.css";

const Footer = () => {
	return (
		<footer className="m-(--space-s) p-(--space-s) flex flex-col gap-(--space-m) md:grid md:grid-cols-[auto_1fr] md:gap-x-(--space-l)">
			<div className="order-1 md:col-start-1 md:row-start-1">
				<Image src="/Logo.svg" loading="lazy" width={226} height={54} alt="Logo: Diætisthuset" />
			</div>

			<section className="order-2 flex flex-col md:col-start-1 md:row-start-2">
				<div className="mb-(--space-s)">
					<p>Diætisthuset ApS</p>
					<p>CVR: 44816288</p>
				</div>
				<p>Danneskiold-Samsøes Allé 41</p>
				<p>1434 København K</p>
			</section>

			<a
				href="https://dk.trustpilot.com/review/www.diaetisthuset.dk"
				target="_blank"
				className="order-3 md:col-start-1 md:row-start-3"
			>
				<Image src="/Trustpilot_Logo.svg" loading="lazy" width={164} height={46} alt="Logo: Trustpilot" />
			</a>

			<section className="order-4 flex flex-col gap-(--space-s) md:flex-row md:justify-end md:col-start-2 md:row-start-2 md:row-span-2 md:flex-wrap">
				<div>
					<p className="text-(--accent-three) font-semibold">Generelt</p>
					<p>Om Diætisthuset</p>
					<p>Klinikker</p>
					<p>Ydelser</p>
					<p>Karriere</p>
					<p>FAQ</p>
				</div>

				<div>
					<p className="text-(--accent-three) font-semibold">Vilkår & Privatliv</p>
					<p>Handelsbetingelser</p>
					<p>Persondatapolitik</p>
					<p>Cookies</p>
				</div>

				<div>
					<div className="mb-(--space-s)">
						<p className="text-(--accent-three) font-semibold">Kontakt os</p>
						<p>+45 89 88 83 76</p>
						<p>info@diaetisthuset.dk</p>
					</div>

					<p className="text-(--accent-three) font-semibold">Åbningstider</p>
					<p>Mandag - Fredag</p>
					<p>Kl. 09:00 - 15:30</p>
				</div>
			</section>

			<div className="order-5 flex gap-(--space-s) items-center md:col-start-2 md:row-start-1 md:justify-end">
				<a href="https://www.instagram.com/diaetisthuset/" target="_blank">
					<RxInstagramLogo className="h-[30px] w-[32px] stroke-(--text-primary)" />
				</a>
				<a href="https://www.linkedin.com/company/di%C3%A6tisthuset/posts/" target="_blank">
					<FaLinkedin className="h-[30px] w-[32px] stroke-(--text-primary)" />
				</a>
				<a href="https://www.facebook.com/Diaetisthuset/" target="_blank">
					<FaFacebook className="h-[30px] w-[32px] stroke-(--text-primary)" />
				</a>
			</div>
		</footer>
	);
};

export default Footer;
