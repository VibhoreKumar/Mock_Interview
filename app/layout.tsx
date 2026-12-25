import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";

export const metadata: Metadata = { title: "SpeakUp Mock Interview" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">
        <header className="mx-auto flex max-w-3xl items-center justify-between p-5 font-extrabold">
          SPEAKUP <span className="tag">Frontend demo</span>
        </header>
        <main className="mx-auto max-w-2xl px-5 pb-16">{children}</main>
      </body>
    </html>
  );
}
