import { useEffect } from "react";

const businessData = {
  name: "Friends Dessert & Cafe",
  nameAr: "فرايندز كافيه وحلويات",
  descriptionAr:
    "الاصدقاء هو كافيه وحلويات جديد في طوخ القليوبية، يقدم مشروبات، حلويات، كيكات، وسناكات بأسلوب جذاب ومناسب للتصوير والجلوس الجميل.",
  descriptionEn:
    "Friends is a new cafe and dessert shop in Toukh, Qalyubia, offering coffees, desserts, cakes, and sweet treats in a beautiful setting ideal for photography and relaxing.",
  keywordsAr:
    "كافيه في طوخ, حلويات في طوخ, كافيه قريب من طوخ, حلواني في طوخ, كافيه ديكورات تصوير, كافيه جديد في طوخ, Friends Dessert & Cafe, حلواني, كافيه, اجدد كافيه في طوخ, احسن كافيه في طوخ, افخم كافيه في طوخ",
  keywordsEn:
    "cafe in Toukh, desserts in Toukh, cafe near Toukh, dessert shop in Toukh, photography cafe, new cafe in Toukh, Friends Dessert & Cafe",
  address: "Toukh, Qalyubia, Egypt",
  phone: "0132476338",
  url: "https://friends-dessert-cafe.com",
};

function upsertMetaTag(name, content, attr = "name") {
  const selector =
    attr === "property" ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let tag = document.querySelector(selector);

  if (!tag) {
    tag = document.createElement("meta");
    if (attr === "property") {
      tag.setAttribute("property", name);
    } else {
      tag.setAttribute("name", name);
    }
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
}

function upsertLinkRel(rel, href) {
  let link = document.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export default function SeoHead({ lang }) {
  const isArabic = lang === "ar";
  const title = isArabic
    ? "فرايندز | كافيه وحلويات في طوخ القليوبية"
    : "Friends | Cafe and Desserts in Toukh, Qalyubia";
  const description = isArabic
    ? businessData.descriptionAr
    : businessData.descriptionEn;
  const keywords = isArabic ? businessData.keywordsAr : businessData.keywordsEn;

  useEffect(() => {
    document.title = title;
    upsertMetaTag("description", description);
    upsertMetaTag("keywords", keywords);
    upsertMetaTag("robots", "index,follow,max-image-preview:large");
    upsertMetaTag("theme-color", "#1a5253");
    upsertMetaTag("og:title", title, "property");
    upsertMetaTag("og:description", description, "property");
    upsertMetaTag("og:type", "website", "property");
    upsertMetaTag("og:site_name", businessData.name, "property");
    upsertMetaTag("og:url", businessData.url, "property");
    upsertMetaTag("twitter:card", "summary_large_image");
    upsertMetaTag("twitter:title", title);
    upsertMetaTag("twitter:description", description);
    upsertLinkRel("canonical", businessData.url);

    const schema = {
      "@context": "https://schema.org",
      "@type": "Bakery",
      name: businessData.name,
      alternateName: businessData.nameAr,
      description,
      url: businessData.url,
      telephone: businessData.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Toukh",
        addressRegion: "Qalyubia",
        addressCountry: "EG",
      },
      cuisine: ["Cafe", "Desserts", "Bakery"],
      priceRange: "$$",
      sameAs: ["https://www.instagram.com/"],
    };

    let scriptTag = document.querySelector(
      'script[type="application/ld+json"]',
    );
    if (!scriptTag) {
      scriptTag = document.createElement("script");
      scriptTag.type = "application/ld+json";
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(schema);
  }, [description, keywords, title]);

  return null;
}
