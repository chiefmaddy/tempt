'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

// ── SVG Sparkle ───────────────────────────────────────────────────────────────
function Sparkle({ className = '' }) {
  return (
    <svg
      className={`sparkle ${className}`}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 0L14.59 8.41 23 11 14.59 13.59 12 22 9.41 13.59 1 11 9.41 8.41z" />
    </svg>
  );
}

// ── Character Reveal ──────────────────────────────────────────────────────────
function CharReveal({ text, tag: Tag = 'span', className = '' }) {
  const [shown, setShown] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setShown(true); obs.disconnect(); }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const words = text.split(' ');
  const wordData = words.map((word, wi) => {
    const startIdx = words.slice(0, wi).reduce((s, w) => s + w.length, 0);
    return {
      word,
      chars: word.split('').map((ch, ci) => ({ ch, delay: (startIdx + ci) * 28 })),
    };
  });

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {wordData.map(({ word, chars }, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden="true">
          {chars.map(({ ch, delay }) => (
            <span key={delay} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}>
              <span
                style={{
                  display: 'inline-block',
                  transform: shown ? 'translateY(0)' : 'translateY(108%)',
                  transition: `transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
                }}
              >
                {ch}
              </span>
            </span>
          ))}
          {wi < wordData.length - 1 && (
            <span style={{ display: 'inline-block', width: '0.3em' }}>&nbsp;</span>
          )}
        </span>
      ))}
    </Tag>
  );
}

// ── Dotted Separator ──────────────────────────────────────────────────────────
function DotLine({ color = 'rgba(196,98,30,0.25)' }) {
  return (
    <div
      className="w-full my-3"
      style={{
        height: '10px',
        backgroundImage: `radial-gradient(circle, ${color} 1.5px, transparent 1.5px)`,
        backgroundSize: '10px 10px',
      }}
      aria-hidden="true"
    />
  );
}

// ── Splash Screen ─────────────────────────────────────────────────────────────
function SplashScreen({ onDone }) {
  const splashRef  = useRef(null);
  const circleRef  = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    const splash  = splashRef.current;
    const circle  = circleRef.current;
    const tagline = taglineRef.current;
    if (!splash || !circle || !tagline) return;

    // Initial state — invisible, tiny
    circle.style.transform  = 'scale(0.18)';
    circle.style.opacity    = '0';
    tagline.style.opacity   = '0';
    tagline.style.transform = 'translateY(10px)';

    let done = false;
    const timers = [];
    const after  = (ms, fn) => timers.push(setTimeout(fn, ms));

    // Emerge: spring into view
    after(80, () => {
      circle.style.transition = 'transform 0.7s cubic-bezier(0.34,1.56,0.64,1), opacity 0.5s ease';
      circle.style.transform  = 'scale(1)';
      circle.style.opacity    = '1';
    });

    // Tagline drifts up into place
    after(520, () => {
      tagline.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
      tagline.style.opacity    = '1';
      tagline.style.transform  = 'translateY(0)';
    });

    // Tagline fades before the big expand
    after(1750, () => {
      tagline.style.transition = 'opacity 0.2s ease';
      tagline.style.opacity    = '0';
    });

    // Circle rockets out to fill the entire screen
    after(1950, () => {
      circle.style.transition = 'transform 0.7s cubic-bezier(0.4,0,1,1)';
      circle.style.transform  = 'scale(30)';
    });

    // Whole splash fades away, revealing the site
    after(2500, () => {
      splash.style.transition = 'opacity 0.35s ease';
      splash.style.opacity    = '0';
    });

    after(2860, () => { if (!done) { done = true; onDone(); } });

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
      {/* Logo circle */}
      <div
        ref={circleRef}
        style={{
          width: 224, height: 224, borderRadius: '50%',
          backgroundColor: '#ffffff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 12px 48px rgba(0,0,0,0.1)',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-dancing)',
            fontSize: '2.8rem', fontWeight: 700,
            color: '#3d1f0d', lineHeight: 1, userSelect: 'none',
          }}
        >
          Tempt.
        </span>
      </div>

      {/* Tagline */}
      <p
        ref={taglineRef}
        style={{
          fontFamily: 'var(--font-dancing)',
          fontSize: '1.6rem', fontWeight: 700,
          color: '#3d1f0d', letterSpacing: '0.04em',
          userSelect: 'none', opacity: 0,
        }}
      >
        Tempt your senses
      </p>
    </div>
  );
}

// ── Social Icons ──────────────────────────────────────────────────────────────
function IconInstagram() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────
const NAV_LEFT  = ['Menu', 'Happenings', 'About'];
const NAV_RIGHT = ['Contact', 'Order Online'];

const HERO_IMAGES = [
  {
    src: '/hero1.jpg',
    alt: 'Tempt signature gelato in a branded cup with wooden spoon and chocolate crumbles',
  },
  {
    src: '/hero2.jpg',
    alt: 'Tempt brocolate — rich dark chocolate with toppings served in a white cup',
  },
  {
    src: '/hero3.jpg',
    alt: 'Tempt cakesicle on a stick coated in chocolate with crushed almonds',
  },
];

const HAPPENINGS = [
  {
    tag: 'EVERY MONDAY',
    title: 'Gelato of the Week',
    desc: 'A brand-new gelato flavour dropped every Monday — handcrafted in small batches. Ask your server.',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&auto=format&fit=crop',
    link: 'Learn More',
  },
  {
    tag: 'EVERY THURSDAY',
    title: 'Brocolate Thursday',
    desc: 'New sauce, new toppings, same legendary brownie magic. Thursdays only — limited portions.',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&auto=format&fit=crop',
    link: 'Learn More',
  },
  {
    tag: 'TUE – THU  3–5 PM',
    title: 'Happy Hour',
    desc: '20% off all gelatos and smoothics every Tuesday to Thursday between 3 PM and 5 PM.',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&auto=format&fit=crop',
    link: 'Learn More',
  },
  {
    tag: 'SAT & SUN',
    title: 'Sundae Sunday',
    desc: 'Weekend-only sundae builds — Biscoff Blast, Nutella Crunch, Hot Chocolate. All loaded up.',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop',
    link: 'Order Now',
  },
];

const MENU_HIGHLIGHTS = [
  {
    tag: 'BESTSELLER',
    name: 'Biscoff Brocolate',
    desc: 'White chocolate brownie cubes drizzled generously with smooth biscoff sauce.',
    price: '₹219',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop',
  },
  {
    tag: "CHEF'S PICK",
    name: 'Triple Layer Brocolate',
    desc: 'Three flavours — chocolate, white chocolate and red velvet brownie cubes layered together.',
    price: '₹249',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop',
  },
  {
    tag: 'SIGNATURE',
    name: 'Biscoff Gelato',
    desc: 'Signature biscoff-swirled gelato with that unmistakable caramel crunch. A Tempt classic.',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&auto=format&fit=crop',
  },
];

const MARQUEE_ITEMS = ['Brocolates', 'Gelatos', 'Cakesicles', 'Sundaes', 'Smoothics', 'Cookies', 'Savories'];

// ── Explore Menu CTA — animated image background ─────────────────────────────
const EXPLORE_IMAGES = [
  'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1542124948-dc391252a940?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1611145371771-32edf4567f97?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=800&auto=format&fit=crop',
];

function MenuCtaBg() {
  const [batch, setBatch] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setBatch(b => (b + 1) % 3), 5000);
    return () => clearInterval(id);
  }, []);

  const batches = [
    EXPLORE_IMAGES.slice(0, 3),
    EXPLORE_IMAGES.slice(3, 6),
    EXPLORE_IMAGES.slice(6, 9),
  ];

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Track: 3 frames, each 100% section width, sitting side by side */}
      <div
        style={{
          display: 'flex',
          width: '300%',
          height: '100%',
          transform: `translateX(${-batch * 33.333}%)`,
          transition: 'transform 0.85s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {batches.map((imgs, bi) => (
          <div key={bi} style={{ width: '33.333%', height: '100%', display: 'flex' }}>
            {imgs.map((src, ii) => (
              <div key={ii} style={{ flex: 1, overflow: 'hidden' }}>
                <img
                  src={src}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
      {/* Overlay so text stays readable */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(25, 8, 0, 0.62)' }} />
    </div>
  );
}

// ── Squiggle underline (hand-drawn SVG) ──────────────────────────────────────
function SquiggleUnderline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 14"
      preserveAspectRatio="none"
      style={{ position: 'absolute', bottom: '-9px', left: 0, width: '100%', height: 12 }}
    >
      <path
        d="M3 9 C18 3, 38 13, 58 7 S98 3, 118 9 S158 14, 178 8 S200 3, 217 7"
        fill="none"
        stroke="#c4621e"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ── Polaroid photo collage ────────────────────────────────────────────────────
function PolaroidCollage() {
  return (
    <div style={{ flexShrink: 0, paddingTop: 24, paddingBottom: 24, paddingRight: 8 }}>
      <div
        style={{
          backgroundColor: '#fff',
          padding: '14px 14px 52px',
          boxShadow: '0 24px 72px rgba(0,0,0,0.28)',
          transform: 'rotate(-6deg)',
          borderRadius: 3,
          width: 'clamp(280px, 36vw, 400px)',
          transition: 'transform 0.4s ease, box-shadow 0.4s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'rotate(-3deg) scale(1.03)';
          e.currentTarget.style.boxShadow = '0 32px 80px rgba(0,0,0,0.32)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'rotate(-6deg)';
          e.currentTarget.style.boxShadow = '0 24px 72px rgba(0,0,0,0.28)';
        }}
      >
        <img
          src="/tempt-store.png"
          alt="Tempt dessert shop — illuminated storefront at night"
          style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }}
        />
      </div>
    </div>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [splashDone, setSplashDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
        }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
    {!splashDone && <SplashScreen onDone={() => setSplashDone(true)} />}
    <div className="bg-mint">
      {/* ══════════════════ NAVBAR ══════════════════ */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-mint/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          {/* Logo — top left, circular badge matching store sign */}
          <Link
            href="/"
            aria-label="Tempt home"
            className="flex-shrink-0 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
            style={{ width: 'clamp(52px,7vw,68px)', height: 'clamp(52px,7vw,68px)' }}
          >
            <span
              className="text-brown leading-none select-none"
              style={{ fontFamily: 'var(--font-dancing)', fontSize: 'clamp(1.05rem,2.2vw,1.45rem)', fontWeight: 700 }}
            >
              Tempt.
            </span>
          </Link>

          {/* Right nav — all links + RESERVE */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {[...NAV_LEFT, ...NAV_RIGHT].map(item => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="font-display text-xs font-semibold tracking-widest uppercase text-brown/65 hover:text-brown transition-colors"
              >
                {item}
              </Link>
            ))}
            <a
              href="#reserve"
              className="bg-terracotta text-white font-display text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full hover:bg-terracotta/90 transition-all hover:scale-105"
            >
              RESERVE
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1 text-brown"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`block w-6 h-0.5 bg-current transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-current transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-current transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden bg-mint/98 overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96 border-t border-brown/10' : 'max-h-0'}`}>
          <div className="px-6 py-5 flex flex-col gap-4">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center rounded-full bg-white shadow-md mb-1"
              style={{ width: 56, height: 56 }}
            >
              <span className="text-brown leading-none" style={{ fontFamily: 'var(--font-dancing)', fontSize: '1.1rem', fontWeight: 700 }}>
                Tempt.
              </span>
            </Link>
            {[...NAV_LEFT, ...NAV_RIGHT].map(item => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="font-display text-sm font-bold tracking-widest uppercase text-brown hover:text-terracotta transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
            <a
              href="#reserve"
              className="mt-2 bg-terracotta text-white font-display text-xs font-bold tracking-widest uppercase px-5 py-3 rounded-full text-center"
              onClick={() => setMenuOpen(false)}
            >
              RESERVE
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ══════════════════ HERO HEADLINE ══════════════════ */}
        <section
          className="relative overflow-hidden w-full"
          style={{
            backgroundImage: 'radial-gradient(ellipse at 55% 45%, #dcebd0 0%, #c8dabe 50%, #b4c8a0 100%)',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '100% 100%',
            minHeight: 'clamp(580px, 88vh, 820px)',
            display: 'flex',
            alignItems: 'center',
          }}
          aria-label="Hero headline"
        >
          {/* Sparkles — corners */}
          <Sparkle className="absolute top-10 left-7  w-7 h-7 text-terracotta/35 sparkle" />
          <Sparkle className="absolute top-16 right-10 w-5 h-5 text-brown/20    sparkle-delay-1" />
          <Sparkle className="absolute bottom-10 left-14 w-4 h-4 text-terracotta/25 sparkle-delay-3" />
          <Sparkle className="absolute bottom-12 right-7  w-8 h-8 text-brown/15    sparkle-delay-2" />

          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-16 md:pt-24 md:pb-20">
            <div className="grid grid-cols-1 md:grid-cols-[54%_46%] gap-10 md:gap-8 items-center">

              {/* LEFT — headline + subheading */}
              <div
                style={{
                  opacity: splashDone ? 1 : 0,
                  transform: splashDone ? 'translateX(0)' : 'translateX(-60px)',
                  transition: 'opacity 0.85s ease 0.1s, transform 0.85s cubic-bezier(0.22,1,0.36,1) 0.1s',
                }}
              >
                <h1
                  className="font-display font-bold text-brown uppercase mb-7"
                  style={{ fontSize: 'clamp(3rem, 7vw, 5.8rem)', lineHeight: 0.93, letterSpacing: '-0.01em' }}
                >
                  <span className="block">Handcrafted</span>
                  <span className="relative inline-block">
                    Desserts,
                    <SquiggleUnderline />
                  </span>
                  <span className="block mt-2">Made Daily</span>
                </h1>

                <p
                  className="font-sans text-brown/58 leading-relaxed max-w-sm"
                  style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)', fontWeight: 300 }}
                >
                  Every broColate, gelato scoop, and cakesicle<br />
                  crafted fresh — just for you.
                </p>
              </div>

              {/* RIGHT — polaroid collage */}
              <div
                className="flex items-center justify-center md:justify-start"
                style={{
                  opacity: splashDone ? 1 : 0,
                  transform: splashDone ? 'translateX(0)' : 'translateX(60px)',
                  transition: 'opacity 0.85s ease 0.28s, transform 0.85s cubic-bezier(0.22,1,0.36,1) 0.28s',
                }}
              >
                <PolaroidCollage />
              </div>

            </div>
          </div>
        </section>

        {/* ══════════════════ HERO — 3 side-by-side images ══════════════════ */}
        <section
          className="relative pt-20 pb-10 px-4 md:px-8 min-h-screen flex flex-col items-center justify-center overflow-hidden"
          aria-label="Hero"
        >
          {/* Sparkle decorations */}
          <Sparkle className="absolute top-28 left-6 w-6 h-6 text-terracotta/35 sparkle-delay-1" />
          <Sparkle className="absolute top-36 right-10 w-5 h-5 text-brown/20 sparkle-delay-2" />
          <Sparkle className="absolute bottom-24 left-14 w-4 h-4 text-terracotta/25 sparkle" />
          <Sparkle className="absolute bottom-36 right-6 w-7 h-7 text-brown/15 sparkle-delay-3" />
          <Sparkle className="absolute top-1/2 left-4 w-3 h-3 text-terracotta/20 sparkle-delay-2" />

          {/* 3-image layout */}
          <div className="relative w-full max-w-6xl">
            <div className="flex gap-2 md:gap-3 items-end justify-center">
              {/* Left — shorter */}
              <div
                className="flex-1 overflow-hidden rounded-md group"
                style={{ height: 'clamp(260px, 55vh, 560px)' }}
              >
                <img
                  src={HERO_IMAGES[0].src}
                  alt={HERO_IMAGES[0].alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  fetchPriority="high"
                  loading="eager"
                />
              </div>
              {/* Centre — taller */}
              <div
                className="flex-1 overflow-hidden rounded-md group"
                style={{ height: 'clamp(320px, 70vh, 700px)' }}
              >
                <img
                  src={HERO_IMAGES[1].src}
                  alt={HERO_IMAGES[1].alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  fetchPriority="high"
                  loading="eager"
                />
              </div>
              {/* Right — shorter */}
              <div
                className="flex-1 overflow-hidden rounded-md group"
                style={{ height: 'clamp(260px, 55vh, 560px)' }}
              >
                <img
                  src={HERO_IMAGES[2].src}
                  alt={HERO_IMAGES[2].alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
              </div>
            </div>

          </div>

          {/* Subtitle */}
          <p className="mt-8 font-sans text-brown/55 text-xs md:text-sm tracking-[0.3em] uppercase text-center fade-up">
            Brocolates &nbsp;·&nbsp; Gelatos &nbsp;·&nbsp; Cakesicles &nbsp;·&nbsp; Sundaes &nbsp;·&nbsp; Smoothics
          </p>
        </section>

        {/* ══════════════════ EXPLORE MENU CTA ══════════════════ */}
        <section className="py-24 px-6 relative overflow-hidden min-h-[380px] flex items-center justify-center" aria-label="Explore Menu">
          <MenuCtaBg />
          <Sparkle className="absolute top-5 right-20 w-9 h-9 text-white/25 sparkle" />
          <Sparkle className="absolute bottom-5 left-12 w-6 h-6 text-white/20 sparkle-delay-2" />
          <Sparkle className="absolute top-1/2 right-6 w-5 h-5 text-white/15 sparkle-delay-3" />

          <div className="relative z-10 max-w-4xl mx-auto text-center fade-up">
            <CharReveal
              text="Explore the Menu"
              tag="h2"
              className="font-display font-bold text-white uppercase leading-tight mb-8"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
            />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/menu"
                className="bg-white text-terracotta font-display font-bold text-xs tracking-widest uppercase px-10 py-4 rounded-full hover:bg-white/90 transition-all hover:scale-105"
              >
                VIEW MENU
              </Link>
              <a
                href="#reserve"
                className="bg-transparent border-2 border-white text-white font-display font-bold text-xs tracking-widest uppercase px-10 py-4 rounded-full hover:bg-white/10 transition-all"
              >
                RESERVE A TABLE
              </a>
            </div>
          </div>
        </section>

        {/* ══════════════════ MARQUEE STRIP ══════════════════ */}
        <div className="bg-brown overflow-hidden py-4 select-none" aria-hidden="true">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(4)].map((_, g) => (
              <span key={g} className="flex items-center shrink-0">
                {MARQUEE_ITEMS.map((item, j) => (
                  <span key={j} className="inline-flex items-center gap-6 px-8">
                    <span className="font-display text-base font-semibold tracking-widest uppercase text-cream/75">
                      {item}
                    </span>
                    <span className="text-cream/30 text-xs">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ══════════════════ HAPPENINGS ══════════════════ */}
        <section
          className="py-24 px-6 relative overflow-hidden"
          style={{ backgroundColor: '#e4d5b4' }}
          id="events"
          aria-label="Happenings"
        >
          <Sparkle className="absolute top-10 right-16 w-9 h-9 text-terracotta/20 sparkle" />
          <Sparkle className="absolute bottom-14 left-10 w-6 h-6 text-brown/20 sparkle-delay-1" />
          <Sparkle className="absolute top-1/3 right-6 w-5 h-5 text-terracotta/15 sparkle-delay-3" />
          <Sparkle className="absolute top-1/2 left-4 w-4 h-4 text-brown/15 sparkle-delay-2" />

          <div className="max-w-7xl mx-auto">
            <div className="mb-14 fade-up">
              <CharReveal
                text="happenings"
                tag="h2"
                className="font-display font-bold uppercase text-terracotta"
                style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: 1 }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HAPPENINGS.map((ev, i) => (
                <article
                  key={i}
                  className="bg-cream rounded-md overflow-hidden shadow-sm hover:shadow-lg transition-shadow transition-transform duration-300 hover:-translate-y-1 fade-up group"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-display text-terracotta text-[10px] font-semibold tracking-[0.25em] uppercase mb-2">
                      {ev.tag}
                    </p>
                    <DotLine color="rgba(196,98,30,0.3)" />
                    <h3 className="font-display text-xl font-bold uppercase text-brown mt-3 mb-2">
                      {ev.title}
                    </h3>
                    <p className="font-sans text-sm text-brown/60 leading-relaxed mb-4">{ev.desc}</p>
                    <DotLine color="rgba(196,98,30,0.2)" />
                    <a
                      href="#"
                      className="font-display text-terracotta text-[11px] font-bold tracking-widest uppercase hover:underline"
                    >
                      {ev.link} →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════ MENU HIGHLIGHTS ══════════════════ */}
        <section
          className="py-24 bg-mint px-6 relative overflow-hidden"
          id="menu-preview"
          aria-label="Our Favourites"
        >
          <Sparkle className="absolute top-10 left-8 w-7 h-7 text-terracotta/20 sparkle-delay-2" />
          <Sparkle className="absolute bottom-16 right-10 w-9 h-9 text-brown/15 sparkle-delay-1" />
          <Sparkle className="absolute top-1/2 right-4 w-5 h-5 text-terracotta/15 sparkle-delay-3" />

          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14 fade-up">
              <p className="font-display text-terracotta text-xs font-semibold tracking-[0.3em] uppercase mb-3">
                Taste the Temptation
              </p>
              <CharReveal
                text="Our Favourites"
                tag="h2"
                className="font-display font-bold uppercase text-brown"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
              />
            </div>

            <div className="grid md:grid-cols-3 gap-7 mb-14">
              {MENU_HIGHLIGHTS.map((item, i) => (
                <article
                  key={i}
                  className="group bg-cream rounded-md overflow-hidden shadow-sm hover:shadow-xl transition-shadow transition-transform duration-300 hover:-translate-y-1.5 fade-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 bg-terracotta text-white font-display text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <DotLine color="rgba(196,98,30,0.25)" />
                    <div className="flex items-start justify-between gap-3 mt-1 mb-2">
                      <h3 className="font-display text-xl font-bold uppercase text-brown">{item.name}</h3>
                      <span className="font-display text-xl text-terracotta font-bold shrink-0">{item.price}</span>
                    </div>
                    <p className="font-sans text-sm text-brown/55 leading-relaxed">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center fade-up">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-terracotta text-white font-display font-bold text-xs tracking-widest uppercase px-10 py-4 rounded-full hover:bg-terracotta/90 transition-all hover:scale-105"
              >
                VIEW FULL MENU →
              </Link>
            </div>
          </div>
        </section>

        {/* ══════════════════ ABOUT ══════════════════ */}
        <section
          className="py-24 relative overflow-hidden"
          style={{ backgroundColor: '#bdd4b4' }}
          id="about"
          aria-label="Our Story"
        >
          <Sparkle className="absolute top-8 right-10 w-10 h-10 text-terracotta/20 sparkle" />
          <Sparkle className="absolute bottom-10 left-8 w-7 h-7 text-brown/15 sparkle-delay-2" />
          <Sparkle className="absolute top-1/3 left-1/4 w-5 h-5 text-terracotta/12 sparkle-delay-3" />
          <Sparkle className="absolute bottom-1/3 right-1/4 w-4 h-4 text-brown/10 sparkle-delay-1" />

          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative fade-up">
                <div className="overflow-hidden rounded-md group">
                  <img
                    src="/our-story.png"
                    alt="Inside Tempt dessert cafe — warm, inviting interior"
                    className="w-full object-cover aspect-[3/4] group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-terracotta text-white rounded-md p-5 shadow-xl hidden md:block">
                  <p className="font-display text-4xl font-bold">5+</p>
                  <p className="font-sans text-sm mt-0.5 text-white/75">Years of sweetness</p>
                </div>
              </div>

              <div className="fade-up" style={{ transitionDelay: '120ms' }}>
                <p className="font-display text-terracotta text-xs font-semibold tracking-[0.3em] uppercase mb-4">
                  Our Story
                </p>
                <CharReveal
                  text="Made with love served with style"
                  tag="h2"
                  className="font-display font-bold uppercase text-brown mb-6 leading-tight"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
                />
                <p className="font-sans text-brown/65 text-base leading-relaxed mb-5">
                  Tempt was born from a simple belief — a perfect dessert can transform any moment. We handcraft every brocolate, every gelato scoop, and every cakesicle with real care and passion.
                </p>
                <p className="font-sans text-brown/65 text-base leading-relaxed mb-10">
                  From our signature Biscoff Brocolate to our rotating gelato of the week, everything at Tempt is made to — well — tempt you back for more.
                </p>

                <div className="flex gap-10 mb-10">
                  {[['12K+', 'Happy Guests'], ['50+', 'Menu Items'], ['100%', 'Handcrafted']].map(([num, label]) => (
                    <div key={label}>
                      <p className="font-display text-3xl text-terracotta font-bold">{num}</p>
                      <p className="font-sans text-xs text-brown/55 mt-1 uppercase tracking-wider">{label}</p>
                    </div>
                  ))}
                </div>

                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 bg-terracotta text-white font-display font-bold text-xs tracking-widest uppercase px-8 py-3.5 rounded-full hover:bg-terracotta/90 transition-all hover:scale-105"
                >
                  EXPLORE OUR MENU →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════ RESERVATION ══════════════════ */}
        <section
          className="py-24 px-6 relative overflow-hidden"
          style={{ backgroundColor: '#f5c9b8' }}
          id="reserve"
          aria-label="Reserve"
        >
          <Sparkle className="absolute top-8 left-16 w-9 h-9 text-terracotta/30 sparkle-delay-1" />
          <Sparkle className="absolute bottom-8 right-20 w-7 h-7 text-brown/20 sparkle-delay-3" />
          <Sparkle className="absolute top-1/2 left-8 w-5 h-5 text-terracotta/20 sparkle" />
          <Sparkle className="absolute top-1/3 right-10 w-6 h-6 text-brown/15 sparkle-delay-2" />

          <div className="max-w-2xl mx-auto text-center fade-up">
            <p className="font-display text-terracotta text-xs font-semibold tracking-[0.3em] uppercase mb-4">
              Come Visit Us
            </p>
            <CharReveal
              text="Book a Table"
              tag="h2"
              className="font-display font-bold uppercase text-brown leading-tight mb-6"
              style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}
            />
            <p className="font-sans text-brown/60 text-base mb-10">
              Reserve your spot for a memorable dessert experience. Walk-ins always welcome.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#"
                className="bg-terracotta text-white font-display font-bold text-xs tracking-widest uppercase px-10 py-4 rounded-full hover:bg-terracotta/90 transition-all hover:scale-105"
              >
                RESERVE ONLINE
              </a>
              <a
                href="tel:+919884978887"
                className="bg-white text-brown font-display font-bold text-xs tracking-widest uppercase px-10 py-4 rounded-full hover:bg-white/80 transition-all"
              >
                CALL US
              </a>
            </div>
          </div>
        </section>

        {/* ══════════════════ LOCATION / MAP ══════════════════ */}
        <section
          className="relative overflow-hidden"
          style={{ backgroundColor: '#1a0a00' }}
          id="location"
          aria-label="Find Us"
        >
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-10 items-stretch">

              {/* ── Left: info panel ── */}
              <div className="flex flex-col justify-center gap-7">
                <div>
                  <p className="font-display text-terracotta text-xs font-semibold tracking-[0.3em] uppercase mb-3">
                    Our Location
                  </p>
                  <h2
                    className="font-display font-bold uppercase text-white leading-tight"
                    style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)' }}
                  >
                    Find Us
                  </h2>
                </div>

                <address className="not-italic font-sans space-y-4">
                  {/* Address */}
                  <div className="flex items-start gap-3 text-white/55">
                    <svg className="w-4 h-4 mt-0.5 shrink-0 text-terracotta" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
                    </svg>
                    <p className="leading-relaxed text-sm">
                      36, 2nd Avenue, AF Block,<br />
                      Anna Nagar, Chennai – 600 040
                    </p>
                  </div>
                  {/* Phone */}
                  <div className="flex items-center gap-3 text-white/55">
                    <svg className="w-4 h-4 shrink-0 text-terracotta" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.18 21 3 13.82 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.21 2.2z"/>
                    </svg>
                    <a
                      href="tel:+919884978887"
                      className="text-sm hover:text-white transition-colors"
                    >
                      +91 98849 78887
                    </a>
                  </div>
                  {/* Hours */}
                  <div className="flex items-start gap-3 text-white/55">
                    <svg className="w-4 h-4 mt-0.5 shrink-0 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                    </svg>
                    <div className="text-sm space-y-1">
                      <p><span className="text-white/35">Mon – Fri</span>&nbsp;&nbsp;<span className="text-white/75">3:00 PM – 10:00 PM</span></p>
                      <p><span className="text-white/35">Sat – Sun</span>&nbsp;&nbsp;<span className="text-white/75">10:00 AM – 11:00 PM</span></p>
                    </div>
                  </div>
                </address>

                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=13.0850839,80.2049556"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-terracotta text-white font-display font-bold text-xs tracking-widest uppercase px-8 py-3.5 rounded-full hover:bg-terracotta/90 transition-all hover:scale-105 self-start"
                >
                  GET DIRECTIONS →
                </a>
              </div>

              {/* ── Right: embedded map (click → Google Maps directions) ── */}
              <div
                className="relative rounded-2xl overflow-hidden shadow-2xl"
                style={{ minHeight: 360 }}
              >
                {/* Invisible overlay — entire map click opens directions */}
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=13.0850839,80.2049556"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get directions to Tempt on Google Maps"
                  className="absolute inset-0 z-10"
                />
                {/* Directions badge (top-right corner) */}
                <span
                  className="absolute top-3 right-3 z-20 pointer-events-none flex items-center gap-1.5 bg-terracotta text-white font-display text-xs tracking-widest uppercase px-4 py-2 rounded-full shadow-lg"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
                  </svg>
                  Get Directions ↗
                </span>
                <iframe
                  src="https://maps.google.com/maps?q=13.0850839,80.2049556&output=embed&z=17"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 360, display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Tempt dessert shop location"
                />
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ══════════════════ FOOTER ══════════════════ */}
      <footer className="bg-mocha pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Follow Along heading */}
          <div className="text-center mb-12 relative">
            <Sparkle className="absolute top-0 left-1/4 w-6 h-6 text-yellow/50 sparkle" />
            <Sparkle className="absolute top-2 right-1/4 w-5 h-5 text-yellow/40 sparkle-delay-1" />
            <CharReveal
              text="Follow Along"
              tag="h3"
              className="font-display font-bold uppercase text-yellow"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            />
            <div className="flex justify-center gap-4 mt-5">
              {[
                { href: 'https://www.instagram.com/tempt_annanagar/', label: 'Instagram', icon: <IconInstagram /> },
                { href: 'https://facebook.com',  label: 'Facebook',  icon: <IconFacebook /> },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:border-yellow/60 hover:text-yellow transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <p className="font-display text-white text-xs font-semibold tracking-widest uppercase mb-5">Menu</p>
              <ul className="space-y-3 font-sans text-sm text-white/40">
                {['Brocolates', 'Gelatos', 'Cakesicles', 'Sundaes', 'Smoothics'].map(link => (
                  <li key={link}>
                    <Link href="/menu" className="hover:text-white/75 transition-colors">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-display text-white text-xs font-semibold tracking-widest uppercase mb-5">Visit</p>
              <ul className="space-y-3 font-sans text-sm text-white/40">
                {['Reservation', 'Happenings', 'Private Events', 'Gift Cards', 'Catering'].map(link => (
                  <li key={link}>
                    <a href="#" className="hover:text-white/75 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-display text-white text-xs font-semibold tracking-widest uppercase mb-5">Hours</p>
              <ul className="space-y-2.5 font-sans text-sm">
                {[['Mon – Fri', '11am – 10pm'], ['Saturday', '10am – 11pm'], ['Sunday', '10am – 9pm']].map(([day, hrs]) => (
                  <li key={day} className="flex justify-between gap-4">
                    <span className="text-white/40">{day}</span>
                    <span className="text-white/75">{hrs}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-display text-white text-xs font-semibold tracking-widest uppercase mb-5">Contact</p>
              <address className="not-italic font-sans text-sm text-white/40 space-y-3">
                <p className="leading-relaxed">36, 2nd Avenue, AF Block,<br />Anna Nagar, Chennai – 600 040</p>
                <p><a href="tel:+919884978887" className="hover:text-white/75 transition-colors">+91 98849 78887</a></p>
                <p><a href="https://www.instagram.com/tempt_annanagar/" target="_blank" rel="noopener noreferrer" className="hover:text-white/75 transition-colors">@tempt_annanagar</a></p>
              </address>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-xs text-white/20">
            <p>&copy; {new Date().getFullYear()} Tempt. All rights reserved.</p>
            <div className="flex gap-6">
              {['Privacy Policy', 'Accessibility', 'Sitemap'].map(l => (
                <a key={l} href="#" className="hover:text-white/50 transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
