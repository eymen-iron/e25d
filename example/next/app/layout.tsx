import { getLang } from "./get-lang";
import LangSwitcher from "./components/LangSwitcher";
import "./globals.css";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getLang();

  return (
    <html lang={lang}>
      <body>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1rem 2rem",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>e25d demo</span>
          <LangSwitcher lang={lang} />
        </header>
        {children}
      </body>
    </html>
  );
}
