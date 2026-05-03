import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub Red Flag Scanner | Spot Fake Devs Before You Hire",
  description: "Analyze candidate GitHub profiles for copied code, fake commits, and suspicious contribution patterns. Built for technical recruiters and engineering managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="61840572-f50d-46ae-85e2-4b2b4859364c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
