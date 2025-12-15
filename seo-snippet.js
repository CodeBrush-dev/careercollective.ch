// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.careercollective.ch",
    googleSiteVerification: "OSgqRg66uVkmJrIUATGWFD-Of-eEba9GsZMwa_wyKmI"
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.careercollective.ch/","title_tag":"Career Coaching Switzerland | Career Collective","meta_description":"Mid-senior professionals Career Coaching Switzerland: personalized job search strategies, CV review services and LinkedIn profile optimisation. Book a free intro with Career Collective."},{"page_url":"https://www.careercollective.ch/about","title_tag":"Mid-Senior Career Coaching Switzerland | Career Collective","meta_description":"About Tanya Jeannet, career coach in Zug offering mid-senior professionals career coaching Switzerland, job search strategies, interview preparation and LinkedIn profile optimisation."},{"page_url":"https://www.careercollective.ch/services","title_tag":"CV Review Services Switzerland | Career Collective","meta_description":"Personalized coaching Zug for mid-senior professionals: 1-1 career coaching, group coaching Switzerland, CV review services, LinkedIn profile optimisation and interview preparation."},{"page_url":"https://www.careercollective.ch/faqs","title_tag":"Interview Preparation Switzerland | Career Collective","meta_description":"FAQs on career coaching, job search strategies and interview preparation in Switzerland. Learn about services, CV review, LinkedIn optimisation and how to book a free intro session."},{"page_url":"https://www.careercollective.ch/blog","title_tag":"Job Search Strategies Switzerland | Career Collective","meta_description":"Insights on job search strategies Switzerland, career development and interview preparation. Read practical tips for mid-senior professionals to improve CVs, LinkedIn profiles and interviews."},{"page_url":"https://www.careercollective.ch/contact","title_tag":"Personalized Coaching Zug | Career Collective","meta_description":"Contact Tanya in Zug for personalized coaching. Book Career Coaching Switzerland sessions, CV review services, LinkedIn profile optimisation or interview preparation. Free intro session."}],"keywords":["Career Coaching Switzerland","Job Search Strategies Switzerland","Interview Preparation Switzerland","Professional Development","CV Review Services Switzerland","LinkedIn Profile Optimisation","Group Career Coaching Switzerland","Career Strategies","Mid-Senior Professionals Career Coaching Switzerland","Personalized Coaching Zug"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Career Collective",
  "url": "https://www.careercollective.ch/",
  "logo": "https://www.careercollective.ch/quality_auto/20bbc3_acd8c4b074734162b0a749bcb9164462~mv2.png",
  "image": "https://www.careercollective.ch/quality_auto/4P5A5974-Edit.jpg",
  "description": "Career Collective – Tanya Jeannet, Job Search & Career Coach supporting mid- to senior-level professionals in Switzerland with personalised career coaching, job search strategy, CV/LinkedIn optimisation and interview preparation.",
  "email": "tanya@careercollective.ch",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Zug",
    "addressCountry": "Switzerland"
  },
  "founder": {
    "@type": "Person",
    "name": "Tanya Jeannet",
    "jobTitle": "Job Search & Career Coach"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "email": "tanya@careercollective.ch",
      "contactType": "customer support",
      "areaServed": "Switzerland"
    }
  ],
  "areaServed": "Switzerland",
  "priceRange": "CHF 250–1500",
  "service": [
    {
      "@type": "Service",
      "name": "Future Focus Job Search 1-on-1 Coaching",
      "description": "Personalised one-to-one coaching for mid- to senior professionals to develop a clear job search strategy, optimise CV and LinkedIn, and prepare for interviews. Includes 5 coaching sessions plus 1 interview coaching session, workbooks, templates and access between sessions.",
      "url": "https://www.careercollective.ch/services",
      "offers": {
        "@type": "Offer",
        "price": "1500",
        "priceCurrency": "CHF"
      }
    },
    {
      "@type": "Service",
      "name": "Future Focus Job Search Group Coaching",
      "description": "5-week group coaching programme for mid- to senior-level professionals including group sessions, one individual interview coaching session, workbooks and templates.",
      "url": "https://www.careercollective.ch/services",
      "offers": {
        "@type": "Offer",
        "price": "950",
        "priceCurrency": "CHF"
      }
    },
    {
      "@type": "Service",
      "name": "Interview Success Coaching",
      "description": "Hour-long, one-on-one interview coaching sessions with mock interviews, live feedback and personalised advice to improve interview performance.",
      "url": "https://www.careercollective.ch/services",
      "offers": {
        "@type": "Offer",
        "price": "250",
        "priceCurrency": "CHF"
      }
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
