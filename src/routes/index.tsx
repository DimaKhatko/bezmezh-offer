import { lazy, Suspense, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/korea/Header";
import { Hero } from "@/components/korea/Hero";

/*
 * Code splitting (as in pointcamp-winter): every section after the Hero is a lazy chunk.
 * They are still prerendered into the HTML (text for crawlers and AI search) and hydrate
 * when their chunk arrives.
 */
const About = lazy(() => import("@/components/korea/About").then((m) => ({ default: m.About })));
const WhyUs = lazy(() => import("@/components/korea/WhyUs").then((m) => ({ default: m.WhyUs })));
const Partner = lazy(() =>
  import("@/components/korea/Partner").then((m) => ({ default: m.Partner })),
);
const RouteSection = lazy(() =>
  import("@/components/korea/Route").then((m) => ({ default: m.Route })),
);
const Faq = lazy(() => import("@/components/korea/Faq").then((m) => ({ default: m.Faq })));
const Reviews = lazy(() =>
  import("@/components/korea/Reviews").then((m) => ({ default: m.Reviews })),
);
const WhyKorea = lazy(() =>
  import("@/components/korea/WhyKorea").then((m) => ({ default: m.WhyKorea })),
);
const Program = lazy(() =>
  import("@/components/korea/Program").then((m) => ({ default: m.Program })),
);
const Price = lazy(() => import("@/components/korea/Price").then((m) => ({ default: m.Price })));
const FinalCTA = lazy(() =>
  import("@/components/korea/FinalCTA").then((m) => ({ default: m.FinalCTA })),
);
const Footer = lazy(() => import("@/components/korea/Footer").then((m) => ({ default: m.Footer })));

/** One Suspense boundary per lazy section, so each hydrates independently. */
function Deferred({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

import ogImagePath from "@/assets/korea/og-image.jpg";
import { PAGE_DESCRIPTION, PAGE_TITLE, SITE_URL } from "@/lib/korea";

/**
 * OG image: 1200×630 screenshot of the desktop hero (see CLAUDE.md, «Re-shoot»). Imported
 * so Vite puts a content hash in the file name: a changed image gets a new URL, and
 * Facebook / Telegram fetch it again instead of showing their cached copy.
 */
const OG_IMAGE = {
  url: new URL(ogImagePath, SITE_URL).href,
  width: 1200,
  height: 630,
  alt: "PointCamp Korea 2027: весняні канікули в Південній Кореї для підлітків та молоді. Дівчата в ханбоках біля палацу Кьонбоккун",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      // A presentation for one school, not a public page: never in search.
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Point Camp" },
      { property: "og:locale", content: "uk_UA" },
      { property: "og:url", content: SITE_URL },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE.url },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: String(OG_IMAGE.width) },
      { property: "og:image:height", content: String(OG_IMAGE.height) },
      { property: "og:image:alt", content: OG_IMAGE.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE.url },
      { name: "twitter:image:alt", content: OG_IMAGE.alt },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper text-ink">
      <Header />
      <main>
        <Hero />
        <Deferred>
          <About />
        </Deferred>
        <Deferred>
          <WhyUs />
        </Deferred>
        <Deferred>
          <Reviews />
        </Deferred>
        <Deferred>
          <WhyKorea />
        </Deferred>
        <Deferred>
          <Partner />
        </Deferred>
        <Deferred>
          <RouteSection />
        </Deferred>
        <Deferred>
          <Program />
        </Deferred>
        <Deferred>
          <Price />
        </Deferred>
        <Deferred>
          <Faq />
        </Deferred>
        <Deferred>
          <FinalCTA />
        </Deferred>
      </main>
      <Deferred>
        <Footer />
      </Deferred>
    </div>
  );
}
