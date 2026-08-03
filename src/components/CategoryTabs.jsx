import  { useRef } from "react";

export default function CategoryTabs({
  categories,
  activeCategory,
  setActiveCategory,
  lang,
}) {
  const scrollRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e) => {
    isDown.current = true;
    scrollRef.current.classList.add("active");
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown.current = false;
    if (scrollRef.current) scrollRef.current.classList.remove("active");
  };

  const handleMouseUp = () => {
    isDown.current = false;
    if (scrollRef.current) scrollRef.current.classList.remove("active");
  };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 2;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <div className="container mb-4 overflow-hidden">
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="d-flex flex-nowrap gap-2 py-2 category-scroll-container"
        style={{
          cursor: "grab",
          userSelect: "none",
        }}
      >
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className="btn rounded-pill px-4 py-2 text-nowrap fw-bold shadow-sm"
              style={{
                backgroundColor: isActive ? "#edc967" : "transparent",
                color: isActive ? "#1a5253" : "#edc967",
                border: "1px solid #edc967",
                transition: "all 0.3s ease",
                flexShrink: 0,
              }}
            >
              {category.title[lang]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
