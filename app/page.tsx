"use client";

import { FormEvent, useState } from "react";

const categories = [
  { no: "01", title: "High visibility clothing", desc: "Be seen clearly, stay protected on every shift.", image: "photo-1516216628859-9bccecab13ca", position: "center 44%" },
  { no: "02", title: "Fall protection", desc: "Dependable protection for work at every height.", image: "photo-1504307651254-35680f356dfd", position: "center 48%" },
  { no: "03", title: "Workwear & industrial clothing", desc: "Comfortable layers built for demanding work.", image: "photo-1581092160562-40aa08e78837", position: "center 48%" },
  { no: "04", title: "Head protection", desc: "A considered fit for your first line of defence.", image: "photo-1621905251918-48416bd8575a", position: "center 45%" },
  { no: "05", title: "Foot protection", desc: "Steady footing through long, tough workdays.", image: "photo-1504307651254-35680f356dfd", position: "center 70%" },
  { no: "06", title: "Hand protection", desc: "The right grip and protection for the task.", image: "photo-1581092580497-e0d23cbdf1dc", position: "center 48%" },
];

const products = [
  { name: "Industrial safety helmet", type: "HEAD PROTECTION", image: "photo-1621905251918-48416bd8575a" },
  { name: "Reflective safety jacket", type: "HIGH VISIBILITY", image: "photo-1516216628859-9bccecab13ca" },
  { name: "Protective work gloves", type: "HAND PROTECTION", image: "photo-1581092580497-e0d23cbdf1dc" },
  { name: "Industrial safety footwear", type: "FOOT PROTECTION", image: "photo-1504307651254-35680f356dfd" },
  { name: "Full-body safety harness", type: "FALL PROTECTION", image: "photo-1504307651254-35680f356dfd" },
  { name: "Protective industrial workwear", type: "WORKWEAR", image: "photo-1581092160562-40aa08e78837" },
];

const industries = [
  { title: "Construction", image: "photo-1504307651254-35680f356dfd" },
  { title: "Manufacturing", image: "photo-1581092160562-40aa08e78837" },
  { title: "Oil & gas", image: "photo-1516937941344-00b4e0337589" },
  { title: "Pharmaceuticals", image: "photo-1581093458791-9d15482442f1" },
  { title: "Chemical industries", image: "photo-1581092580497-e0d23cbdf1dc" },
  { title: "Infrastructure", image: "photo-1486406146926-c627a92ad1ab" },
];

const photo = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function Brand({ light = false }: { light?: boolean }) {
  return <a className={`brand${light ? " brand-light" : ""}`} href="#home" aria-label="Sicuro India home"><img className="brand-logo" src="/asset/sicuro_logo.jpg" alt="Sicuro India" /></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nCompany: ${data.get("company")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:sales@sicuroindia.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const nav = [ ["About us", "#about"], ["Products", "#products"], ["Industries", "#industries"], ["Contact", "#contact"] ];

  return (
    <main>
      <div className="topline"><div className="wrap topline-inner"><span>INDUSTRIAL SAFETY, BUILT AROUND PEOPLE</span><div><a href="tel:+918826321079">+91 88263 21079</a><span className="top-sep">/</span><a href="mailto:sales@sicuroindia.com">sales@sicuroindia.com</a></div></div></div>
      <header className="header"><div className="wrap header-inner"><Brand /><nav className={`nav${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="mobile-quote" href="#contact" onClick={() => setMenuOpen(false)}>Get a quote <Arrow diagonal /></a></nav><a className="button button-orange header-cta" href="#contact">Get a quote <Arrow diagonal /></a><button className={`menu-toggle${menuOpen ? " active" : ""}`} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button></div></header>

      <section className="hero" id="home"><div className="hero-photo" /><div className="hero-shade" /><div className="wrap hero-content"><div className="eyebrow eyebrow-light"><i /> SAFETY FOR THE PEOPLE WHO MOVE US FORWARD</div><h1>Protecting people.<br /><em>Empowering</em> industries.</h1><p>High-quality industrial safety products and personal protective equipment, made for the realities of work.</p><div className="hero-actions"><a className="button button-orange" href="#products">Explore products <Arrow /></a><a className="button button-outline" href="#contact">Talk to our team <Arrow diagonal /></a></div><div className="hero-caption"><span>01 — BUILT FOR THE WORK THAT MATTERS</span><span>NOIDA, INDIA · SINCE 2018</span></div></div><div className="hero-index">01 <span>/</span> 03</div></section>

      <section className="trust-strip"><div className="wrap trust-inner"><span className="trust-lead">SAFETY IS A SHARED RESPONSIBILITY.</span><span className="trust-item"><b>01</b> Thoughtful quality</span><span className="trust-item"><b>02</b> Reliable supply</span><span className="trust-item"><b>03</b> People-first protection</span></div></section>

      <section className="section categories-section" id="products"><div className="wrap"><div className="section-head"><div><div className="eyebrow"><i /> WHAT WE MAKE</div><h2>Protection for every<br /><em>part of the job.</em></h2></div><div className="section-aside"><p>From the ground up to the work at height, find dependable protection for the people behind your operation.</p><a className="text-link" href="#contact">Explore our range <Arrow diagonal /></a></div></div><div className="category-grid">{categories.map((item) => <a className="category-card" href="#featured" key={item.no}><div className="category-image"><img src={photo(item.image, 760)} alt={item.title} style={{ objectPosition: item.position }} loading="lazy" /><span className="category-number">{item.no}</span><span className="category-arrow"><Arrow diagonal /></span></div><div className="category-info"><div><h3>{item.title}</h3><p>{item.desc}</p></div><Arrow /></div></a>)}</div></div></section>

      <section className="about-section" id="about"><div className="wrap about-grid"><div className="about-visual"><img src={photo("photo-1581092160562-40aa08e78837", 1200)} alt="Industrial team working together on the factory floor" loading="lazy" /><div className="about-stamp"><strong>08</strong><span>YEARS OF<br />PURPOSEFUL<br />PROTECTION</span></div><div className="image-label">MADE FOR THE PEOPLE ON THE FRONT LINE</div></div><div className="about-copy"><div className="eyebrow"><i /> A LITTLE ABOUT US</div><h2>Good work begins<br />with <em>feeling safe.</em></h2><p className="about-intro">Since 2018, Sicuro India has helped businesses put the wellbeing of their workforce first.</p><p>We bring quality-focused manufacturing and a careful approach to sourcing together, creating practical safety solutions that people can rely on through the demands of a working day.</p><div className="about-points"><span><b>✓</b> Quality at every stage</span><span><b>✓</b> Made for demanding workplaces</span><span><b>✓</b> A team that stands behind you</span></div><a className="button button-navy" href="#contact">Get to know Sicuro <Arrow diagonal /></a></div></div></section>

      <section className="why-section"><div className="wrap"><div className="why-top"><div><div className="eyebrow eyebrow-light"><i /> THE SICURO STANDARD</div><h2>Confidence in every<br /><em>piece of protection.</em></h2></div><p>When people count on their equipment, the details matter. We keep the details in focus.</p></div><div className="why-grid"><article className="why-card"><span className="line-icon">◎</span><span className="why-no">01 / QUALITY</span><h3>Assured quality</h3><p>Careful checks help keep every product up to the job it is made for.</p></article><article className="why-card"><span className="line-icon">✳</span><span className="why-no">02 / PROGRESS</span><h3>Innovation & care</h3><p>Thoughtful materials and design keep protection practical at work.</p></article><article className="why-card"><span className="line-icon">◒</span><span className="why-no">03 / COMFORT</span><h3>Made to move</h3><p>Comfortable, durable gear helps people focus on the work ahead.</p></article><article className="why-card"><span className="line-icon">↗</span><span className="why-no">04 / PARTNERSHIP</span><h3>Here when it matters</h3><p>Responsive support keeps your team moving with confidence.</p></article></div></div></section>

      <section className="section industries-section" id="industries"><div className="wrap"><div className="section-head industry-head"><div><div className="eyebrow"><i /> WHERE WE WORK</div><h2>Different work.<br /><em>One shared priority.</em></h2></div><p className="industries-note">Supporting the teams who build, make, move and keep essential industries running.</p></div><div className="industry-grid">{industries.map((item, index) => <a className={`industry-card${index === 0 ? " industry-large" : ""}`} href="#contact" key={item.title}><img src={photo(item.image, 820)} alt={`${item.title} workplace`} loading="lazy" /><span className="industry-overlay" /><span className="industry-copy"><small>0{index + 1} / SECTOR</small><strong>{item.title}</strong></span><span className="industry-go"><Arrow diagonal /></span></a>)}</div></div></section>

      <section className="featured-section" id="featured"><div className="wrap"><div className="featured-top"><div><div className="eyebrow eyebrow-light"><i /> GOOD GEAR. BETTER WORKDAYS.</div><h2>Made to show up<br /><em>when it counts.</em></h2></div><div className="featured-right"><p>Explore a few essentials from our range. Looking for something specific? Our team can help you find the right fit.</p><a className="text-link text-link-light" href="#contact">Ask about our range <Arrow diagonal /></a></div></div><div className="product-grid">{products.map((product, index) => <article className="product-card" key={product.name}><a href="#contact" className="product-image"><img src={photo(product.image, 720)} alt={product.name} loading="lazy" /><span className="product-count">0{index + 1}</span><span className="product-enquire">Enquire <Arrow diagonal /></span></a><div className="product-detail"><span>{product.type}</span><a href="#contact"><h3>{product.name}</h3><Arrow diagonal /></a></div></article>)}</div></div></section>

      <section className="clients-section"><div className="wrap"><div className="client-head"><div><div className="eyebrow"><i /> GOOD COMPANY</div><h2>Trusted to help teams<br /><em>get the job done.</em></h2></div><p>We’re proud to work alongside businesses that put people and safety first.</p></div><div className="client-grid" aria-label="Client logo placeholders"><span className="client-logo logo-word">NEX<span>BUILD</span></span><span className="client-logo logo-mark"><b>◈</b> ARCADIA</span><span className="client-logo logo-strong">VANTAGE<small>INDUSTRIES</small></span><span className="client-logo logo-serif">AURORA</span><span className="client-logo logo-box"><b>H</b> HORIZON</span><span className="client-logo logo-wide">PRIME<span>INFRA</span></span></div><p className="client-placeholder-note">Client names shown as illustrative placeholders.</p></div></section>

      <section className="cta-band"><div className="cta-texture" /><div className="wrap cta-inner"><div className="eyebrow eyebrow-light"><i /> YOUR PEOPLE ARE YOUR GREATEST ASSET</div><h2>Safety is not an option.<br /><em>It’s a priority.</em></h2><div className="cta-bottom"><p>Find the right safety solutions<br />for your workforce.</p><a className="button button-white" href="#contact">Request a quote <Arrow diagonal /></a></div></div><span className="cta-cross">+</span></section>

      <section className="contact-section" id="contact"><div className="wrap"><div className="contact-heading"><div><div className="eyebrow"><i /> LET’S GET TO WORK</div><h2>Tell us what your<br /><em>team needs.</em></h2></div><p>Share a few details and our team will help you find the right way forward.</p></div><div className="contact-grid"><form className="contact-form" onSubmit={handleSubmit}><div className="form-row"><label>Your name<input name="name" required placeholder="e.g. Ananya Sharma" /></label><label>Work email<input name="email" type="email" required placeholder="you@company.com" /></label></div><div className="form-row"><label>Phone number<input name="phone" type="tel" placeholder="+91" /></label><label>Company<input name="company" placeholder="Your organisation" /></label></div><label>How can we help?<textarea name="message" required rows={4} placeholder="Tell us a little about your requirements…" /></label><div className="form-submit"><button className="button button-orange" type="submit">Send an enquiry <Arrow diagonal /></button><span>{sent ? "Your email app is opening with your enquiry." : "We’ll be in touch as soon as we can."}</span></div></form><aside className="contact-details"><div className="contact-detail"><span className="detail-label">COME FIND US</span><p>A-104, Block A, Sector 80<br />Noida, Uttar Pradesh 201305<br />India</p><a className="detail-link" href="https://maps.google.com/?q=A-104+Block+A+Sector+80+Noida+Uttar+Pradesh+201305" target="_blank" rel="noreferrer">Get directions <Arrow diagonal /></a></div><div className="contact-detail"><span className="detail-label">SAY HELLO</span><a href="mailto:sales@sicuroindia.com">sales@sicuroindia.com</a><a href="tel:+918826321079">+91 88263 21079</a><a href="tel:+917838396235">+91 78383 96235</a></div><div className="map-card"><div className="map-grid" /><span className="map-pin">✳</span><div className="map-caption"><b>SICURO INDIA</b><span>Sector 80, Noida</span></div><a href="https://maps.google.com/?q=A-104+Block+A+Sector+80+Noida+Uttar+Pradesh+201305" target="_blank" rel="noreferrer" aria-label="Open Sicuro India location in Google Maps"><Arrow diagonal /></a></div></aside></div></div></section>

      <footer className="footer"><div className="wrap"><div className="footer-main"><div className="footer-brand"><Brand light /><p>Thoughtful safety solutions for the people who keep our industries moving.</p><a href="mailto:sales@sicuroindia.com" className="footer-email">sales@sicuroindia.com <Arrow diagonal /></a></div><div className="footer-col"><span className="footer-label">FIND YOUR WAY</span><a href="#about">About us</a><a href="#products">Products</a><a href="#industries">Industries</a><a href="#contact">Contact</a></div><div className="footer-col"><span className="footer-label">EXPLORE PRODUCTS</span>{categories.slice(0, 4).map(item => <a href="#products" key={item.no}>{item.title}</a>)}</div><div className="footer-col footer-contact"><span className="footer-label">SAY HELLO</span><p>A-104, Block A, Sector 80<br />Noida, UP 201305, India</p><a href="tel:+918826321079">+91 88263 21079</a><a href="tel:+917838396235">+91 78383 96235</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SICURO INDIA. MADE WITH PEOPLE IN MIND.</span><span>PROTECT PEOPLE. MOVE INDUSTRY FORWARD.</span><a href="#home">BACK TO TOP ↑</a></div></div></footer>
      <div className="floating-contact" aria-label="Quick contact">
        <a className="floating-action floating-call" href="tel:+918826321079" aria-label="Call Sicuro India at +91 88263 21079" title="Call us">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.32.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.46.57 3.58a1 1 0 0 1-.25 1.02z" /></svg>
        </a>
        <a className="floating-action floating-whatsapp" href="https://wa.me/918826321079" target="_blank" rel="noreferrer" aria-label="Chat with Sicuro India on WhatsApp at +91 88263 21079" title="Chat on WhatsApp">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2a9.7 9.7 0 0 0-8.34 14.65L2.4 21.6l5.08-1.23A9.7 9.7 0 1 0 12 2Zm0 17.64a7.9 7.9 0 0 1-4.02-1.1l-.29-.17-3.01.73.75-2.93-.19-.3A7.9 7.9 0 1 1 12 19.64Zm4.34-5.92c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.15 1.51.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" /></svg>
        </a>
      </div>
    </main>
  );
}
