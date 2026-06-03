'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

// ── Sparkle ───────────────────────────────────────────────────────────────────
function Sparkle({ className = '' }) {
  return (
    <svg className={`sparkle ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0L14.59 8.41 23 11 14.59 13.59 12 22 9.41 13.59 1 11 9.41 8.41z" />
    </svg>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────
const CATEGORIES = ['All', 'Brocolates', 'Sundaes', 'Cakesicles', 'Gelatos', 'Smoothics', 'Cookies', 'Savories'];

const MENU_ITEMS = [
  // ── Brocolates ──
  {
    cat: 'Brocolates', name: 'Biscoff Brocolate', tag: 'BESTSELLER',
    desc: 'White chocolate brownie cubes drizzled with smooth biscoff sauce.',
    price: '₹219',
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Brocolates', name: 'Chocolate Brocolate',
    desc: 'Fudgy brownie cubes topped with rich, classic chocolate sauce.',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Brocolates', name: 'Cookie & Cream Brocolate',
    desc: 'White chocolate brownie cubes drizzled with cookies n cream sauce.',
    price: '₹219',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Brocolates', name: 'Crispello Brocolate',
    desc: 'Chocolate brownies poured over with crispello sauce for a crispy taste.',
    price: '₹219',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Brocolates', name: 'Crunchy Brocolate', tag: 'POPULAR',
    desc: 'White chocolate brownie cubes drizzled with chocolate sauce and topped with kitkat chunks.',
    price: '₹239',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Brocolates', name: 'Nutella Brocolate',
    desc: 'Chocolate brownie cubes generously loaded with nutella on top.',
    price: '₹229',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Brocolates', name: 'Roasted Almond Brocolate',
    desc: 'Chocolate brownie cubes drizzled with chocolate sauce and topped with roasted almonds.',
    price: '₹229',
    image: 'https://images.unsplash.com/photo-1542124948-dc391252a940?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Brocolates', name: 'Triple Layer Brocolate', tag: "CHEF'S PICK",
    desc: 'Triple flavours — chocolate, white chocolate and red velvet brownie cubes layered with rich sauce.',
    price: '₹249',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Brocolates', name: 'White Chocolate Brocolate',
    desc: 'White chocolate brownie cubes with smooth creamy white chocolate poured over.',
    price: '₹219',
    image: 'https://images.unsplash.com/photo-1611145371771-32edf4567f97?w=500&auto=format&fit=crop',
  },

  // ── Sundaes ──
  {
    cat: 'Sundaes', name: 'Biscoff Blast Sundae', tag: 'BESTSELLER',
    desc: 'A decadent sundae loaded with biscoff spread, gelato, and crunchy crumbles.',
    price: '₹249',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Sundaes', name: 'Hot Chocolate Sundae',
    desc: 'Warm rich hot chocolate topped with scoops of gelato and indulgent chocolate sauce.',
    price: '₹259',
    image: 'https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Sundaes', name: 'Nutella Crunch Sundae',
    desc: 'Generous layers of nutella, gelato and crunchy toppings in every bite.',
    price: '₹259',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=500&auto=format&fit=crop',
  },

  // ── Cakesicles ──
  {
    cat: 'Cakesicles', name: 'Biscoff Cakesicle', tag: 'POPULAR',
    desc: 'White chocolate cake slice drenched in smooth biscoff sauce and topped with crunchy crumbles.',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Cakesicles', name: 'Chocolate Cakesicle',
    desc: 'Moist chocolate cake slice topped with warm chocolate sauce and rich chocolate toppings.',
    price: '₹189',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Cakesicles', name: 'Cookie & Cream Cakesicle',
    desc: 'White chocolate cake slice poured over with cookies n cream sauce and topped with crumbles.',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Cakesicles', name: 'Crispello Cakesicle',
    desc: 'Moist chocolate cake slice drizzled with crispello sauce for a light crunch.',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Cakesicles', name: 'Crunchy Cakesicle (Kitkat)',
    desc: 'White chocolate cake slice poured over with rich chocolate sauce and topped with kitkat chunks.',
    price: '₹219',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Cakesicles', name: 'Nutella Cakesicle',
    desc: 'Chocolate cake slice generously poured over with nutella sauce and decadent toppings.',
    price: '₹209',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Cakesicles', name: 'Roasted Almond Cakesicle',
    desc: 'Chocolate cake slice poured over with rich chocolate sauce and topped with roasted almonds.',
    price: '₹219',
    image: 'https://images.unsplash.com/photo-1542124948-dc391252a940?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Cakesicles', name: 'White Chocolate Cakesicle',
    desc: 'Soft white chocolate cake slice finished with creamy white chocolate sauce.',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1611145371771-32edf4567f97?w=500&auto=format&fit=crop',
  },

  // ── Gelatos ──
  {
    cat: 'Gelatos', name: 'Hazelnut Praline', tag: 'OG',
    desc: 'Classic creamy hazelnut praline gelato, rich and nutty.',
    price: '₹179',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Gelatos', name: 'Madagascar Vanilla', tag: 'OG',
    desc: 'Pure Madagascar vanilla bean gelato — smooth, delicate, timeless.',
    price: '₹159',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Gelatos', name: 'Biscoff Gelato', tag: 'SIGNATURE',
    desc: 'Signature biscoff-swirled gelato with that unmistakable caramel crunch.',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Gelatos', name: 'Cheesecake Wild Berry', tag: 'SIGNATURE',
    desc: 'Creamy cheesecake gelato swirled with tangy wild berry compote.',
    price: '₹209',
    image: 'https://images.unsplash.com/photo-1557142046-c704a3adf364?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Gelatos', name: 'Ferrero Rocher', tag: 'SIGNATURE',
    desc: 'Velvety chocolate hazelnut gelato inspired by the iconic Ferrero Rocher.',
    price: '₹219',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Gelatos', name: 'Salted Butter Caramel', tag: 'SIGNATURE',
    desc: 'Buttery caramel gelato with a perfect hint of sea salt.',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Gelatos', name: 'Tiramisu', tag: 'SIGNATURE',
    desc: 'Italian-inspired mascarpone and espresso gelato dusted with cocoa.',
    price: '₹209',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Gelatos', name: 'Sugar Free Chocolate', tag: 'EXCLUSIVE',
    desc: 'Indulgent dark chocolate gelato made without added sugar — guilt-free delight.',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop',
  },

  // ── Smoothics ──
  {
    cat: 'Smoothics', name: 'Biscoff Smoothic', tag: 'BESTSELLER',
    desc: 'Creamy blended smoothie made with rich biscoff spread delivering warm caramelised sweetness.',
    price: '₹189',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Smoothics', name: 'Milo Smoothic',
    desc: 'A chilled creamy milo smoothie with a malty chocolate taste.',
    price: '₹179',
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Smoothics', name: 'Nutella Smoothic',
    desc: 'Thick, chocolatey smoothie blended with nutella for a smooth hazelnut indulgence.',
    price: '₹189',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&auto=format&fit=crop',
  },
  {
    cat: 'Smoothics', name: 'Salted Caramel Smoothic',
    desc: 'Smooth and velvety caramel smoothie with a hint of salt for the perfect balance.',
    price: '₹189',
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500&auto=format&fit=crop',
  },

  // ── Cookies ──
  {
    cat: 'Cookies', name: 'Under Baked Cookie', tag: 'FAN FAVOURITE',
    desc: 'Soft gooey cookie with a melt-in-the-middle texture and rich chocolatey goodness.',
    price: '₹149',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop',
  },

  // ── Savories ──
  {
    cat: 'Savories', name: 'Korean Cheese Bun',
    desc: 'Fluffy bun with a generous filling of silky, mildly sweet cream cheese.',
    price: '₹159',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop',
  },
];

const MENU_WORDS = ['MENU', 'MENU', 'MENU', 'MENU', 'MENU', 'MENU', 'MENU', 'MENU'];

// ── Splash Screen (quick version) ─────────────────────────────────────────────
function SplashScreen({ onDone }) {
  const splashRef  = useRef(null);
  const circleRef  = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    const splash  = splashRef.current;
    const circle  = circleRef.current;
    const tagline = taglineRef.current;
    if (!splash || !circle || !tagline) return;

    circle.style.transform  = 'scale(0.18)';
    circle.style.opacity    = '0';
    tagline.style.opacity   = '0';
    tagline.style.transform = 'translateY(10px)';

    let done = false;
    const timers = [];
    const after  = (ms, fn) => timers.push(setTimeout(fn, ms));

    // Emerge — snappy spring
    after(60, () => {
      circle.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), opacity 0.35s ease';
      circle.style.transform  = 'scale(1)';
      circle.style.opacity    = '1';
    });

    // Tagline drifts in
    after(380, () => {
      tagline.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      tagline.style.opacity    = '1';
      tagline.style.transform  = 'translateY(0)';
    });

    // Tagline out before expand
    after(1100, () => {
      tagline.style.transition = 'opacity 0.18s ease';
      tagline.style.opacity    = '0';
    });

    // Circle rockets out
    after(1250, () => {
      circle.style.transition = 'transform 0.55s cubic-bezier(0.4,0,1,1)';
      circle.style.transform  = 'scale(30)';
    });

    // Fade splash away
    after(1680, () => {
      splash.style.transition = 'opacity 0.25s ease';
      splash.style.opacity    = '0';
    });

    after(1930, () => { if (!done) { done = true; onDone(); } });

    return () => { done = true; timers.forEach(clearTimeout); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={splashRef}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        backgroundColor: '#c8d5b9',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: '1.25rem',
      }}
    >
      <div
        ref={circleRef}
        style={{
          width: 224, height: 224, borderRadius: '50%',
          backgroundColor: '#f0b09a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 12px 48px rgba(0,0,0,0.1)',
          flexShrink: 0,
        }}
      >
        <span style={{ fontFamily: 'var(--font-dancing)', fontSize: '2.8rem', fontWeight: 700, color: '#3d1f0d', lineHeight: 1, userSelect: 'none' }}>
          Tempt.
        </span>
      </div>
      <p
        ref={taglineRef}
        style={{ fontFamily: 'var(--font-dancing)', fontSize: '1.6rem', fontWeight: 700, color: '#3d1f0d', letterSpacing: '0.04em', userSelect: 'none', opacity: 0 }}
      >
        Built for Cravings
      </p>
    </div>
  );
}

// ── Full-page floating dessert background ────────────────────────────────────
const SK = '#9e4e30';
const SV = { fill: 'none', stroke: SK, strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round' };

function FIceCream() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <path d="M30,56 L50,90 L70,56 Z" />
      <line x1="39" y1="63" x2="44" y2="87" /><line x1="57" y1="63" x2="61" y2="87" />
      <line x1="33" y1="72" x2="66" y2="72" /><line x1="34" y1="82" x2="64" y2="82" />
      <path d="M30,56 Q30,18 50,18 Q70,18 70,56" />
      <path d="M50,18 Q47,11 50,7 Q53,11 50,18" />
      <path className="anim-ice-drip" d="M41,56 Q38,62 41,69 Q44,62 41,56" />
    </svg>
  );
}
function FCakeSlice() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <path d="M50,30 L88,82 L12,82 Z" />
      <line x1="20" y1="66" x2="80" y2="66" /><line x1="28" y1="50" x2="72" y2="50" />
      <g className="anim-cake-top">
        <path d="M33,30 Q38,20 43,30 Q48,20 53,30 Q58,20 63,30 Q68,20 67,30" />
        <circle cx="50" cy="16" r="4" />
      </g>
    </svg>
  );
}
function FSundae() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <path d="M22,86 L30,58 L70,58 L78,86 Z" />
      <ellipse cx="50" cy="58" rx="20" ry="4" />
      <line x1="35" y1="86" x2="65" y2="86" /><line x1="42" y1="91" x2="58" y2="91" />
      <circle cx="37" cy="44" r="14" /><circle cx="63" cy="44" r="14" /><circle cx="50" cy="31" r="13" />
      <g className="anim-cherry">
        <path d="M50,18 Q56,10 63,14" /><circle cx="64" cy="15" r="5" />
      </g>
    </svg>
  );
}
function FCupcake() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <path d="M22,85 L28,55 L72,55 L78,85 Z" />
      <line x1="38" y1="55" x2="35" y2="85" /><line x1="50" y1="55" x2="50" y2="85" /><line x1="62" y1="55" x2="65" y2="85" />
      <g className="anim-frost">
        <path d="M22,55 Q22,18 50,18 Q78,18 78,55" />
        <path d="M32,38 Q32,22 50,22 Q68,22 68,38" />
        <path d="M40,28 Q40,24 50,24 Q60,24 60,28" />
        <path d="M46,24 Q50,16 54,24" />
      </g>
    </svg>
  );
}
function FMacaron() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <g className="anim-macaron">
        <path d="M15,47 Q15,14 50,14 Q85,14 85,47" />
        <line x1="15" y1="47" x2="85" y2="47" />
        <path d="M15,53 Q35,60 50,53 Q65,46 85,53 L85,59 Q65,66 50,59 Q35,52 15,59 Z" />
        <line x1="15" y1="59" x2="85" y2="59" />
        <path d="M15,59 Q15,86 50,86 Q85,86 85,59" />
        <circle cx="34" cy="33" r="3" /><circle cx="50" cy="28" r="3" /><circle cx="66" cy="33" r="3" />
      </g>
    </svg>
  );
}
function FBrownie() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <rect x="8" y="18" width="84" height="64" rx="7" />
      <line x1="8" y1="50" x2="92" y2="50" /><line x1="36" y1="18" x2="36" y2="82" /><line x1="64" y1="18" x2="64" y2="82" />
      <circle cx="22" cy="34" r="3" /><circle cx="50" cy="34" r="3" /><circle cx="78" cy="34" r="3" />
      <g className="anim-bite1"><rect x="8"  y="18" width="28" height="32" rx="5" /></g>
      <g className="anim-bite2"><rect x="36" y="18" width="28" height="32" /></g>
      <g className="anim-bite3"><rect x="64" y="18" width="28" height="32" rx="5" /></g>
    </svg>
  );
}
function FCookie() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <g className="anim-cookie">
        <circle cx="50" cy="50" r="38" />
        <circle cx="36" cy="38" r="5" /><circle cx="57" cy="30" r="4" /><circle cx="66" cy="46" r="5" />
        <circle cx="42" cy="60" r="4" /><circle cx="62" cy="62" r="5" /><circle cx="30" cy="58" r="4" /><circle cx="46" cy="74" r="4" />
      </g>
    </svg>
  );
}
function FPopsicle() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <g className="anim-popsicle">
        <rect x="44" y="70" width="12" height="22" rx="3" />
        <rect x="20" y="12" width="60" height="62" rx="12" />
        <path d="M60,12 Q63,6 61,3 Q59,0 57,3 Q55,6 57,12" />
        <path d="M28,35 Q40,30 50,35 Q60,30 72,35" />
        <path d="M28,52 Q40,47 50,52 Q60,47 72,52" />
      </g>
    </svg>
  );
}
function FStrawberry() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <g className="anim-berry">
        <path d="M50,88 Q22,70 20,46 Q20,22 38,20 Q44,18 50,24 Q56,18 62,20 Q80,22 80,46 Q78,70 50,88" />
        <path d="M38,22 Q32,10 40,14 Q43,6 49,18" />
        <path d="M50,18 Q50,6 56,10 Q59,5 63,18" />
        <path d="M62,22 Q68,10 60,14 Q57,6 51,18" />
        <line x1="40" y1="42" x2="42" y2="46" /><line x1="52" y1="36" x2="54" y2="40" /><line x1="44" y1="58" x2="46" y2="62" />
      </g>
    </svg>
  );
}
function FGelato() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <path d="M22,88 L30,56 L70,56 L78,88 Z" />
      <ellipse cx="50" cy="56" rx="20" ry="5" />
      <line x1="40" y1="56" x2="36" y2="88" /><line x1="60" y1="56" x2="64" y2="88" />
      <g className="anim-scoop">
        <path d="M30,56 Q30,18 50,18 Q70,18 70,56" />
        <path d="M36,32 Q50,26 64,32" /><path d="M32,44 Q50,38 68,44" />
      </g>
    </svg>
  );
}
function FChocolate() {
  return (
    <svg viewBox="0 0 100 100" {...SV}>
      <rect x="15" y="22" width="72" height="56" rx="5" />
      <line x1="15" y1="50" x2="87" y2="50" /><line x1="39" y1="22" x2="39" y2="78" /><line x1="63" y1="22" x2="63" y2="78" />
      <path d="M15,22 L7,14 L31,14 L39,22" />
      <path d="M7,14 L7,42 L15,50" /><path d="M31,14 L31,42 L39,50" />
    </svg>
  );
}

const PAGE_ITEMS = [
  // Left edge
  { Comp: FIceCream,   left:'3%',  top:'8vh',   size:72,  opacity:0.25, dur:8.2,  delay:0    },
  { Comp: FCupcake,    left:'2%',  top:'28vh',  size:85,  opacity:0.23, dur:9.0,  delay:1.3  },
  { Comp: FStrawberry, left:'4%',  top:'52vh',  size:58,  opacity:0.25, dur:7.5,  delay:2.5  },
  { Comp: FCookie,     left:'3%',  top:'78vh',  size:65,  opacity:0.24, dur:8.8,  delay:0.8  },
  { Comp: FBrownie,    left:'2%',  top:'105vh', size:78,  opacity:0.23, dur:10.0, delay:3.0  },
  { Comp: FGelato,     left:'4%',  top:'138vh', size:70,  opacity:0.25, dur:7.8,  delay:1.5  },
  { Comp: FChocolate,  left:'3%',  top:'168vh', size:72,  opacity:0.24, dur:9.2,  delay:4.0  },
  // Right edge
  { Comp: FCakeSlice,  left:'87%', top:'5vh',   size:78,  opacity:0.24, dur:9.2,  delay:0.5  },
  { Comp: FMacaron,    left:'85%', top:'25vh',  size:62,  opacity:0.25, dur:7.2,  delay:2.0  },
  { Comp: FSundae,     left:'82%', top:'48vh',  size:90,  opacity:0.23, dur:8.5,  delay:0.3  },
  { Comp: FPopsicle,   left:'87%', top:'74vh',  size:55,  opacity:0.24, dur:9.8,  delay:1.8  },
  { Comp: FIceCream,   left:'85%', top:'102vh', size:65,  opacity:0.24, dur:7.5,  delay:3.5  },
  { Comp: FStrawberry, left:'86%', top:'135vh', size:55,  opacity:0.25, dur:8.0,  delay:4.2  },
  { Comp: FCupcake,    left:'84%', top:'165vh', size:70,  opacity:0.23, dur:9.5,  delay:2.2  },
  // Inner sides — top area, avoiding center text
  { Comp: FPopsicle,   left:'18%', top:'6vh',   size:45,  opacity:0.22, dur:6.8,  delay:1.0  },
  { Comp: FMacaron,    left:'72%', top:'8vh',   size:52,  opacity:0.23, dur:7.8,  delay:2.2  },
  { Comp: FCookie,     left:'15%', top:'42vh',  size:52,  opacity:0.22, dur:8.2,  delay:3.2  },
  { Comp: FGelato,     left:'78%', top:'40vh',  size:50,  opacity:0.23, dur:6.5,  delay:0.6  },
  { Comp: FBrownie,    left:'20%', top:'118vh', size:68,  opacity:0.24, dur:9.5,  delay:2.8  },
  { Comp: FCakeSlice,  left:'70%', top:'120vh', size:72,  opacity:0.23, dur:8.8,  delay:1.2  },
];

function FullPageDesserts() {
  return (
    <div aria-hidden="true" style={{ position:'absolute', inset:0, zIndex:0, pointerEvents:'none', overflow:'hidden' }}>
      {PAGE_ITEMS.map(({ Comp, left, top, size, opacity, dur, delay }, i) => (
        <div key={i} style={{
          position: 'absolute', left, top,
          width: size, height: size,
          opacity,
          animation: `floatGentle ${dur}s ease-in-out infinite ${delay}s`,
        }}>
          <Comp />
        </div>
      ))}
    </div>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function MenuPage() {
  const [splashDone, setSplashDone] = useState(false);
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.cat === active);

  return (
    <>
    {!splashDone && <SplashScreen onDone={() => setSplashDone(true)} />}
    <div style={{ backgroundColor: '#f0b09a', position: 'relative' }} className="min-h-screen">
      <FullPageDesserts />
      {/* All page content — z-index: 1 so it sits above the dessert layer */}
      <div className="relative" style={{ zIndex: 1 }}>
      {/* Sticky mini-navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-sm border-b border-terracotta/20" style={{ backgroundColor: 'rgba(240,176,154,0.95)' }}>
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <div style={{
              width: 60, height: 60, borderRadius: '50%',
              backgroundColor: '#fff',
              boxShadow: '0 2px 12px rgba(61,31,13,0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{ fontFamily: 'var(--font-dancing)', fontSize: '1.5rem', fontWeight: 700, color: '#3d1f0d', lineHeight: 1, userSelect: 'none' }}>
                Tempt.
              </span>
            </div>
          </Link>
          <Link
            href="/#reserve"
            className="bg-terracotta text-white font-display text-xs font-bold tracking-widest uppercase px-5 py-2 rounded-full hover:bg-terracotta/90 transition-all"
          >
            RESERVE
          </Link>
        </div>
      </header>

      {/* ── Page title ── */}
      <div className="text-center pt-14 pb-14 px-6 relative min-h-[300px] flex flex-col items-center justify-center">
        <Sparkle className="absolute top-8 left-12 w-7 h-7 text-brown/20 sparkle-delay-1" />
        <Sparkle className="absolute top-6 right-16 w-5 h-5 text-terracotta/30 sparkle" />
        <Sparkle className="absolute bottom-4 left-1/3 w-4 h-4 text-brown/15 sparkle-delay-3" />
        <div className="relative z-10">
          <p className="font-display text-terracotta text-xs font-semibold tracking-[0.3em] uppercase mb-2">Tempt Desserts</p>
          <h1 className="font-display font-bold uppercase text-brown" style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', lineHeight: 1 }}>
            Our Menu
          </h1>
          <p className="font-sans text-brown/55 text-base mt-4 max-w-md mx-auto">
            Everything handcrafted, every day. Ask about our gelato of the week and seasonal specials.
          </p>
        </div>
      </div>

      {/* ── MENU marquee strip ── */}
      <div className="overflow-hidden py-5 select-none border-t border-terracotta/15 border-b border-terracotta/15" aria-hidden="true">
        <div className="flex animate-marquee-menu whitespace-nowrap">
          {[...Array(2)].map((_, g) => (
            <span key={g} className="flex shrink-0">
              {MENU_WORDS.map((word, j) => (
                <span
                  key={j}
                  className="inline-block font-display font-bold uppercase tracking-widest px-6"
                  style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', color: 'rgba(61,31,13,0.18)', lineHeight: 1 }}
                >
                  {word}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── Category tabs ── */}
      <div className="sticky top-14 z-30 backdrop-blur-sm border-b border-terracotta/15" style={{ backgroundColor: 'rgba(240,176,154,0.97)' }}>
        <div className="max-w-7xl mx-auto px-6 overflow-x-auto">
          <div className="flex gap-1 py-3 min-w-max">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`font-display text-xs font-bold tracking-widest uppercase px-5 py-2 rounded-full whitespace-nowrap transition-all ${
                  active === cat
                    ? 'bg-terracotta text-white shadow-sm'
                    : 'text-brown/60 hover:text-brown hover:bg-terracotta/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Items grid inside decorative frame ── */}
      <div className="max-w-7xl mx-auto px-6 py-12 relative">
        {/* Sparkle decorations */}
        <Sparkle className="absolute top-16 left-0 w-8 h-8 text-brown/15 sparkle-delay-2" />
        <Sparkle className="absolute top-1/3 right-0 w-6 h-6 text-terracotta/20 sparkle" />
        <Sparkle className="absolute bottom-1/4 left-0 w-7 h-7 text-brown/12 sparkle-delay-3" />
        <Sparkle className="absolute bottom-16 right-0 w-5 h-5 text-terracotta/15 sparkle-delay-1" />

        {/* Bordered frame */}
        <div
          className="rounded-sm p-6 md:p-10"
          style={{ border: '2px solid rgba(61,31,13,0.18)' }}
        >
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-display text-3xl font-bold uppercase text-brown/40">Nothing here yet</p>
              <p className="font-sans text-sm mt-2 text-brown/35">Check back soon — more is coming.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((item, i) => (
                <article
                  key={`${item.name}-${i}`}
                  className="bg-cream rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {item.tag && (
                      <span className="absolute top-3 left-3 bg-terracotta text-white font-display text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full">
                        {item.tag}
                      </span>
                    )}
                    <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-brown font-display text-sm font-bold px-3 py-1 rounded-full">
                      {item.price}
                    </span>
                  </div>
                  <div className="p-4">
                    {/* Dotted separator */}
                    <div
                      className="w-full mb-3"
                      style={{
                        height: '8px',
                        backgroundImage: 'radial-gradient(circle, rgba(196,98,30,0.35) 1.5px, transparent 1.5px)',
                        backgroundSize: '9px 9px',
                      }}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-base font-bold uppercase text-brown mb-1.5 leading-tight">{item.name}</h3>
                    <p className="font-sans text-xs text-brown/50 leading-relaxed">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Allergen notice */}
        <p className="font-sans text-xs text-brown/35 text-center mt-10">
          Please inform your server of any allergies or dietary requirements. Prices shown are inclusive of taxes.
        </p>
      </div>

      {/* Footer */}
      <footer className="bg-mocha text-white/35 py-6 text-center font-sans text-xs px-6">
        <p>
          &copy; {new Date().getFullYear()} Tempt Desserts &nbsp;·&nbsp;{' '}
          <Link href="/" className="hover:text-white/65 transition-colors">Back to Home</Link>
        </p>
      </footer>
      </div>{/* end content wrapper */}
    </div>
    </>
  );
}
