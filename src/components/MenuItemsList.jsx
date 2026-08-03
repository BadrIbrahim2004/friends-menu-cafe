
export default function MenuItemsList({ category, lang }) {
  if (!category) return null;

  const getCategoryImage = (categoryId) => {
    switch (categoryId) {
      case 'cheesecake':
        return 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop&q=60';
      case 'coffee':
      case 'turkish-coffee':
        return 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60';
      case 'hot-drinks':
      case 'hot-chocolate':
        return 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&auto=format&fit=crop&q=60';
      case 'soda-drinks':
      case 'soft-drinks':
        return 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&auto=format&fit=crop&q=60';
      case 'ice-cream':
        return 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500&auto=format&fit=crop&q=60';
      case 'cinnabon':
      case 'cakes':
      case 'san-sebastian':
        return 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60';
      case 'iced-coffee':
      case 'frappe-coffee':
        return 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60';
      case 'milkshakes':
        return 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=60';
      case 'fresh-juices':
      case 'smoothie':
        return 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&auto=format&fit=crop&q=60';
      case 'waffles':
      case 'pancakes':
        return 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&auto=format&fit=crop&q=60';
      default:
        return 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60';
    }
  };

  const defaultImg = getCategoryImage(category.id);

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
              <div style={{ height: '140px', overflow: 'hidden', position: 'relative' }}>
                <img 
                  src={defaultImg} 
                  alt={item.name[lang]} 
                  className="w-100 h-100 object-fit-cover"
                  style={{ filter: 'brightness(0.9)' }}
                />
              </div>

              <div className="card-body d-flex flex-column justify-content-between text-center p-3">
                <h5 className="card-title text-white fs-6 fw-bold mb-3" style={{ minHeight: '40px' }}>
                  {item.name[lang]}
                </h5>

                <div className="mt-2 d-flex flex-column justify-content-center gap-2 flex-grow-1">
                  {item.price && (
                    <div 
                      className="badge fs-6 py-2 w-100 shadow-sm" 
                      style={{ backgroundColor: '#edc967', color: '#1a5253', fontWeight: '700' }}
                    >
                      {item.price} EGP
                    </div>
                  )}
                  {item.medium && item.large && (
                    <>
                      <div 
                        className="badge fs-6 py-2 w-100 shadow-sm d-flex justify-content-between px-3" 
                        style={{ backgroundColor: '#edc967', color: '#1a5253', fontWeight: '700' }}
                      >
                        <span>Medium</span>
                        <span>{item.medium} EGP</span>
                      </div>
                      <div 
                        className="badge fs-6 py-2 w-100 shadow-sm d-flex justify-content-between px-3" 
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
                        className="badge fs-6 py-2 w-100 shadow-sm d-flex justify-content-between px-3" 
                        style={{ backgroundColor: '#edc967', color: '#1a5253', fontWeight: '700' }}
                      >
                        <span>Single</span>
                        <span>{item.single} EGP</span>
                      </div>
                      <div 
                        className="badge fs-6 py-2 w-100 shadow-sm d-flex justify-content-between px-3" 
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