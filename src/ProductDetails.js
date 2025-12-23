import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function ProductDetails({ onAddToCart }){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    let mounted = true;
    async function load(){
      try{
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const json = await res.json();
        if(!mounted) return;
        setProduct(json);
      }catch(e){
        console.error(e);
      }finally{
        if(mounted) setLoading(false);
      }
    }
    load();
    return ()=>{mounted=false};
  },[id]);

  if(loading) return <main style={{padding: '2rem'}}>Loading…</main>;
  if(!product) return <main style={{padding: '2rem'}}>Product not found.</main>;

  return (
    <main className="product-details" style={{padding:'2rem'}}>
      <div className="details-grid">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="details-meta">
          <h1>{product.title}</h1>
          <div className="details-price">${Number(product.price).toFixed(2)}</div>
          <div className="details-rating">Rating: {product?.rating?.rate || 0} ({product?.rating?.count || 0})</div>
          <p style={{marginTop:12}}>{product.description}</p>
          <div style={{marginTop:16}}>
            <button className="add-to-cart" onClick={()=>onAddToCart({ id: product.id, title: product.title, price: Number(product.price), image: product.image })}>Add to Cart</button>
          </div>
        </div>
      </div>
    </main>
  );
}
