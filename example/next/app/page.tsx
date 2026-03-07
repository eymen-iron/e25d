import type { Metadata } from "next";
import Link from "next/link";
import { translate } from "e25d/server";
import { getLang } from "./get-lang";
import Counter from "./components/Counter";
import home from "./locales/home";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = translate(home, lang);
  return {
    title: `${t.metaTitle}`,
    description: `${t.metaDescription}`,
  };
}

export default async function Home() {
  const lang = await getLang();
  const t = translate(home, lang);

  return (
    <main style={{ maxWidth: 600, margin: "4rem auto", padding: "0 2rem", textAlign: "center" }}>
      <h1>{`${t.welcome}`}</h1>
      <p style={{ color: "#888", marginTop: "0.5rem" }}>{`${t.subtitle}`}</p>

      <Counter label={`${t.counter}`} />

      <Link
        href="/about"
        style={{
          display: "inline-block",
          marginTop: "1rem",
        }}
      >
        {`${t.aboutLink}`} &rarr;
      </Link>
    </main>
  );
}
