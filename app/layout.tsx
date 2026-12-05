import type { Metadata } from "next";
import { inter, jetbrains } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Anushri Mukhopadhyay · ENT Specialist in Old Goa · Jagvani Health & Wellness Clinic",
  description:
    "ENT, vertigo & balance care in Old Goa. Dr. Anushri Mukhopadhyay (MBBS, MS ENT, DNB), 20+ years of experience. Nasal & throat endoscopy, ear, sinus, throat and children's ENT. English, Hindi, Bengali, Sanskrit. Consultation ₹500–₹700.",
  metadataBase: new URL("https://jagvaniclinic.in"),
  openGraph: {
    title: "Jagvani Health & Wellness Clinic · ENT Specialist in Old Goa",
    description:
      "Dr. Anushri Mukhopadhyay, MBBS, MS (ENT), DNB. 20+ years in medicine. ENT, vertigo, balance and holistic wellbeing at Kadamba Plateau, Old Goa.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased text-ink-800">
        {children}
      </body>
    </html>
  );
}
