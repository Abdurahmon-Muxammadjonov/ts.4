import type { Metadata } from "next";
import { Kaushan_Script, Poppins } from "next/font/google";
import { LandingNav } from "@/components/landing-nav";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"]
});

const kaushan = Kaushan_Script({
  subsets: ["latin"],
  weight: "400"
});

export const metadata: Metadata = {
  title: "Sport News",
  description: "Sports news homepage with nav and hero section"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <main className="mx-auto w-full max-w-[1268px] px-4 pb-10 pt-3 md:px-6 lg:px-8">
          <LandingNav brandClassName={kaushan.className} />
          {children}
        </main>
      </body>
    </html>
  );
}
