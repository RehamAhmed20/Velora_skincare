import "./App.css";

const BRAND = "Velora";
const WHATSAPP = "201000000000";
const INSTAGRAM = "https://instagram.com/your_brand";

const PRODUCTS = [
  {
    id: 1,
    name: "Hydrating Moisturizer Cream",
    desc: "كريم مرطب بزبدة الشيا، بيغذي البشرة ويسيبها ناعمة وهادية طول اليوم. 50 مل",
    price: 280,
    image: `${import.meta.env.BASE_URL}images/m.jpeg`,
  },
  {
    id: 2,
    name: "Glow Serum",
    desc: "سيروم بالهيالورونيك وفيتامين C، بيرطب البشرة ويدّيها إشراقة ونضارة. 30 مل",
    price: 350,
    image: `${import.meta.env.BASE_URL}images/s.jpeg`,
  },
  {
    id: 3,
    name: "Hydrating Toner",
    desc: "تونر خفيف بخلاصة الشاي الأخضر والحمضيات، بينعش البشرة ويجهزها لباقي الروتين. 200 مل",
    price: 120,
    image: `${import.meta.env.BASE_URL}images/t.jpeg`,
  },
];

const BENEFITS = [
  { title: "مكونات لطيفة", text: "تركيبات هادية مناسبة للبشرة الحساسة." },
  { title: "روتين بسيط", text: "ثلاث خطوات بس تكفي للعناية اليومية." },
  { title: "صنع بعناية", text: "كميات صغيرة بنراجعها بنفسنا." },
];

function orderLink(productName) {
  const msg = `مرحبا، عايزة أطلب ${productName}`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

function Bottle({ color }) {
  return (
    <div className="bottle-wrap">
      <div className="bottle" style={{ background: color }}>
        <span className="bottle-cap" />
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <a href="#top" className="logo">{BRAND}</a>
      <nav>
        <a href="#about">عن البراند</a>
        <a href="#products">المنتجات</a>
        <a href="#contact">تواصل</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <h1>بشرتك تستاهل<br />عناية هادية</h1>
      <p>منتجات عناية بالبشرة بسيطة وناعمة، مصنوعة علشان روتين يومي مريح.</p>
      <a className="btn" href="#products">شوفي المنتجات</a>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <h2>عن {BRAND}</h2>
      <p>
        بدأ {BRAND} من فكرة بسيطة: العناية بالبشرة مش لازم تكون معقدة.
        بنقدم عدد قليل من المنتجات بنختارها بعناية، علشان تلاقي كل اللي محتاجاه من غير زحمة.
      </p>
    </section>
  );
}

function ProductCard({ product }) {
  return (
    <article className="card">
      <img className="product-img" src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.desc}</p>
      <div className="card-footer">
        <strong>{product.price} ج.م</strong>
        <a className="btn small" href={orderLink(product.name)} target="_blank" rel="noreferrer">
          اطلبي على واتساب
        </a>
      </div>
    </article>
  );
}

function Products() {
  return (
    <section className="section" id="products">
      <h2>المنتجات</h2>
      <div className="grid">
        {PRODUCTS.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="section benefits">
      <h2>ليه {BRAND}؟</h2>
      <div className="grid">
        {BENEFITS.map((b) => (
          <div key={b.title} className="benefit">
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <h2>تواصلي معانا</h2>
      <p>للطلب أو الاستفسار، كلمينا على واتساب أو تابعينا على إنستجرام.</p>
      <div className="actions">
        <a className="btn" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">واتساب</a>
        <a className="btn ghost" href={INSTAGRAM} target="_blank" rel="noreferrer">إنستجرام</a>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div dir="rtl">
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Benefits />
        <Contact />
      </main>
      <footer className="footer">© {new Date().getFullYear()} {BRAND}</footer>
    </div>
  );
}