import './ProductCard.css'

export default function ProductCard({ product, onOpen }) {
  const { name, category, description, price, tags, color, thumbnail } = product

  return (
    <div className="product-card" onClick={onOpen} role="button" tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onOpen()}
      style={{ cursor: 'pointer' }}
    >
      <div className="product-card__thumb" style={{ '--accent-color': color }}>
        {thumbnail
          ? <img src={thumbnail} alt={name} className="product-card__img" />
          : <div className="product-card__img-placeholder"><PrintIcon /></div>
        }
        <span className="product-card__category">{category}</span>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__name">{name}</h3>
        <p className="product-card__desc">{description}</p>

        <div className="product-card__tags">
          {tags.map((tag) => (
            <span key={tag} className="product-card__tag">{tag}</span>
          ))}
        </div>

        <div className="product-card__footer">
          <span className="product-card__price">{price}</span>
          <a
            href="https://www.instagram.com/galileu_arts"
            target="_blank"
            rel="noopener noreferrer"
            className="product-card__btn"
            onClick={e => e.stopPropagation()}
          >
            Pedir →
          </a>
        </div>
      </div>
    </div>
  )
}

function PrintIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="20" width="32" height="20" rx="4" fill="rgba(255,215,0,0.15)" stroke="rgba(255,215,0,0.4)" strokeWidth="1.5" />
      <rect x="14" y="8" width="20" height="16" rx="2" fill="rgba(255,215,0,0.1)" stroke="rgba(255,215,0,0.3)" strokeWidth="1.5" />
      <rect x="14" y="30" width="20" height="10" rx="2" fill="rgba(255,215,0,0.2)" stroke="rgba(255,215,0,0.5)" strokeWidth="1.5" />
      <circle cx="34" cy="27" r="2" fill="#FFD700" />
      <line x1="18" y1="33" x2="30" y2="33" stroke="rgba(255,215,0,0.4)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="18" y1="36" x2="26" y2="36" stroke="rgba(255,215,0,0.3)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
