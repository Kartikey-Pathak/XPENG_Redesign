import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "XPENG UAE | Pure Electric Grand Touring",
  description:
    "Discover the XPENG X9, P7+, G9, and G6 in the UAE. Sculpted electric performance, bespoke 3D configuration, and private showroom experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakarta.variable} antialiased`}
    >
      <body className="bg-[#0c0d0f] text-white font-sans selection:bg-[#b89b5e] selection:text-black overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
