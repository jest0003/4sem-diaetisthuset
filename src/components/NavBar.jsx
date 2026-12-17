"use client";

import { useState } from "react";

import { FaArrowRightArrowLeft } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";

import "../app/globals.css";

const NavBar = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<header className="m-(--space-s) p-(--space-s) flex items-start">
			<div className="flex flex-col sm:flex-row gap-(--space-m) flex-wrap justify-between mr-(--space-m)">
				<Link href="/">
					<Image src="/Logo.svg" width={226} height={54} loading="lazy" alt="Logo: Diætisthuset" />
				</Link>
				<Link
					className="flex !mt-2 items-center gap-(--space-xs) hover:underline decoration-(--text-primary)"
					href={"https://diaetisthuset.dk/"}
				>
					<p>Skift område</p>
					<FaArrowRightArrowLeft />
				</Link>
			</div>

			<nav className="shrink-0">
				<button
					popoverTarget="mobile-menu"
					onClick={() => setIsOpen(!isOpen)}
					className="cursor-pointer fixed top-6 right-6 z-1000"
				>
					{isOpen ? (
						<Image src="/Close.svg" loading="lazy" width={60} height={60} alt="Luk menu" />
					) : (
						<Image src="/Menu-bg.svg" loading="lazy" width={60} height={60} alt="Åbn menu" />
					)}
				</button>

				<ul
					popover="auto"
					id="mobile-menu"
					className="fixed top-0 right-0 left-auto m-0 h-dvh w-full max-w-[300px]  [&:popover-open]:flex flex-col gap-(--space-s) [&:popover-open]:bg-(--background) p-(--space-m) border-l-2 border-(--accent-three) justify-center"
				>
					<button
						popoverTarget="mobile-menu"
						onClick={() => setIsOpen(!isOpen)}
						className="cursor-pointer absolute top-0 right-0 p-6 z-1000 text-3xl text-(--primary-foreground)"
					>
						{isOpen ? (
							<Image src="/Close.svg" width={60} height={60} alt="Luk menu" />
						) : (
							<Image src="/Menu-bg.svg" width={60} height={60} alt="Åbn menu" />
						)}
					</button>
					<li>
						<Link
							href="/"
							className="hover:underline decoration-(--text-primary) kameron-font text-[length:var(--step-2)] text-(--text-primary)"
						>
							Vægttabsmedicin
						</Link>
					</li>

					<li>
						<Link
							href="/forloeb"
							className="hover:underline decoration-(--text-primary) kameron-font text-[length:var(--step-2)] text-(--text-primary)"
						>
							Forløb
						</Link>
					</li>

					<li>
						<Link
							href="/"
							className="hover:underline decoration-(--text-primary) kameron-font text-[length:var(--step-2)] text-(--text-primary)"
						>
							Pen VS Pille
						</Link>
					</li>

					<li>
						<Link
							href="/"
							className="hover:underline decoration-(--text-primary) kameron-font text-[length:var(--step-2)] text-(--text-primary)"
						>
							Bivirkninger
						</Link>
					</li>

					<li>
						<Link
							href="/pris"
							className="hover:underline decoration-(--text-primary) kameron-font text-[length:var(--step-2)] text-(--text-primary)"
						>
							Pris
						</Link>
					</li>

					<li>
						<Link
							href="/"
							className="hover:underline decoration-(--text-primary) kameron-font text-[length:var(--step-2)] text-(--text-primary)"
						>
							FAQ
						</Link>
					</li>

					<li>
						<Link
							href="/"
							className="hover:underline decoration-(--text-primary) kameron-font text-[length:var(--step-2)] text-(--text-primary)"
						>
							Kontakt os
						</Link>
					</li>
				</ul>
			</nav>
		</header>
	);
};

export default NavBar;
