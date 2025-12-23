import { Link } from 'react-router-dom';

export default function ProductCard({ product, onToggleWishlist, onAddToCart }) {
  if (!product) return null;

  const { id, title, name, price, image, wished } = product;
  const displayName = title || name || 'Product';

  return (
    <article className="product-card" aria-label={displayName}>
      <div className={`product-image ${wished ? 'wished' : ''}`}>
        <Link to={`/products/${id}`} aria-label={`View details for ${displayName}`}>
          <img src={image} alt={displayName} />
        </Link>
        <button className={`wishlist-btn ${wished ? 'active' : ''}`} onClick={() => onToggleWishlist(id)} aria-pressed={wished} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M20.8 8.6c0 6.4-8.8 11-8.8 11S3.2 15 3.2 8.6C3.2 5.6 5.5 3.4 8.2 3.4c1.9 0 3.1 1 3.7 1.8.6-.8 1.8-1.8 3.7-1.8 2.7 0 5 2.2 5 5.2z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="product-meta">
        <h3 className="product-title"><Link to={`/products/${id}`}>{displayName}</Link></h3>
        <div className="product-price">${Number(price).toFixed(2)}</div>
        <div style={{marginTop:8}}>
          <button className="add-to-cart" onClick={()=>onAddToCart(product)} aria-label={`Add ${displayName} to cart`}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}
