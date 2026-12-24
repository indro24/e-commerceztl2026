import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Heart, Menu, ShoppingBag, Truck, RefreshCcw, ShieldCheck, X, Plus } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import editorial from '@/assets/menswear-editorial.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'FORM & FIELD — Everyday, elevated.' }, { name: 'description', content: 'Considered menswear for wherever the day takes you. Discover timeless shirts, essentials, and everyday layers.' }, { property: 'og:title', content: 'FORM & FIELD — Everyday, elevated.' }, { property: 'og:description', content: 'Considered menswear. Timeless style. A wardrobe that feels like you.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Storefront,
});
const products = [
  { name: 'The Everyday Oxford', type: 'Relaxed fit · 100% cotton', price: '$48', image: 'photo-1596755094514-f87e34085b2c', tag: 'BESTSELLER', color: 'sand' },
  { name: 'Essential Cotton Tee', type: 'Regular fit · Soft-touch cotton', price: '$24', image: 'photo-1521572163474-6864f9cf17ab', tag: '', color: 'ink' },
  { name: 'The Weekend Overshirt', type: 'Relaxed fit · Midweight twill', price: '$68', image: 'photo-1598033129183-c4f50c736f10', tag: 'NEW ARRIVAL', color: 'olive' },
  { name: 'Everyday Straight Denim', type: 'Straight fit · Classic indigo', price: '$58', image: 'photo-1542272604-787c3835535d', tag: '', color: 'denim' },
];
function Storefront() {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<string[]>([]);
  const [liked, setLiked] = useState<string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setReady(true), []);
  const toggleLike = (name: string) => setLiked(previous => previous.includes(name) ? previous.filter(item => item !== name) : [...previous, name]);
  return <div className="storefront">
    <div className="announcement">GOOD STYLE. NO COMPLICATIONS. <span>Discover your everyday essentials</span><ArrowRight size={13}/></div>
    <header className="site-header">
      <a href="#" className="wordmark" aria-label="Form and Field home">FORM <span>&</span> FIELD<span className="brand-dot">®</span></a>
      <nav aria-label="Main navigation"><a href="#collection">New arrivals <span className="nav-dot"/></a><a href="#categories">Shop all</a><a href="#collection">Essentials</a><a href="#story">Our story</a></nav>
      <div className="header-actions"><span className="small-note">Made for the everyday.</span><button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu size={22}/></button>{ready && <button className="bag-button" aria-label={`Shopping bag, ${cart.length} items`} onClick={() => setBagOpen(true)}><ShoppingBag size={21}/><span>{cart.length}</span></button>}</div>
    </header>
    <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span/> THE EVERYDAY COLLECTION</div><h1>Good clothes.<br/>Great days.<br/><em>That simple.</em></h1><p>Thoughtfully made menswear for wherever life takes you. Timeless pieces. Effortless style. All you.</p><a className="primary-button" href="#collection">Find your everyday <ArrowUpRight size={20}/></a><div className="hero-footnote"><span className="tiny-line"/> LESS OVERTHINKING. MORE LIVING.</div></div>
        <div className="hero-visual"><img src={editorial.url} alt="Two men in relaxed neutral menswear beside sunlit architecture" fetchPriority="high"/><div className="image-top-label">FORM & FIELD <span>COLLECTION 01</span></div><div className="image-caption"><span>A little less ordinary.</span><a href="#collection" aria-label="Explore the collection"><ArrowUpRight size={25}/></a></div></div>
      </section>
      <div className="benefits"><div><Truck size={22}/><span>Complimentary shipping <small>On orders over $100</small></span></div><div><RefreshCcw size={21}/><span>Find your perfect fit <small>Easy 30-day returns</small></span></div><div><ShieldCheck size={22}/><span>Quality you can feel <small>Considered fabrics. Lasting comfort.</small></span></div></div>
      <section className="section categories" id="categories"><div className="section-heading"><div><div className="eyebrow">BUILD YOUR EVERYDAY</div><h2>A wardrobe that works for you.</h2></div><a className="text-link" href="#collection">Explore the collection <ArrowUpRight size={18}/></a></div><div className="category-grid">
        {[{ name: 'Shirts', sub: 'From first meetings to last orders.', image: 'photo-1598033129183-c4f50c736f10', cls: 'shirts' }, { name: 'Essentials', sub: 'The ones you reach for. Every time.', image: 'photo-1521572163474-6864f9cf17ab', cls: 'essentials' }, { name: 'Denim & trousers', sub: 'Your day, on your terms.', image: 'photo-1542272604-787c3835535d', cls: 'denim' }].map(category => <a href="#collection" className={`category-card ${category.cls}`} key={category.name}><img src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=700&q=85`} alt={category.name} loading="lazy"/><div className="category-copy"><div><h3>{category.name}</h3><p>{category.sub}</p></div><span><ArrowUpRight size={22}/></span></div></a>)}
      </div></section>
      <section className="section collection" id="collection"><div className="section-heading"><div><div className="eyebrow">THE GOOD STUFF</div><h2>Your new go-to pieces.</h2></div><span className="collection-note">Considered details. Uncomplicated style.</span></div><div className="product-grid">{products.map(product => <article className="product-card" key={product.name}><div className="product-image"><img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=600&q=85`} alt={product.name} loading="lazy"/>{product.tag && <span className="product-tag">{product.tag}</span>}<button className={`favorite ${liked.includes(product.name) ? 'is-liked' : ''}`} aria-label={`Save ${product.name}`} aria-pressed={liked.includes(product.name)} onClick={() => toggleLike(product.name)}><Heart size={18}/></button><button className="quick-add" onClick={() => { setCart(previous => [...previous, product.name]); setBagOpen(true); }} aria-label={`Add ${product.name} to bag`}>Add to bag <Plus size={16}/></button></div><div className="product-title"><h3>{product.name}</h3><span>{product.price}</span></div><p>{product.type}</p><div className="swatches" aria-label="Available color examples"><i className={product.color}/><i className="cream"/><i className="ink"/></div></article>)}</div></section>
      <section className="story" id="story"><div><div className="eyebrow">NOT MORE CLOTHES. THE RIGHT CLOTHES.</div><h2>Fewer pieces.<br/><em>More possibilities.</em></h2></div><div className="story-copy"><p>We believe getting dressed should be the easiest part of your day. So we make the pieces you’ll wear on repeat — well made, easy to pair, and comfortable from morning to whenever.</p><a className="text-link" href="#collection">Meet your everyday wardrobe <ArrowUpRight size={18}/></a></div></section>
    </main>
    <footer><a href="#" className="wordmark">FORM <span>&</span> FIELD</a><span>Good clothes. Great days.</span><small>© 2026 Form & Field. Frontend concept.</small><a href="#" className="text-link">Back to top ↑</a></footer>
    <Sheet open={bagOpen} onOpenChange={setBagOpen}><SheetContent className="bag-panel"><SheetTitle className="bag-title">Your bag ({cart.length})</SheetTitle><SheetDescription>Explore your everyday favorites. This is a frontend shopping preview.</SheetDescription><div className="bag-items">{cart.length === 0 ? <p>Your next favorite is waiting. Explore the collection to add a piece.</p> : cart.map((name, index) => <div className="bag-item" key={`${name}-${index}`}><span>{name}</span><button className="icon-button" aria-label={`Remove ${name}`} onClick={() => setCart(previous => previous.filter((_, i) => i !== index))}><X size={18}/></button></div>)}</div><button className="primary-button" onClick={() => setBagOpen(false)}>Continue exploring <ArrowRight size={18}/></button><p className="demo-note">Demo only — no payments or orders are processed.</p></SheetContent></Sheet>
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}><SheetContent><SheetTitle>Explore Form & Field</SheetTitle><SheetDescription>Considered clothes for every day.</SheetDescription><nav className="mobile-nav">{['collection', 'categories', 'story'].map((section) => <a href={`#${section}`} onClick={() => setMenuOpen(false)} key={section}>{section === 'collection' ? 'New arrivals' : section === 'categories' ? 'Shop all' : 'Our story'}<ArrowUpRight size={18}/></a>)}</nav></SheetContent></Sheet>
  </div>;
}
