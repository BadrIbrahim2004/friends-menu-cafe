import { useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { menuCategories } from "../data/menuData";
import Header from "./Header";
import CategoryTabs from "./CategoryTabs";
import MenuItemsList from "./MenuItemsList";
import Footer from "./Footer";
import SeoHead from "./SeoHead";

export default function DigitalMenu() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const [lang, setLang] = useState("ar");

  const currentCategoryData = useMemo(
    () => menuCategories.find((cat) => cat.id === activeCategory),
    [activeCategory],
  );

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #1a5253 0%, #0d292a 100%)",
        minHeight: "100vh",
        color: "#fff",
        width: "100%",
        overflowX: "hidden",
      }}
      className="py-4 m-0"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <SeoHead lang={lang} />
      <div className="container px-3 px-md-4" style={{ maxWidth: "1200px" }}>
        <Header lang={lang} setLang={setLang} />

        <CategoryTabs
          categories={menuCategories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          lang={lang}
        />

        <MenuItemsList category={currentCategoryData} lang={lang} />
      </div>
      <Footer lang={lang} />
    </div>
  );
}
