import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { seoData, defaultSEO } from "./seoData";

const BASE_URL = "https://www.alsuwaiditechnical.com";

/**
 * Helper to update or create a <meta> tag in <head>
 */
function setMetaTag(attributeName, attributeValue, content) {
  if (!content) return;
  let meta = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attributeName, attributeValue);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

/**
 * Helper to update or create a <link> tag in <head> (e.g. canonical)
 */
function setLinkTag(rel, href) {
  if (!href) return;
  let link = document.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

/**
 * Apply SEO metadata directly to the document head
 */
export function applySEO({ title, description, keywords, canonical }) {
  if (title) {
    document.title = title;
    setMetaTag("property", "og:title", title);
    setMetaTag("name", "twitter:title", title);
  }

  if (description) {
    setMetaTag("name", "description", description);
    setMetaTag("property", "og:description", description);
    setMetaTag("name", "twitter:description", description);
  }

  if (keywords) {
    setMetaTag("name", "keywords", keywords);
  }

  // Robots & Social Type
  setMetaTag("name", "robots", "index, follow");
  setMetaTag("property", "og:type", "website");

  // Canonical URL & OG URL
  const targetUrl = canonical || (typeof window !== "undefined" ? window.location.href : BASE_URL);
  setLinkTag("canonical", targetUrl);
  setMetaTag("property", "og:url", targetUrl);
}

/**
 * Global SEO Manager component listening to route changes
 */
export default function SEOManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Normalize path: lowercase and remove trailing slash if path is longer than 1 character
    const rawPath = pathname.length > 1 && pathname.endsWith("/") 
      ? pathname.slice(0, -1) 
      : pathname;
    const cleanPath = rawPath.toLowerCase();

    let seo = seoData[cleanPath];

    if (!seo) {
      if (cleanPath.startsWith("/services/")) {
        seo = {
          title: "Engineering & Industrial Services in Qatar | Al Suwaidi",
          description:
            "Explore Al Suwaidi Technical Center's specialized engineering, fabrication and repair services in Qatar.",
          keywords: "Industrial Services Qatar, Engineering Services Doha, Al Suwaidi",
        };
      } else if (cleanPath.startsWith("/blog/")) {
        seo = {
          title: "Engineering & Industrial Blog in Qatar | Al Suwaidi",
          description:
            "Read insights, engineering guides, and industry news from Al Suwaidi Technical Center.",
          keywords: "Engineering Blog Qatar, Fabrication News, Industrial Articles",
        };
      } else {
        seo = defaultSEO;
      }
    }

    const canonical = `${BASE_URL}${cleanPath === "/" ? "" : cleanPath}`;
    applySEO({ ...seo, canonical });
  }, [pathname]);

  return null;
}
