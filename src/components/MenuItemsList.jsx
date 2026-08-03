
export default function MenuItemsList({ category, lang }) {
  if (!category) return null;

  return (
    <div className="container py-3">
      <h2 className="text-center mb-4 fw-bold" style={{ color: '#edc967', fontFamily: 'serif' }}>
        {category.title[lang]}
      </h2>

      <div className="row g-4">
        {category.items.map((item, index) => (
          <div key={index} className="col-6 col-md-4 col-lg-3">
            <div 
              className="card h-100 shadow-lg border-0 overflow-hidden" 
              style={{ 
                backgroundColor: 'rgba(26, 82, 83, 0.95)', 
                border: '1px solid #edc967', 
                borderRadius: '15px',
                transition: 'transform 0.3s ease'
              }}
            >
              {item.image && (
                <div style={{ height: '130px', overflow: 'hidden', position: 'relative' }}>
                  <img 
                    src={item.image} 
                    alt={item.name[lang]} 
                    className="w-100 h-100 object-fit-cover"
                    style={{ filter: 'brightness(0.9)' }}
                  />
                </div>
              )}

              <div className="card-body d-flex flex-column justify-content-between text-center p-2">
                <h5 className="card-title text-white fs-6 fw-bold mb-2">
                  {item.name[lang]}
                </h5>

                <div className="d-flex flex-column justify-content-center gap-1">
                  {item.price && (
                    <div 
                      className="badge fs-6 py-1.5 w-100 shadow-sm" 
                      style={{ backgroundColor: '#edc967', color: '#1a5253', fontWeight: '700' }}
                    >
                      {item.price} EGP
                    </div>
                  )}
                  {item.medium && item.large && (
                    <>
                      <div 
                        className="badge fs-6 py-1.5 w-100 shadow-sm d-flex justify-content-between align-items-center px-2" 
                        style={{ backgroundColor: '#edc967', color: '#1a5253', fontWeight: '700' }}
                      >
                        <span>Medium</span>
                        <span>{item.medium} EGP</span>
                      </div>
                      <div 
                        className="badge fs-6 py-1.5 w-100 shadow-sm d-flex justify-content-between align-items-center px-2" 
                        style={{ backgroundColor: '#edc967', color: '#1a5253', fontWeight: '700' }}
                      >
                        <span>Large</span>
                        <span>{item.large} EGP</span>
                      </div>
                    </>
                  )}
                  {item.double && item.single && (
                    <>
                      <div 
                        className="badge fs-6 py-1.5 w-100 shadow-sm d-flex justify-content-between align-items-center px-2" 
                        style={{ backgroundColor: '#edc967', color: '#1a5253', fontWeight: '700' }}
                      >
                        <span>Single</span>
                        <span>{item.single} EGP</span>
                      </div>
                      <div 
                        className="badge fs-6 py-1.5 w-100 shadow-sm d-flex justify-content-between align-items-center px-2" 
                        style={{ backgroundColor: '#edc967', color: '#1a5253', fontWeight: '700' }}
                      >
                        <span>Double</span>
                        <span>{item.double} EGP</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}