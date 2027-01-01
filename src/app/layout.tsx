import { getTr } from "@/lib/i18n/server";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";
import { LOCALES, LOCALE_INFO, localizeHref } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/server";
import { getMessages } from "@/lib/i18n/messages";
import { LocaleProvider } from "@/lib/i18n/client";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import ChatLauncher from "@/components/chat/ChatLauncher";
import WebMcpTools from "@/components/WebMcpTools";
import CookieBanner from "@/components/CookieBanner";
import { isGatedPath } from "@/lib/gating";
import GateTrim from "@/components/ui/GateTrim";
import TableEnhancer from "@/components/ui/TableEnhancer";
import ContrastGuard from "@/components/ui/ContrastGuard";
import PageToc from "@/components/ui/PageToc";
import BannerManager from "@/components/ui/BannerManager";
import DiwaliGreeting from "@/components/ui/DiwaliGreeting";
import NewYearBanner from "@/components/ui/NewYearBanner";
import DiwaliSplash from "@/components/ui/DiwaliSplash";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  const ogLocale = { de: "de_CH", fr: "fr_CH", it: "it_CH", rm: "rm_CH" }[tr.locale as string] ?? (tr.locale === "en" ? "en_CH" : `${tr.locale}_IN`);
  return {
  metadataBase: new URL("https://www.indiaspora.ch"),
  title: {
    default: tr("Indiaspora: Indian Community in Switzerland, 14 Languages"),
    template: "%s | Indiaspora",
  },
  description: tr("Indians in Switzerland, in 14 languages: Indian restaurants and shops in Zurich, Bern, Basel and Geneva, events, temples, and permit and passport guides."),
  keywords: [
    "Indians in Switzerland",
    "Swiss Indian community",
    "Indian expats Switzerland",
    "Indian restaurants Zurich",
    "Indian associations Switzerland",
    "Diwali Switzerland",
    "Indian community Zurich",
    "NRI Switzerland",
    "Indian Switzerland",
    "Indien Suisse",
    "communauté indienne Suisse",
    "Swiss Indian portal",
    "Indian community hub Switzerland",
  ],
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Indiaspora: Indian Community in Switzerland, 14 Languages"),
    description: tr("Indians in Switzerland, in 14 languages: Indian restaurants and shops in Zurich, Bern, Basel and Geneva, events, temples, and permit and passport guides."),
    type: "website",
    locale: ogLocale,
    siteName: "Indiaspora",
    url: "https://www.indiaspora.ch",
  },
  twitter: { images: ["/twitter-image.jpg"],
    card: "summary_large_image",
    title: tr("Indiaspora: Indian Community in Switzerland, 14 Languages"),
    description: tr("Indians in Switzerland, in 14 languages: Indian restaurants and shops in Zurich, Bern, Basel and Geneva, events, temples, and permit and passport guides."),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  };
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.indiaspora.ch/#organization",
  "name": "Indiaspora",
  "alternateName": ["Indiaspora.ch", "Swiss Indiaspora", "Indiaspora Community Hub"],
  "url": "https://www.indiaspora.ch",
  "logo": "https://www.indiaspora.ch/logo.png",
  "description": "The community hub for Indians living in Switzerland. Indian community hub covering restaurants, events, temples, associations, business networking, and living guides.",
  "disambiguatingDescription": "The Swiss website indiaspora.ch for Indians living in Switzerland, based in Zurich.",
  "knowsAbout": ["Indian community in Switzerland", "Swiss residence permits for Indian nationals", "Indian passport and OCI services in Switzerland", "Indian restaurants and grocery stores in Switzerland", "Indian festivals and events in Switzerland", "Hindu temples and gurdwaras in Switzerland"],
  "foundingLocation": { "@type": "Place", "name": "Switzerland" },
  "areaServed": { "@type": "Country", "name": "Switzerland" },
  "email": "hello@indiaspora.ch",
  "address": { "@type": "PostalAddress", "addressLocality": "Zurich", "addressRegion": "ZH", "addressCountry": "CH" },
  "contactPoint": [{ "@type": "ContactPoint", "contactType": "customer support", "email": "hello@indiaspora.ch", "url": "https://www.indiaspora.ch/contact", "availableLanguage": ["en", "de", "fr", "hi"] }],
  "sameAs": ["https://www.linkedin.com/company/swiss-indiaspora/", "https://www.instagram.com/indiaspora.ch"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.indiaspora.ch/#website",
  "publisher": { "@id": "https://www.indiaspora.ch/#organization" },
  "name": "Indiaspora",
  "url": "https://www.indiaspora.ch",
  "description": "The community hub for Indians in Switzerland in 14 languages: restaurants, grocery shops, events, temples, associations and living guides.",
  "inLanguage": ["en", "de", "fr", "it", "rm", "hi", "ta", "te", "ml", "bn", "gu", "mr", "kn", "pa"],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages(locale);
  const tr = await getTr();
  const rawPath = (await headers()).get("x-pathname") ?? "/";
  const basePath = locale === "en" ? rawPath : rawPath.replace(new RegExp(`^/${locale}(?=/|$)`), "") || "/";
  const font = LOCALE_INFO[locale].font;
  const hdrs = await headers();
  const gated = isGatedPath(basePath) && hdrs.get("x-signed-in") !== "1" && process.env.I18N_EXTRACT !== "1";
  const loginHref = localizeHref("/login", locale) + "?redirect=" + encodeURIComponent(rawPath);
  const paywallSchema = gated ? { "@context": "https://schema.org", "@type": "WebPage", isAccessibleForFree: false, hasPart: { "@type": "WebPageElement", isAccessibleForFree: false, cssSelector: ".mg-locked" } } : null;
  return (
    <html lang={LOCALE_INFO[locale].hreflang} className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        {font && <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${font}:wght@400;600;700&display=swap`} />}
        {/* hreflang alternates come from each page's metadata (seoAlternates) */}
        {/* In-app mode for the Android app's web views: ?app=1 (kept for the session) or an "IndiasporaApp" user agent hides site chrome */}
        <script dangerouslySetInnerHTML={{ __html: `try{var q=new URLSearchParams(location.search);if(q.get('app')==='1')sessionStorage.setItem('appMode','1');if(q.get('app')==='0')sessionStorage.removeItem('appMode');if(sessionStorage.getItem('appMode')==='1'||/IndiasporaApp/.test(navigator.userAgent))document.documentElement.classList.add('app-mode')}catch(e){}` }} />
        {/* Apply the saved theme before first paint (same key/attribute the Navbar uses) to avoid a flash of the wrong theme */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('is-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body className={`min-h-full flex flex-col${font ? " i18n-script" : ""}`} style={{ background: "var(--bg)", color: "var(--text)", ...(font ? { ["--script-font" as string]: `'${font.replace(/\+/g, " ")}'` } : {}) }}>
        <LocaleProvider locale={locale} messages={messages}>
        <a href="#main-content" className="skip-link">{tr("Skip to main content")}</a>
        <div className="app-chrome"><DiwaliSplash /></div>
        <div className="app-chrome"><CookieBanner /></div>
        <TableEnhancer />
        <ContrastGuard />
        <AnalyticsTracker />
        <WebMcpTools />
        <div className="app-chrome"><Navbar /></div>
        <main id="main-content" tabIndex={-1} className="flex-1" data-gated={gated ? "1" : undefined}>
          {children}
        </main>
        {gated && (
          <div className="mg-cta" role="region" aria-label={tr("Members only")}>
            <p className="mg-eyebrow">{tr("Members only · free")}</p>
            <h2>{tr("Sign in to read the full guide")}</h2>
            <p>{tr("The rest of this page is for Indiaspora members. Joining is free and takes a minute with Google or your email.")}</p>
            <a className="mg-btn" href={loginHref}>{tr("Sign in or join free")}</a>
          </div>
        )}
        {gated && <GateTrim />}
        {paywallSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(paywallSchema) }} />}
        <PageToc />
        <div className="app-chrome"><Footer /></div>
        <div className="app-chrome"><BottomNav /></div>
        <div className="app-chrome"><ChatLauncher /></div>
        <div className="app-chrome"><BannerManager /></div>
        <div className="app-chrome"><DiwaliGreeting /></div>
        <div className="app-chrome"><NewYearBanner /></div>
        </LocaleProvider>
      </body>
    </html>
  );
}
