import { useMemo, useState } from 'react';
import { Heart, Plus, Search, SlidersHorizontal, X } from 'lucide-react';

const products = [
  { id: 1, name: 'Sunday Cotton Shirt', category: 'Tops', color: 'Soft white', price: 68, image: 'photo-1598033129183-c4f50c736f10', label: 'BESTSELLER' },
  { id: 2, name: 'Everyday Trouser', category: 'Bottoms', color: 'Warm sand', price: 92, image: 'photo-1473966968600-fa801b869a1a', label: 'JUST IN' },
  { id: 3, name: 'Soft Form Knit', category: 'Tops', color: 'Moss green', price: 74, image: 'photo-1576566588028-4147f3842f27' },
  { id: 4, name: 'Weekend Layer', category: 'Outerwear', color: 'Oatmeal', price: 86, image: 'photo-1551028719-00167b16eac5' },
  { id: 5, name: 'The Easy Tank', category: 'Tops', color: 'Midnight', price: 42, image: 'photo-1583743814966-8936f5b7be1a' },
  { id: 6, name: 'Daylight Tote', category: 'Accessories', color: 'Natural canvas', price: 38, image: 'photo-1544816155-12df9643f363' },
  { id: 7, name: 'Sunday Midi Dress', category: 'Dresses', color: 'Garden print', price: 108, image: 'photo-1496747611176-843222e1e57c' },
  { id: 8, name: 'Everywhere Jacket', category: 'Outerwear', color: 'Field olive', price: 128, image: 'photo-1543076447-215ad9ba6923' },
];

const categories = ['All pieces', 'Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Accessories'];

const css = `
.products-page{font-family:'DM Sans',sans-serif;color:#282d26}
.products-page *{box-sizing:border-box}
.products-heading{padding:30px 0 22px;border-bottom:1px solid #e7e6df}
.products-eyebrow{font-size:8px;letter-spacing:1.7px;color:#85877d}
.products-heading h1{font:500 clamp(38px,4.5vw,56px)/1.1 'Playfair Display',serif;margin:10px 0}
.products-heading h1 em{color:#78856f}
.products-heading p{font-size:10px;color:#85877e;margin:0}
.products-controls{padding:17px 0;display:flex;justify-content:space-between;align-items:center;gap:14px}
.products-categories{display:flex;gap:17px;overflow:auto;scrollbar-width:none}
.products-categories button{white-space:nowrap;background:none;border:0;padding:0 0 5px;color:#888a80;font-size:9px}
.products-categories button.active{color:#394533;border-bottom:1px solid #53634c;font-weight:600}
.products-tools{display:flex;align-items:center;gap:14px}
.products-search{display:flex;align-items:center;gap:6px;border-bottom:1px solid #dcdcd4;padding:4px 0}
.products-search input{width:105px;border:0;outline:0;background:transparent;font-size:9px}
.products-sort{display:flex;align-items:center;gap:5px;color:#777a70}
.products-sort select{border:0;background:transparent;font-size:9px;color:#64685e;outline:0}
.products-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:27px 15px;padding-bottom:40px}
.product-card{min-width:0}
.product-photo{position:relative;aspect-ratio:.8;background:#eeede7;overflow:hidden}
.product-photo img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}
.product-card:hover .product-photo img{transform:scale(1.04)}
.product-label{position:absolute;top:9px;left:9px;background:#f8f7f3;padding:6px 7px;font-size:7px;letter-spacing:1px}
.product-heart{position:absolute;top:9px;right:9px;width:30px;height:30px;border:0;border-radius:50%;background:#f8f7f3e8;display:grid;place-items:center;color:#50574c}
.product-heart.liked{color:#bd7755}
.product-add{position:absolute;bottom:9px;left:9px;right:9px;width:calc(100% - 18px);padding:11px 12px;border:0;background:#f8f7f3ed;display:flex;align-items:center;justify-content:space-between;font-size:9px;opacity:0;transform:translateY(5px);transition:.2s}
.product-card:hover .product-add,.product-add:focus{opacity:1;transform:translateY(0)}
.product-info{display:flex;justify-content:space-between;gap:8px;padding-top:10px}
.product-info h2{font-size:10px;font-weight:600;margin:0 0 4px}
.product-info p{font-size:9px;color:#85877e;margin:0}
.product-price{font-size:10px;white-space:nowrap}
.products-empty{grid-column:1/-1;text-align:center;padding:50px 10px;color:#82857a;font-size:11px}
.products-empty button{margin:12px auto 0;border:0;border-bottom:1px solid #aaa;background:none;padding:0 0 5px;font-size:9px}
.products-toast{position:fixed;right:22px;bottom:22px;background:#354333;color:#fff;padding:13px 17px;font-size:10px;z-index:20}
@media(max-width:650px){
  .products-heading{padding-top:23px}
  .products-heading h1{font-size:39px}
  .products-controls{align-items:flex-start;flex-direction:column}
  .products-categories{width:100%;gap:14px}
  .products-tools{width:100%;justify-content:space-between}
  .products-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 10px}
  .product-photo{aspect-ratio:.7}
  .product-add{opacity:1;transform:none}
  .product-info h2{font-size:9px}
  .product-info p{font-size:8px}
}
`;

export default function Products({ addToBag = () => {} }) {
  const [category, setCategory] = useState('All pieces');
  const [sortBy, setSortBy] = useState('featured');
  const [search, setSearch] = useState('');
  const [favourites, setFavourites] = useState([]);
  const [message, setMessage] = useState('');

  const shownProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesCategory =
        category === 'All pieces' || product.category === category;
      const matchesSearch =
        `${product.name} ${product.color}`.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'low') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'high') result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [category, search, sortBy]);

  function addProduct(product) {
    addToBag(product);
    setMessage(`${product.name} added to your bag`);
    window.setTimeout(() => setMessage(''), 2200);
  }

  function toggleFavourite(id) {
    setFavourites(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  }

  return (
    <main className="shop-content products-page">
      <style>{css}</style>

      <header className="products-heading">
        <span className="products-eyebrow">THE MERO COLLECTION</span>
        <h1>Good things, made for <em>every day.</em></h1>
        <p>Easy-to-wear pieces, thoughtfully picked for your wardrobe.</p>
      </header>

      <section className="products-controls">
        <nav className="products-categories" aria-label="Filter by category">
          {categories.map(item => (
            <button
              key={item}
              className={category === item ? 'active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="products-tools">
          <label className="products-search">
            <Search size={14} />
            <input
              aria-label="Search products"
              placeholder="Find a piece"
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
            {search && (
              <button aria-label="Clear search" onClick={() => setSearch('')}>
                <X size={13} />
              </button>
            )}
          </label>

          <label className="products-sort">
            <SlidersHorizontal size={14} />
            <select value={sortBy} onChange={event => setSortBy(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="name">Name</option>
            </select>
          </label>
        </div>
      </section>

      <section className="products-grid" aria-label="Products">
        {shownProducts.length ? shownProducts.map(product => (
          <article className="product-card" key={product.id}>
            <div className="product-photo">
              <img
                src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=800&q=85`}
                alt={product.name}
                loading="lazy"
              />
              {product.label && <span className="product-label">{product.label}</span>}

              <button
                className={favourites.includes(product.id) ? 'product-heart liked' : 'product-heart'}
                aria-label={`Toggle ${product.name} favourite`}
                onClick={() => toggleFavourite(product.id)}
              >
                <Heart size={15} fill={favourites.includes(product.id) ? 'currentColor' : 'none'} />
              </button>

              <button className="product-add" onClick={() => addProduct(product)}>
                Add to bag <Plus size={14} />
              </button>
            </div>

            <div className="product-info">
              <div>
                <h2>{product.name}</h2>
                <p>{product.color} · {product.category}</p>
              </div>
              <span className="product-price">${product.price}</span>
            </div>
          </article>
        )) : (
          <div className="products-empty">
            No pieces found. Try changing your search or category.
          </div>
        )}
      </section>

      {message && <div className="products-toast" role="status">{message}</div>}
    </main>
  );
}