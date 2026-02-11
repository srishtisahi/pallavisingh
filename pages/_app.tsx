import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Pinyon_Script, IM_Fell_English } from "next/font/google";

const pinyon = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pinyon",
});

const imFell = IM_Fell_English({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-im-fell",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${pinyon.variable} ${imFell.variable} font-serif antialiased`}>
      <Component {...pageProps} />
    </div>
  );
}
