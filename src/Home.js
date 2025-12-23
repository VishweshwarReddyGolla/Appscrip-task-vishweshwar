import { useEffect, useMemo, useState } from 'react';
import Filters from './components/Filters';
import ProductCard from './components/ProductCard';

export default function Home({ searchTerm = '', addToCart = () => {} }){
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filtersHidden, setFiltersHidden] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState(new Set());
  const [sort, setSort] = useState('RECOMMENDED');
  const [visibleCount, setVisibleCount] = useState(16);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  useEffect(()=>{
    let mounted = true;
    async function load(){
      try{
        const [prodRes, catRes] = await Promise.all([
          fetch('https://fakestoreapi.com/products'),
          fetch('https://fakestoreapi.com/products/categories')
        ]);
        const prodJson = await prodRes.json();
        const catJson = await catRes.json();
        if(!mounted) return;
        // normalize products
        const normalized = prodJson.map(p => ({
          id: p.id,
          title: p.title,
          price: Number(p.price),
          category: p.category,
          image: p.image,
          rating: p.rating?.rate || 0,
          description: p.description || '',
          wished: false,
        }));
        setProducts(normalized);
        setCategories(Array.isArray(catJson) ? catJson : []);

        // restore filters from session if present
        try{
          const saved = JSON.parse(sessionStorage.getItem('plp_selected_filters') || 'null');
          if(Array.isArray(saved) && saved.length > 0){
            setSelectedFilters(new Set(saved));
          }
        }catch(e){ /* ignore */ }
      }catch(e){
        console.error('Failed to load products', e);
      }finally{
        if(mounted) setLoading(false);
      }
    }
    load();
    return ()=>{ mounted=false; };
  },[]);

  // persist selected filters while navigating/sorting (session storage)
  useEffect(()=>{
    try{ sessionStorage.setItem('plp_selected_filters', JSON.stringify(Array.from(selectedFilters))); }catch(e){}
  },[selectedFilters]);

  function toggleFilter(f) {
    setSelectedFilters(prev => {
      const next = new Set(prev);
      if (next.has(f)) next.delete(f);
      else next.add(f);
      return next;
    });
  }

  function onToggleWishlist(id) {
    setProducts(prev => prev.map(p => p.id === id ? {...p, wished: !p.wished} : p));
  }

  const filtered = useMemo(()=>{
    let list = products.slice();
    if(selectedFilters.size>0){
      list = list.filter(p => selectedFilters.has(p.category));
    }
    if(searchTerm && searchTerm.trim().length>0){
      const q = searchTerm.trim().toLowerCase();
      list = list.filter(p => (p.title || '').toLowerCase().includes(q));
    }
    switch(sort){
      case 'PRICE_ASC': list.sort((a,b)=>a.price-b.price); break;
      case 'PRICE_DESC': list.sort((a,b)=>b.price-a.price); break;
      case 'NAME_AZ': list.sort((a,b)=> (a.title||'').localeCompare(b.title||'')); break;
      case 'RATING_DESC': list.sort((a,b)=> (b.rating||0)-(a.rating||0)); break;
      case 'RECOMMENDED': default: break;
    }
    return list;
  },[products, selectedFilters, sort, searchTerm]);

  // reset visibleCount when filters/search/sort change so users see updated results immediately
  useEffect(()=>{ setVisibleCount(16); },[selectedFilters, searchTerm, sort]);
  const visibleProducts = filtered.slice(0, visibleCount);

  function loadMore(){ setVisibleCount(c=>Math.min(filtered.length, c+16)); }

  if(loading) return <main style={{padding:'2rem'}}>Loading products…</main>;

  return (
    <main>
      <section className="page-hero">
        <div className="section-card" style={{maxWidth:1000, margin:'0 auto', textAlign:'center'}}>
          <h1 style={{marginBottom:6}}>Welcome to Appscrip Store</h1>
          <p className="subtitle">Discover curated products. Use filters and sorting to find exactly what you need.</p>
        </div>
      </section>

      <section className="page-title">
        <h2>Shop</h2>
        <p className="subtitle">Explore curated products, use filters to narrow results and sort by relevance or price.</p>
      </section>

      <section className="filter-bar">
        <div className="filter-left">
          <button className="filters-toggle" onClick={() => setFiltersOpen(true)}>Filters</button>
          <button className="hide-filters-btn" onClick={() => setFiltersHidden(h => !h)}>{filtersHidden ? 'Show Filters' : 'Hide Filters'}</button>
          <div className="product-count">{`1–${Math.min(visibleCount, filtered.length)} of ${filtered.length} items`}</div>
        </div>

        <div className="filter-right">
          <label htmlFor="sort" className="sr-only">Sort</label>
          <select id="sort" value={sort} onChange={(e)=>setSort(e.target.value)}>
            <option value="RECOMMENDED">RECOMMENDED</option>
            <option value="PRICE_ASC">PRICE: Low to High</option>
            <option value="PRICE_DESC">PRICE: High to Low</option>
            <option value="NAME_AZ">NAME: A → Z</option>
            <option value="RATING_DESC">RATING: High to Low</option>
          </select>
        </div>
      </section>

      {/* overlay for mobile drawer */}
      {filtersOpen && <div className="filters-overlay" onClick={()=>setFiltersOpen(false)} aria-hidden="true"></div>}

      <div className={`plp-grid-area ${filtersHidden ? 'no-filters' : ''}`}>
        <Filters filters={categories} selected={selectedFilters} onToggle={toggleFilter} isOpen={filtersOpen} onClose={()=>setFiltersOpen(false)} hidden={filtersHidden} />

        <section className="products-section">
          <h2>All Products</h2>

          <div className="products-grid">
            {visibleProducts.map(p => (
              <ProductCard key={p.id} product={p} onToggleWishlist={onToggleWishlist} onAddToCart={addToCart} />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="load-more-wrap">
              <button className="load-more" onClick={loadMore}>Load more</button>
            </div>
          )}

        </section>
      </div>
    </main>
  );
}
