import AppShell from "@/components/AppShell";
import type { Lang } from "@/lib/i18n";

// The html document shared by the Dutch and English root layouts.
export default function SiteDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- app router document, not a page */}
      <head>
        <link rel="icon" href="/logo.png" media="(prefers-color-scheme: light)" />
        <link rel="icon" href="/logo-dark.png" media="(prefers-color-scheme: dark)" />
        <script dangerouslySetInnerHTML={{ __html: `
        (function(){
          try {
            var light = '/logo.png';
            var dark = '/logo-dark.png';
            function setFavicon(href){
              var link = document.querySelector("link[id='dynamic-favicon']");
              if(!link){
                link = document.createElement('link');
                link.id = 'dynamic-favicon';
                link.rel = 'icon';
                document.head.appendChild(link);
              }
              link.href = href;
            }
            var mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
            function update(){ setFavicon(mq && mq.matches ? dark : light); }
            update();
            if(mq && mq.addEventListener) mq.addEventListener('change', update);
          } catch(e){}
        })();
                ` }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `
        {"@context":"https://schema.org","@type":"Organization","name":"Ladeco IT","url":"https://ladeco-it.com","logo":"https://ladeco-it.com/logo.png"}
        ` }} />
      </head>
      <body className="min-h-full">
        <AppShell lang={lang}>{children}</AppShell>
      </body>
    </html>
  );
}
