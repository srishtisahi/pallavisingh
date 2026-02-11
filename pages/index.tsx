import Head from "next/head";
import { Letter } from "@/components/Letter";

export default function Home() {
  return (
    <>
      <Head>
        <title>A Letter to Mrs. Pallavi Singh Jouhal</title>
        <meta name="description" content="A digital birthday card." />
      </Head>
      <main className="min-h-screen py-10 px-4 parchment flex items-center justify-center">
        <Letter />
      </main>
    </>
  );
}
