export default function Header({ lang, setLang }) {
  const isArabic = lang === "ar";

  return (
    <div className="container mb-4">
      <header
        className="text-center py-4 px-3 shadow-lg position-relative"
        style={{
          backgroundColor: "rgba(26, 82, 83, 0.95)",
          border: "1.5px solid #edc967",
          borderRadius: "20px",
        }}
      >
        <div className=" d-flex justify-content-start">
          <button
            onClick={() => setLang(isArabic ? "en" : "ar")}
            className="btn btn-sm rounded-pill px-3 py-1 fw-bold shadow-sm"
            style={{
              backgroundColor: "#edc967",
              color: "#1a5253",
              border: "none",
              transition: "all 0.3s ease",
              marginBottom: "-20px",
            }}
          >
            {isArabic ? "English US" : "العربية"}
          </button>
        </div>

        <div className="mb-0">
          <img
            src="/Friends MENU.svg"
            alt="Friends Dessert and Cafe logo"
            style={{ width: "80px", height: "80px", objectFit: "contain" }}
          />
        </div>

        <h1
          className="fw-bold mb-0"
          style={{
            color: "#edc967",
            fontFamily: "'Shrikhand', serif",
            fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
            letterSpacing: "3px",
            textShadow: "0px 2px 10px rgba(0,0,0,0.3)",
          }}
        >
          FRIENDS
        </h1>

        <p
          className="fs-5 mb-0 fw-semibold"
          style={{
            color: "#edc967",
            letterSpacing: "1px",
            fontFamily: "'Shrikhand', serif",
          }}
        >
          {isArabic ? "Dessert & Cafe" : "Dessert & Cafe"}
        </p>

       

        <p
          className="text-light small opacity-88 mt-1 mb-0"
          style={{ direction: "ltr" }}
        >
          طوخ - أمام وحدة المرور |{" "}
          <a
            href="tel:0132476338"
            style={{ color: "#edc967", textDecoration: "none" }}
          >
            0132476338
          </a>
        </p>
      </header>
    </div>
  );
}
