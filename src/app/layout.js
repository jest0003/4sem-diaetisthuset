import { Kameron, Montserrat } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

const kameron = Kameron({
	variable: "--font-kameron",
	subsets: ["latin"],
});

const montserrat = Montserrat({
	variable: "--font-montserrat",
	subsets: ["latin"],
});

export const metadata = {
	title: "Diætisthuset",
	description: "Medicinsk vægttab",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className={`${montserrat.variable} ${kameron.variable} h-full antialiased`}>
			<body className="min-h-full">
				{children}
				<Footer />
			</body>
		</html>
	);
}
