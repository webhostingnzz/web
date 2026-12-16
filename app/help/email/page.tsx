import type { Metadata } from "next";
import Link from "next/link";
import s from "./page.module.css";
import BlogChrome from "../../lib/BlogChrome";
import { GUIDES } from "./guides";

const SITE = "https://webhosting.co.nz";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: "Email setup guides | Webhosting NZ" },
  description:
    "Step-by-step guides for setting up Webhosting NZ business email in Outlook, on your iPhone and in Thunderbird, and for moving your old email across.",
  alternates: { canonical: "/help/email" },
  openGraph: {
    type: "website",
    url: `${SITE}/help/email`,
    siteName: "Webhosting NZ",
    title: "Email setup guides | Webhosting NZ",
    locale: "en_NZ",
  },
};

export default function EmailHelpIndex() {
  return (
    <BlogChrome>
      <main className={s.page}>
        <div className={s.inner}>
          <div className={s.crumb}>
            <Link href="/">Home</Link> / Email help
          </div>
          <h1>Email setup guides</h1>
          <p className={s.lead}>
            Everything you need to start using your Webhosting NZ email address on your computer and phone.
          </p>
          <div className={s.cards}>
            {GUIDES.map((g) => (
              <Link key={g.slug} href={`/help/email/${g.slug}`} className={s.card}>
                <strong>{g.title}</strong>
                {g.short}
              </Link>
            ))}
          </div>
          <div className={s.help}>
            Stuck? <a href="https://my.webhosting.co.nz/submitticket.php">Open a support ticket</a> and we will help you set it up.
          </div>
        </div>
      </main>
    </BlogChrome>
  );
}
