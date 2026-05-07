import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "US United | Homepage",
  generator: "Webflow",
  alternates: { canonical: "https://www.us-united.org" },
  verification: {
    google: "T1myU1szVatmRkWEI38ovS-PjXT8dNwJ2x6IMMTXpxY",
  },
  icons: {
    icon: { url: "/images/favicon.svg", type: "image/x-icon" },
    apple: "/images/webclip.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      data-wf-page="60ed5f372f8585cd9e35d725"
      data-wf-site="60ed5f372f8585616735d724"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Webflow stylesheets — served as static files from /public so the
            relative url(../images/...) references inside resolve to /images/... */}
        <link rel="stylesheet" href="/webflow-css/normalize.css" />
        <link rel="stylesheet" href="/webflow-css/webflow.css" />
        <link rel="stylesheet" href="/webflow-css/us-united.webflow.css" />
      </head>
      <body>
        {children}

        {/* Webflow's w-mod-js / w-mod-touch class injection — must run pre-hydration */}
        <Script id="wf-mod-classes" strategy="beforeInteractive">
          {`!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);`}
        </Script>

        {/* Google Fonts via WebFont loader — Changa One */}
        <Script
          src="https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js"
          strategy="afterInteractive"
        />
        <Script id="webfont-load" strategy="afterInteractive">
          {`WebFont.load({google:{families:["Changa One:400,400italic"]}});`}
        </Script>

        {/* Google Analytics (UA) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=UA-213496327-1"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'UA-213496327-1', {'anonymize_ip': false});`}
        </Script>

        {/* Facebook Pixel */}
        <Script id="fb-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.agent='plwebflow';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '1049643969208889');fbq('track', 'PageView');`}
        </Script>

        {/* Webflow runtime (interactions, lottie, etc.) */}
        <Script src="/webflow.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
