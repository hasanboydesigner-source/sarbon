import { useState, useEffect, useRef } from 'react'
import { translations } from './translations'
import './index.css'

const heroImg    = 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2074&auto=format&fit=crop'
const cuisineImg = 'https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop'
const hallSmall  = 'https://images.unsplash.com/photo-1549416878-b9ca35c2d47a?q=80&w=1974&auto=format&fit=crop'
const chefImg    = 'https://images.unsplash.com/photo-1577219491135-ce391730fbaf?q=80&w=1920&auto=format&fit=crop'

// ─── Premium Icons (react-icons / Phosphor) ───────────────────────────────────
import {
  // Navigation & UI
  PiX,
  PiArrowRightBold,
  PiCaretLeftBold,
  PiCaretRightBold,
  PiChatTeardropDots,
  PiPaperPlaneTilt,
  // Pillars / Features
  PiBuildings,
  PiForkKnife,
  PiHandshake,
  PiMusicNotesBold,
  PiChefHatBold,
  PiSparkleBold,
  // Calculator event types
  PiHeartFill,
  PiSunFill,
  PiBuildingsFill,
  PiCrownFill,
  // Chatbot
  PiRobot,
  PiChatCircleDotsFill,
  PiUserCircleFill,
  // Footer contact
  PiMapPin,
  PiPhoneCall,
  PiEnvelope,
} from 'react-icons/pi'

/* Single global observer - no hook violations */
function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!els.length) return
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target) } })
  }, { threshold: 0.08 })
  els.forEach(el => obs.observe(el))
  return () => obs.disconnect()
}

function SectionHeader({ label, title, subtitle, light }) {
  return (
    <div className="section-header reveal">
      {label && <span className="label">{label}</span>}
      <h2 className={`title${light ? ' gold-text' : ''}`}>{title}</h2>
      <span className="ornament">✦</span>
      {subtitle && <p className="subtitle mx-auto">{subtitle}</p>}
    </div>
  )
}

export default function App() {
  const [lang, setLang]         = useState('uz')
  const [scrolled, setScrolled] = useState(false)
  const t = translations[lang]

  const [activeGalleryTab, setActiveGalleryTab] = useState(0);
  const [layoutGuests, setLayoutGuests] = useState(156);

  /* Calculator */
  const [calcStep, setCalcStep]     = useState(1)
  const [calcType, setCalcType]     = useState(null)
  const [calcGuests, setCalcGuests] = useState(150)
  const [calcMenu, setCalcMenu]     = useState(null)
  const totalPrice = (calcMenu !== null && calcType)
    ? (t.calculator.menus[calcMenu].price * calcGuests).toLocaleString()
    : null

  /* FAQ */
  const [openFaq, setOpenFaq] = useState(null)

  /* Chatbot */
  const [chatOpen, setChatOpen]   = useState(false)
  const [chatStep, setChatStep]   = useState(0)
  const [messages, setMessages]   = useState([])
  const [userInput, setUserInput] = useState('')
  const msgEndRef = useRef(null)

  /* Scroll observer */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  /* Re-run reveal whenever lang changes (re-render) */
  useEffect(() => {
    const cancel = setTimeout(() => initReveal(), 100)
    return () => clearTimeout(cancel)
  }, [lang, calcStep, openFaq])

  /* Init chatbot */
  useEffect(() => {
    if (chatOpen && messages.length === 0) {
      setMessages([{ from: 'bot', text: t.chat.welcome }])
    }
  }, [chatOpen])

  /* Chat scroll */
  useEffect(() => { msgEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  /* Reset calc when lang changes */
  useEffect(() => {
    setCalcStep(1); setCalcType(null); setCalcMenu(null); setCalcGuests(150)
  }, [lang])

  function sendChat(e) {
    e?.preventDefault()
    const txt = userInput.trim()
    if (!txt) return
    setMessages(m => [...m, { from: 'user', text: txt }])
    setUserInput('')
    const replies = [t.chat.name, t.chat.phone, t.chat.date, t.chat.thanks]
    const reply   = replies[Math.min(chatStep, replies.length - 1)]
    setTimeout(() => {
      setMessages(m => [...m, { from: 'bot', text: reply }])
      setChatStep(s => Math.min(s + 1, replies.length - 1))
    }, 800)
  }

  /* Cursor & Glow Tracking */
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouse = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      // Update global glow variables for card-glow effect
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const eventIcons = [<PiHeartFill size={36} />, <PiSunFill size={36} />, <PiBuildingsFill size={36} />, <PiCrownFill size={36} />]

  return (
    <div className="elite-app">
      {/* ═══════════════ CUSTOM CURSOR ═══════════════ */}
      <div 
        className="custom-cursor" 
        style={{ 
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`
        }} 
      />

      {/* ═══════════════ NAV ═══════════════ */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav__inner">
          <a href="#top" className="nav__logo">
            <div className="nav__logo-img"><img src="/assests/logo.svg" alt="Sarbon Logo" /></div>
          </a>
          <ul className="nav__links">
            <li><a href="#about"      className="nav__link">{t.nav.hall}</a></li>
            <li><a href="#services"   className="nav__link">{t.services.title}</a></li>
            <li><a href="#layout"     className="nav__link">{t.layout.title}</a></li>
            <li><a href="#calculator" className="nav__link">{t.nav.calculator}</a></li>
            <li><a href="#gallery"    className="nav__link">{t.gallery.title}</a></li>
            <li><a href="#contact"    className="nav__link">{t.nav.contact}</a></li>
          </ul>
          <div className="nav__lang">
            <button className={lang === 'ru' ? 'active' : ''} onClick={() => setLang('ru')}>RU</button>
            <span>|</span>
            <button className={lang === 'uz' ? 'active' : ''} onClick={() => setLang('uz')}>UZ</button>
          </div>
        </div>
      </nav>

      {/* ═══════════════ HERO ═══════════════ */}
      <header id="top" className="hero">
        <div className="hero__bg">
          <video autoPlay muted loop playsInline className="hero__video">
            <source src="/assests/hero_background.mp4" type="video/mp4" />
          </video>
          <div className="hero__overlay" />
        </div>
        <div className="container hero__content">
          <div className="hero__frame">
            <span className="hero__tag">Est. 2013 · Toshkent</span>
            <h1 className="hero__title gold-text" style={{display:'flex', flexWrap:'wrap', justifyContent:'center'}}>
              {t.hero.title.split('').map((char, i) => (
                <span key={i} style={{ 
                  animation: `titleReveal 0.8s ${i * 0.05}s cubic-bezier(0.16, 1, 0.3, 1) backwards`,
                  display: 'inline-block',
                  whiteSpace: char === ' ' ? 'pre' : 'normal'
                }}>
                  {char}
                </span>
              ))}
            </h1>
            <div className="hero__divider"><span>✦</span></div>
            <p className="hero__subtitle">{t.hero.subtitle}</p>
            <div className="hero__cta">
              <a href="#calculator" className="btn btn--gold">{t.hero.cta}</a>
              <a href="#about" className="btn btn--outline-light">Hall</a>
            </div>
          </div>
        </div>
        <div className="hero__scroll-indicator">
          <span>Explore</span>
          <div className="hero__scroll-line" />
        </div>
      </header>

      {/* ═══════════════ ABOUT ═══════════════ */}
      <section id="about" className="about section">
        <div className="container about__grid">
          <div className="about__images reveal">
            <img className="about__img-main" src={heroImg} alt="Sarbon Grand Hall" />
            <img className="about__img-accent" src={hallSmall} alt="Intimate Hall" />
            <div className="about__badge">
              <span className="about__badge-num">13+</span>
              <span className="about__badge-txt">yil tajriba</span>
            </div>
          </div>
          <div className="about__content reveal">
            <span className="label">Sarbon</span>
            <h2 className="title">{t.about.title}</h2>
            <span className="ornament">✦</span>
            <p className="about__lead">{t.about.description}</p>
            <p className="about__text">{t.about.experience}</p>
            <a href="#contact" className="btn btn--outline">{t.about.cta}</a>
          </div>
        </div>
      </section>

      {/* ═══════════════ CHATBOT ═══════════════ */}
      <section className="section services" id="services">
        <div className="container">
          <SectionHeader title={t.services.title} />
          <div className="services__grid">
            <div className="service-card reveal card-glow">
              <div className="service-card__img"><img src="/assests/hero_main.png" alt="" /></div>
              <div className="service-card__content">
                <h3 className="service-card__title">{t.services.hall_title}</h3>
                <p className="service-card__text">{t.services.hall_desc}</p>
              </div>
            </div>
            <div className="service-card reveal card-glow" style={{ transitionDelay: '0.2s' }}>
              <div className="service-card__img"><img src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1470&auto=format&fit=crop" alt="" /></div>
              <div className="service-card__content">
                <h3 className="service-card__title">{t.services.catering_title} <PiArrowRightBold /></h3>
                <p className="service-card__text">{t.services.catering_desc}</p>
              </div>
            </div>
            <div className="service-card reveal card-glow" style={{ transitionDelay: '0.4s' }}>
              <div className="service-card__img"><img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1470&auto=format&fit=crop" alt="" /></div>
              <div className="service-card__content">
                <h3 className="service-card__title">{t.services.delivery_title} <PiArrowRightBold /></h3>
                <p className="service-card__text">{t.services.delivery_desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ PILLARS ═══════════════ */}
      <div className="pillars__grid">
        {t.features.map((f, i) => {
          const icons = [<PiBuildings size={48} />, <PiForkKnife size={48} />, <PiHandshake size={48} />]
          return (
            <div key={i} className="pillar reveal">
              <span className="pillar__icon">{icons[i]}</span>
              <h3 className="pillar__title">{f.title}</h3>
              <p className="pillar__text">{f.description}</p>
            </div>
          )
        })}
      </div>

      {/* ═══════════════ STATS ═══════════════ */}
      <div className="section--warm">
        <div className="container">
          <div className="stats__grid">
            {[
              { num: '5 000+', label: t.stats.events },
              { num: '2 500+', label: t.stats.weddings },
              { num: '1 000+', label: t.stats.celebrations },
              { num: '13',     label: t.stats.years },
            ].map((s, i) => (
              <div key={i} className="stat reveal">
                <span className="stat__num">{s.num}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════ CUISINE ═══════════════ */}
      <section className="section">
        <div className="cuisine__grid">
          <div className="cuisine__visual reveal">
            <img src={cuisineImg} alt="Author Cuisine at Sarbon" />
          </div>
          <div className="cuisine__body reveal">
            <span className="label">Gastronomy</span>
            <h2 className="title title--sm">{t.features[1].title}</h2>
            <span className="ornament">✦</span>
            <p className="about__lead" style={{fontSize:'1.1rem'}}>{t.features[1].description}</p>
            <p className="about__text" style={{marginTop:'1rem'}}>{t.about.experience}</p>
            <a href="#contact" className="btn btn--outline" style={{marginTop:'2rem'}}>Menyuni so'rash</a>
          </div>
        </div>
      </section>

      {/* ═══════════════ HALLS ═══════════════ */}
      <section className="section section--warm">
        <div className="container">
          <SectionHeader label="Venue" title="Bizning zallar" />
          <div className="halls__grid">
            <div className="hall reveal">
              <img src={heroImg} alt="Main Banquet Hall" />
              <div className="hall__overlay" />
              <div className="hall__body">
                <span className="hall__capacity">300 mehmonga mo'ljallangan</span>
                <h3 className="hall__name">Asosiy zal</h3>
                <p className="hall__desc">Yirik to'ylar, korporativlar va nahor oshlari uchun muxtasham muhit.</p>
                <a href="#contact" className="btn btn--ghost" style={{fontSize:'0.63rem',padding:'0.7rem 1.8rem'}}>Band qilish →</a>
              </div>
            </div>
            <div className="hall reveal">
              <img src={hallSmall} alt="Intimate Hall" />
              <div className="hall__overlay" />
              <div className="hall__body">
                <span className="hall__capacity">100 mehmonga mo'ljallangan</span>
                <h3 className="hall__name">Kichik zal</h3>
                <p className="hall__desc">Yaqinlar davrasidagi maxsus tadbirlar uchun shinam va qulay makon.</p>
                <a href="#contact" className="btn btn--ghost" style={{fontSize:'0.63rem',padding:'0.7rem 1.8rem'}}>Band qilish →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ LAYOUT ═══════════════ */}
      <section className="section layout" id="layout">
        <div className="container">
          <SectionHeader label="Experience" title={t.layout.title} />
          <div className="layout__grid">
            <div className="layout__info reveal">
              <h3 className="layout__subtitle_small">{t.layout.subtitle}</h3>
              <p className="layout__text">{t.layout.desc}</p>
              <div className="layout__badge-wrapper">
                <div className="layout__comfort-badge">
                   <svg viewBox="0 0 100 100" className="badge-svg">
                     <path id="circlePath" d="M 50, 50 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0 " fill="transparent"/>
                     <text>
                       <textPath xlinkHref="#circlePath" fill="#C8A84B" className="badge-text-path">
                         {t.layout.comfort_badge} • {t.layout.comfort_badge} • {t.layout.comfort_badge} •
                       </textPath>
                     </text>
                   </svg>
                </div>
              </div>
            </div>
            <div className="layout__visual reveal">
              <p className="layout__visual-label">{t.layout.count_label}</p>
              <div className="layout__counts">
                {[156, 204, 216, 228, 240, 252, 264, 276, 288, 300].map(cnt => (
                  <button 
                    key={cnt} 
                    className={`layout__count ${layoutGuests === cnt ? 'active' : ''}`}
                    onClick={() => setLayoutGuests(cnt)}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
              <div className="layout__diagram-container">
                <div className="layout__groom-bride"><span>{t.layout.groom_bride}</span></div>
                <div className="layout__diagram">
                   <svg viewBox="0 0 400 300" className="hall-diagram">
                     {[...Array(12)].map((_, i) => (
                       <circle key={i} cx={100 + (i % 4) * 65} cy={100 + Math.floor(i / 4) * 60} r="15" className={`hall-table ${layoutGuests >= (i+1)*25 ? 'filled' : ''}`} />
                     ))}
                     <rect x="150" y="20" width="100" height="30" rx="4" className="groom-table" />
                   </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ CALCULATOR ═══════════════ */}
      <section id="calculator" className="calculator section">
        <div className="container">
          <SectionHeader label="Planning" title={t.calculator.title} subtitle={t.calculator.subtitle} />
          <div className="calculator__card reveal">

            {/* Step indicators */}
            <div className="calc__steps">
              {[t.calculator.steps.event, t.calculator.steps.guests, t.calculator.steps.menu, t.calculator.steps.result].map((s, i) => (
                <div key={i} className={`calc__step-item${calcStep > i ? ' active' : ''}`}>
                  {i + 1}. {s}
                </div>
              ))}
            </div>

            {/* Step 1: Event type */}
            {calcStep === 1 && (
              <div className="calc__options">
                {t.calculator.types.map((type, i) => (
                  <button
                    key={type}
                    className={`calc__option${calcType === type ? ' selected' : ''}`}
                    onClick={() => { setCalcType(type); setTimeout(() => setCalcStep(2), 200) }}
                  >
                    <span className="calc__option-icon">{eventIcons[i]}</span>
                    <span className="calc__option-name">{type}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Step 2: Guest count */}
            {calcStep === 2 && (
              <div>
                <div className="calc__slider-display">{calcGuests}</div>
                <div className="calc__slider-label">{t.calculator.steps.guests}</div>
                <input type="range" min={50} max={350} step={5} value={calcGuests}
                  onChange={e => setCalcGuests(+e.target.value)} className="calc__range" />
                <div className="calc__range-marks"><span>50 kishi</span><span>200 kishi</span><span>350 kishi</span></div>
                <div className="calc__nav">
                  <button className="calc__nav-back" onClick={() => setCalcStep(1)}>← Orqaga</button>
                  <button className="btn btn--gold" onClick={() => setCalcStep(3)}>Davom →</button>
                </div>
              </div>
            )}

            {/* Step 3: Menu tier */}
            {calcStep === 3 && (
              <div>
                <div className="calc__menus">
                  {t.calculator.menus.map((m, i) => (
                    <button
                      key={i}
                      className={`calc__menu${calcMenu === i ? ' selected' : ''}`}
                      onClick={() => { setCalcMenu(i); setTimeout(() => setCalcStep(4), 200) }}
                    >
                      <div className="calc__menu-tier">{m.name}</div>
                      <div className="calc__menu-price">{m.price.toLocaleString()} UZS</div>
                      <div className="calc__menu-desc">{m.desc}</div>
                    </button>
                  ))}
                </div>
                <div className="calc__nav">
                  <button className="calc__nav-back" onClick={() => setCalcStep(2)}>← Orqaga</button>
                </div>
              </div>
            )}

            {/* Step 4: Result */}
            {calcStep === 4 && totalPrice && (
              <div className="calc__result-container">
                <div className="calc__result-card glass--dark reveal">
                   <div className="calc__result-header">
                     <span className="label">{t.calculator.order_summary}</span>
                     <h3 className="title title--sm gold-text">{t.calculator.estimate_proposal}</h3>
                   </div>
                   <div className="calc__result-breakdown">
                     <div className="calc__breakdown-item"><span>{t.calculator.event_label}</span> <strong>{calcType}</strong></div>
                     <div className="calc__breakdown-item"><span>{t.calculator.guests_label}</span> <strong>{calcGuests} {t.calculator.pers}</strong></div>
                     <div className="calc__breakdown-item"><span>{t.calculator.menu_label}</span> <strong>{t.calculator.menus[calcMenu]?.name}</strong></div>
                   </div>
                   <div className="calc__total-row">
                     <span className="calc__total-label">{t.calculator.total}</span>
                     <div className="calc__total-value gold-text">{totalPrice} <small>{t.calculator.currency}</small></div>
                   </div>
                   <a href="#contact" className="btn btn--gold" style={{width:'100%', justifyContent:'center'}}>{t.calculator.reserve_btn}</a>
                </div>
                <div className="calc__nav" style={{marginTop:'2rem'}}>
                  <button className="calc__nav-back" onClick={() => { setCalcStep(1); setCalcType(null); setCalcMenu(null); setCalcGuests(150) }}>
                    {t.calculator.back_btn}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════ CHEF ═══════════════ */}
      <section id="chef" className="section section--warm">
        <div className="container chef__grid">
          <div className="chef__image reveal">
            <img src={chefImg} alt={t.chef.name} />
            <div className="chef__image-frame" />
          </div>
          <div className="reveal">
            <span className="label">Artistry</span>
            <h2 className="title title--sm">{t.chef.title}</h2>
            <span className="ornament">✦</span>
            <div className="chef__name">{t.chef.name}</div>
            <div className="chef__role">{t.chef.desc}</div>
            <p className="about__text">Har bir banket — bu alohida san'at asari. An'anaviy O'zbek ta'mlari va zamonaviy gastronomiyaning nafis uyg'unligi.</p>
            <a href="#contact" className="btn btn--outline" style={{marginTop:'2rem'}}>Menyuni ko'rish</a>
          </div>
        </div>
      </section>

      {/* ═══════════════ GALLERY ═══════════════ */}
      <section className="section gallery" id="gallery">
        <div className="container">
          <SectionHeader title={t.gallery.title} />
          <div className="gallery__tabs">
            {t.gallery.tabs.map((tab, idx) => (
              <button 
                key={tab} 
                className={`gallery__tab ${activeGalleryTab === idx ? 'active' : ''}`}
                onClick={() => setActiveGalleryTab(idx)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="gallery__display reveal">
            <div className="gallery__track">
              {[
                { 
                  images: [
                    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1000',
                    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1000',
                    'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000'
                  ],
                  labels: { uz: ['Tantana', 'Gullar', 'Ziyo'], ru: ['Торжество', 'Цветы', 'Прием'] } 
                },
                { 
                  images: [
                    'https://images.unsplash.com/photo-1544257750-572358f5da22?q=80&w=1000',
                    'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000',
                    'https://images.unsplash.com/photo-1522673607200-164883eecd4c?q=80&w=1000'
                  ],
                  labels: { uz: ['Sifatli', 'Oltin', 'Oq'], ru: ['Качество', 'Золото', 'Белый'] } 
                },
                { 
                  images: [
                    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000',
                    'https://images.unsplash.com/photo-1464366444787-70ae2af409d1?q=80&w=1000',
                    'https://images.unsplash.com/photo-1531050171669-70c4767e9155?q=80&w=1000'
                  ],
                  labels: { uz: ['Keng', 'Nafis', 'Elite'], ru: ['Просторный', 'Изящный', 'Elite'] } 
                }
              ][activeGalleryTab].images.map((imgUrl, i) => {
                const label = [
                  { uz: ['Tantana', 'Gullar', 'Ziyo'], ru: ['Торжество', 'Цветы', 'Прием'] },
                  { uz: ['Sifatli', 'Oltin', 'Oq'], ru: ['Качество', 'Золото', 'Белый'] },
                  { uz: ['Keng', 'Nafis', 'Elite'], ru: ['Просторный', 'Изящный', 'Elite'] }
                ][activeGalleryTab][lang][i];
                return (
                  <div key={i} className="gallery__item card-glow">
                    <img src={imgUrl} alt={label} />
                    <div className="gallery__item-overlay">
                      <span>{label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="gallery__nav">
              <button className="gallery__arrow"><PiCaretLeftBold /></button>
              <button className="gallery__arrow"><PiCaretRightBold /></button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ TESTIMONIALS ═══════════════ */}
      <section className="testimonials">
        <div className="container">
          <SectionHeader label="Trust" title={t.testimonials.title} light />
          <div className="testimonials__track">
            {t.testimonials.list.map((item, i) => (
              <div key={i} className="testimonial reveal">
                <div className="testimonial__quote">"</div>
                <p className="testimonial__text">{item.text}</p>
                <div className="testimonial__name">{item.name}</div>
                <div className="testimonial__stars">★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FAQ ═══════════════ */}
      <section id="faq" className="section">
        <div className="container">
          <SectionHeader label="Support" title={t.faq.title} />
          <div className="faq__list">
            {t.faq.list.map((item, i) => (
              <div key={i} className={`faq__item reveal${openFaq === i ? ' open' : ''}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="faq__question">
                  <span style={{fontFamily:'var(--f-heading)', fontSize:'1rem'}}>{item.q}</span>
                  <div className="faq__icon">+</div>
                </div>
                <div className="faq__answer">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CONTACT ═══════════════ */}
      <section id="contact" className="section section--warm">
        <div className="container">
          <SectionHeader label="Connect" title={t.form.title} subtitle={t.form.subtitle} />
          <div className="contact__card reveal">
            <form className="form__grid" onSubmit={e => { e.preventDefault(); alert('✅ Arizangiz qabul qilindi! Tez orada bog\'lanamiz.') }}>
              <div className="form__field">
                <input type="text" className="form__input" placeholder=" " required />
                <label className="form__label">{t.form.name}</label>
              </div>
              <div className="form__field">
                <input type="tel" className="form__input" placeholder=" " required />
                <label className="form__label">{t.form.phone}</label>
              </div>
              <div className="form__field form__field--full">
                <textarea className="form__input form__textarea" placeholder=" "></textarea>
                <label className="form__label">{t.form.message}</label>
              </div>
              <div className="form__field--full form__submit">
                <button type="submit" className="btn btn--gold" style={{width:'100%',justifyContent:'center',padding:'1.25rem 2rem'}}>
                  {t.form.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ═══════════════ FOOTER ═══════════════ */}
      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div>
              <span className="footer__brand-name">SARBON</span>
              <span className="footer__brand-tag">{t.footer.tagline}</span>
              <p className="footer__brand-desc">{t.footer.desc}</p>
            </div>
            <div>
              <p className="footer__col-title">Navigation</p>
              <ul className="footer__links">
                <li><a href="#about"      className="footer__link">{t.nav.hall}</a></li>
                <li><a href="#calculator" className="footer__link">{t.nav.calculator}</a></li>
                <li><a href="#chef"       className="footer__link">{t.nav.chef}</a></li>
                <li><a href="#faq"        className="footer__link">{t.nav.faq}</a></li>
                <li><a href="#contact"    className="footer__link">{t.nav.contact}</a></li>
              </ul>
            </div>
            <div>
              <p className="footer__col-title">Aloqa</p>
              <div className="footer__contact-item"><PiMapPin size={16} style={{color:'var(--c-gold)',flexShrink:0,marginTop:'2px'}} /><span>Toshkent, Mirzo Ulug'bek tumani, Buyuk Ipak yo'li, 368B</span></div>
              <div className="footer__contact-item"><PiPhoneCall size={16} style={{color:'var(--c-gold)',flexShrink:0,marginTop:'2px'}} /><span>+998 (77) 141-11-33<br/>+998 (55) 515-35-35</span></div>
              <div className="footer__contact-item"><PiEnvelope size={16} style={{color:'var(--c-gold)',flexShrink:0,marginTop:'2px'}} /><span>sarbonbanquethall@gmail.com</span></div>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© 2024 SARBON BANQUET HALL. ALL RIGHTS RESERVED.</span>
            <span>TOSHKENT, UZBEKISTAN</span>
          </div>
        </div>
      </footer>

      {/* ═══════════════ CHATBOT ═══════════════ */}
      <div className="chatbot">
        <div className={`chatbot__window${chatOpen ? ' is-open' : ''}`}>
          <div className="chatbot__header">
            <div className="chatbot__avatar"><PiRobot size={22} /></div>
            <div className="chatbot__header-info">
              <strong>SARBON ASSISTANT</strong>
              <small><span className="chatbot__status"></span>Online</small>
            </div>
          </div>
          <div className="chatbot__messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg chat-msg--${m.from}`}>{m.text}</div>
            ))}
            <div ref={msgEndRef} />
          </div>
          <form className="chatbot__input-row" onSubmit={sendChat}>
            <input className="chatbot__input" type="text" placeholder={t.chat.placeholder}
              value={userInput} onChange={e => setUserInput(e.target.value)} />
            <button type="submit" className="chatbot__send"><PiPaperPlaneTilt size={18} /></button>
          </form>
        </div>
        <button className="chatbot__bubble" onClick={() => setChatOpen(o => !o)} aria-label="Chat">
          {chatOpen ? <PiX size={22} /> : <PiChatTeardropDots size={26} />}
        </button>
      </div>

    </div>
  )
}
