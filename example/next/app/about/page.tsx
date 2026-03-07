import type { Metadata } from "next";
import Link from "next/link";
import { translate } from "e25d/server";
import { getLang } from "../get-lang";
import about from "../locales/about";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = translate(about, lang);
  return {
    title: `${t.metaTitle}`,
    description: `${t.metaDescription}`,
  };
}

export default async function About() {
  const lang = await getLang();
  const t = translate(about, lang);

  return (
    <main style={{ maxWidth: 600, margin: "4rem auto", padding: "0 2rem", textAlign: "center" }}>
      <h1>{`${t.title}`}</h1>
      <p style={{ color: "#888", marginTop: "0.5rem" }}>{`${t.description}`}</p>
      <p style={{ fontSize: "1.25rem", marginTop: "1.5rem" }}>
        {t.team({ count: 4 })}
      </p>

      <div style={{ marginTop: "2rem" }}>
        <Link href="/">
          &larr; {`${t.homeLink}`}
        </Link>
      </div>
    </main>
  );
}
