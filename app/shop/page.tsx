import { CartLink, WishlistToggle } from "../components/store-controls";
const drive = [
  { slug:"drive-essentials-kit", name:"Drive Essentials Kit", price:"₹1,199", tag:"EVERYDAY", mark:"D" },
  { slug:"road-trip-utility-set", name:"Road Trip Utility Set", price:"₹1,699", tag:"ROAD EDIT", mark:"R" },
];
const voyage = [
  { slug:"aero-travel-organizer", name:"Aero Travel Organizer", price:"₹1,499", tag:"BESTSELLER", mark:"A" },
  { slug:"voyage-weekender", name:"Voyage Weekender", price:"₹2,899", tag:"TRAVEL EDIT", mark:"V" },
  { slug:"compact-tech-pouch", name:"Compact Tech Pouch", price:"₹899", tag:"ON THE GO", mark:"T" },
  { slug:"travel-comfort-pack", name:"Travel Comfort Pack", price:"₹1,299", tag:"TRAVEL EDIT", mark:"C" },
];
function ProductGrid({ items, category }: { items: typeof drive; category: string }) {
  return <div className="product-grid">{items.map((p)=><article className="product-card" key={p.slug}><a href={"/product/"+p.slug}><div className="product-visual visual-0"><span className="product-tag">{p.tag}</span><span className="product-symbol">{p.mark}</span><span className="visual-caption">ELVORA / {category}</span></div><div className="product-meta"><div><h3>{p.name}</h3><p>{category}</p></div><strong>{p.price}</strong></div></a><WishlistToggle slug={p.slug}/></article>)}</div>;
}
export default function Shop() {
 return <main><div className="announcement">A MORE CONSIDERED WAY TO GO <span>✦</span> DESIGNED FOR THE JOURNEY</div><div className="page-shell"><header className="site-header"><a className="wordmark" href="/">ELVORA<span>®</span></a><nav aria-label="Main navigation"><a href="/">Home</a><a href="#drive">Drive</a><a href="#voyage">Voyage</a><a href="/about">About</a><a href="/contact">Contact</a></nav><CartLink/></header><section className="shop-hero"><p className="kicker">THE ELVORA COLLECTION</p><h1>Find your <em>way.</em></h1><p>A considered edit of useful, understated essentials for everyday drives and journeys further afield.</p></section><div className="shop-toolbar"><span>THE COLLECTION</span><span>06 DEMONSTRATION ITEMS</span></div><section className="shop-collection" id="drive"><h2>ELVORA DRIVE <span>— FOR THE OPEN ROAD</span></h2><ProductGrid items={drive} category="DRIVE"/></section><section className="shop-collection" id="voyage"><h2>ELVORA VOYAGE <span>— FOR EVERY DESTINATION</span></h2><ProductGrid items={voyage} category="VOYAGE"/></section><p className="demo-note">This is a visual storefront preview. Product names and prices are illustrative; checkout and payment are not enabled.</p><footer className="site-footer"><div className="footer-top"><a className="wordmark" href="/">ELVORA<span>®</span></a><p>Designed for the Journey.</p><a href="/">Return home ↗</a></div><div className="footer-bottom"><span>© 2026 ELVORA. DEMONSTRATION STOREFRONT.</span><span><a href="/faq">FAQ</a> · <a href="/policies">Policies</a> · <a href="/contact">Contact</a></span></div></footer></div></main>;
}
