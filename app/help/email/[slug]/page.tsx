import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import s from "../page.module.css";
import BlogChrome from "../../../lib/BlogChrome";
import { GUIDES, SETTINGS, getGuide } from "../guides";

const SITE = "https://webhosting.co.nz";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  const title = `${g.title} | Webhosting NZ`;
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description: g.short,
    alternates: { canonical: `/help/email/${g.slug}` },
    openGraph: { type: "article", url: `${SITE}/help/email/${g.slug}`, siteName: "Webhosting NZ", title, description: g.short, locale: "en_NZ" },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: g.title,
    description: g.short,
    step: g.steps.map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })),
  };

  return (
    <BlogChrome>
      <main className={s.page}>
        <div className={s.inner}>
          <div className={s.crumb}>
            <Link href="/">Home</Link> / <Link href="/help/email">Email help</Link> / {g.title}
          </div>
          <h1>{g.title}</h1>
          <p className={s.lead}>{g.intro}</p>

          {g.showSettings && (
            <>
              <h2>Your server settings</h2>
              <table className={s.table}>
                <tbody>
                  <tr><th>Username</th><td>Your full email address</td></tr>
                  <tr><th>Password</th><td>Your mailbox password</td></tr>
                  <tr><th>Incoming server (IMAP)</th><td>{SETTINGS.imapHost}</td></tr>
                  <tr><th>Incoming port and security</th><td>{SETTINGS.imapPort}, {SETTINGS.imapSecurity}</td></tr>
                  <tr><th>Outgoing server (SMTP)</th><td>{SETTINGS.smtpHost}</td></tr>
                  <tr><th>Outgoing port and security</th><td>{SETTINGS.smtpPort}, {SETTINGS.smtpSecurity}</td></tr>
                </tbody>
              </table>
            </>
          )}

          <h2>Steps</h2>
          <ol className={s.steps}>
            {g.steps.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>

          <h2>Good to know</h2>
          <ul className={s.tips}>
            {g.tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>

          <div className={s.help}>
            Still stuck? <a href="https://my.webhosting.co.nz/submitticket.php">Open a support ticket</a> and we will sort it out with you.
          </div>
          <Link href="/help/email" className={s.back}>&larr; All email guides</Link>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </div>
      </main>
    </BlogChrome>
  );
}
