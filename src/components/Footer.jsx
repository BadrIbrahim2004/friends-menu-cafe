export default function Footer() {
  return (
    <div className="container mt-5 mb-3">
      <footer 
        className="text-center py-3 px-3 shadow-lg" 
        dir="ltr"
        style={{ 
          backgroundColor: 'rgba(26, 82, 83, 0.95)', 
          border: '1.5px solid #edc967', 
          borderRadius: '15px' 
        }}
      >
        <p className="text-light m-0 small" style={{ letterSpacing: '1px' }}>
          © 2026 <span style={{ color: '#edc967', fontWeight: 'bold' }}>Friends Dessert & Cafe</span>. All Rights Reserved.
        </p>
        <p className="text-light m-0 mt-1" style={{ fontSize: '0.85rem' }}>
          Developed by{' '}
          <a 
            href="https://badr-portfolio-seven.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-decoration-none fw-bold"
            style={{ color: '#edc967', transition: 'opacity 0.2s' }}
          >
            Badr Ibrahim
          </a>
        </p>
      </footer>
    </div>
  );
}