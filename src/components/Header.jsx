
export default function Header({ lang, setLang }) {
  return (
    <div className="container mb-4">
      <header
        className="text-center py-4 px-3 position-relative shadow-lg"
        style={{
          backgroundColor: "rgba(26, 82, 83, 0.95)",
          border: "1.5px solid #edc967",
          borderRadius: "20px",
        }}
      >
        <div className="position-absolute top-0 start-0 m-3">
          <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="btn btn-sm rounded-pill px-3 py-1 fw-bold shadow-sm"
            style={{
              backgroundColor: "#edc967",
              color: "#1a5253",
              border: "none",
              transition: "all 0.3s ease",
            }}
          >
            {lang === "ar" ? "English US" : "العربية"}
          </button>
        </div>

        <h1
          className="fw-bold mb-1 mt-2"
          style={{
            color: "#edc967",
            fontFamily: "serif",
            fontSize: "3.5rem",
            letterSpacing: "3px",
            textShadow: "0px 2px 10px rgba(0,0,0,0.3)",
          }}
        >
          FRIENDS
        </h1>

        <p
          className="fs-5 mb-2 fw-semibold"
          style={{ color: "#edc967", letterSpacing: "1px" }}
        >
          Dessert & Cafe
        </p>

        <p
          className="text-light small opacity-88 m-0"
          style={{ direction: "ltr" }}
        >
          طوخ - أمام وحدة المرور | 0132476338
        </p>
      </header>
    </div>
  );
}
