import React, { useState } from 'react';
import './index.css';

const images = {
  heroMain: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800',
  heroSub1: 'https://images.unsplash.com/photo-1549416878-b9ca35c2d47a?auto=format&fit=crop&q=80&w=800',
  heroSub2: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=800',
  about: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
  feat1: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600',
  feat2: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=600',
  feat3: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=600',
  gallery1: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=600',
  gallery2: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=600',
  gallery3: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=600',
  gallery4: 'https://images.unsplash.com/photo-1482575832494-771f74bf6857?auto=format&fit=crop&q=80&w=600',
};

function App() {
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcStep, setCalcStep] = useState(1);
  const [calcType, setCalcType] = useState('');
  const [calcGuests, setCalcGuests] = useState(150);
  const [calcMenu, setCalcMenu] = useState(null);

  const menus = [
    { name: 'Standard', price: 250000, desc: 'Klassik banket menyusi' },
    { name: 'Premium', price: 450000, desc: 'Boyitilgan mualliflik menyusi' },
    { name: 'VIP', price: 850000, desc: 'Eksklyuziv taomlar va xizmat' }
  ];

  const total = calcMenu !== null ? (menus[calcMenu].price * calcGuests).toLocaleString('uz-UZ') : 0;

  return (
    <>
      <nav className="navbar container">
        <ul className="nav-links">
          <li><a href="#halls">Banket-xoll</a></li>
          <li><a href="#catering">Keytering</a></li>
          <li><a href="#delivery">Yetkazib berish</a></li>
        </ul>
        <div className="logo" style={{display: 'flex', justifyContent: 'center'}}>
          <img src="https://sarbon-restaurant.uz/wp-content/themes/sarbon-restaurant/assets/images/logo.svg" alt="Sarbon Logo" style={{height: '50px'}} />
        </div>
        <div className="nav-links" style={{alignItems: 'center'}}>
          <span style={{fontWeight: 500, cursor: 'pointer'}}>RU</span>
          <span style={{opacity: 0.5}}>|</span>
          <span style={{fontWeight: 500, cursor: 'pointer', color: 'var(--color-accent)'}}>UZ</span>
        </div>
      </nav>

      <header id="home" className="hero container">
        <div className="hero-content">
          <div className="hero-text">
            <span className="section-subtitle">Banquet hall</span>
            <h1 style={{fontSize: '3.5rem', marginBottom: '1rem'}}>Unutilmas to’y va banketlarni yuqori darajada tashkil etish</h1>
            <p style={{fontSize: '1.1rem', marginBottom: '2rem'}}>
              Toshkent shahridagi banket zali. 13 yildan ortiq tajriba. Yuqori darajadagi to’y-tadbirlar, mualliflik taomlari va professional xizmat ko’rsatish.
            </p>
            <button className="btn btn--solid" onClick={() => setCalcOpen(true)}>Tadbirni hisoblash</button>
          </div>
          <div className="hero-images" style={{ display: 'flex', justifyContent: 'center', position: 'relative', height: '650px', padding: '1rem', width: '100%', alignItems: 'center' }}>
            {/* Creative floating backdrop */}
            <div style={{ position: 'absolute', top: '5%', right: '5%', width: '350px', height: '350px', background: 'var(--color-accent)', borderRadius: '50%', zIndex: 0, opacity: 0.15, animation: 'float 8s ease-in-out infinite' }}></div>
            {/* Outline Arch */}
            <div style={{ position: 'absolute', top: 0, bottom: '2rem', right: '3rem', left: '2rem', border: '1px solid var(--color-primary)', borderRadius: '250px 250px 0 0', zIndex: 0 }}></div>
            
            {/* Artistic Main Frame (Drop-like subtle asymmetry) */}
            <div className="hero-img-box" style={{ position: 'relative', width: '80%', height: '90%', borderRadius: '250px 250px 30px 250px', overflow: 'hidden', zIndex: 1, boxShadow: '0 30px 60px rgba(0,0,0,0.1)' }}>
              <video 
                src="https://sarbon-restaurant.uz/wp-content/themes/sarbon-restaurant/assets/images/hero_background.mp4" 
                autoPlay loop muted playsInline 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>

            {/* Spinning Classic Text Badge */}
            <div style={{ position: 'absolute', bottom: '10%', left: '-5%', zIndex: 2, background: 'var(--color-white)', borderRadius: '50%', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 15px 35px rgba(0,0,0,0.08)' }}>
               <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', animation: 'spin 15s linear infinite' }}>
                 <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                 <text style={{ fontSize: '10.5px', fontFamily: 'var(--font-sans)', letterSpacing: '2px', textTransform: 'uppercase', fill: 'var(--color-primary)' }}>
                   <textPath href="#circlePath">EST 2013 • PURE ELEGANCE • SARBON BANQUET • </textPath>
                 </text>
               </svg>
               <span style={{ position: 'absolute', fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-accent)' }}>✦</span>
            </div>
          </div>
        </div>
      </header>

      <section id="about" className="about-section container" style={{paddingTop: '3rem'}}>
        <div className="about-images">
          <img src={images.about} alt="About Sarbon" style={{width: '90%', height: '100%', objectFit: 'cover', borderRadius: '4px'}} />
        </div>
        <div className="about-text">
          <span className="section-subtitle">Biz haqimizda</span>
          <h2 className="section-title">SARBON’da sizni ikkita banket zali kutmoqda</h2>
          <p style={{marginBottom: '1rem'}}>
            SARBON’da sizni to’ylar, korporativ tadbirlar va nahor oshlari uchun mo’ljallangan ikkita banket zali kutmoqda. SARBON keng ko’lamli tantanalar uchun 300 kishilik muxtasham katta banket zali yoki yaqinlar davrasidagi tadbirlar uchun 100 kishilik shinam banket zalini taqdim etadi.
          </p>
          <p style={{marginBottom: '2rem'}}>
            Ko’p yillik tajriba tufayli biz har bir tadbir professional darajada tashkil etilishini kafolatlaymiz. Bayramingiz dasturxoni asosi o’ziga xos mualliflik taomlarimiz bo’ladi, individual yondashuv esa siz va mehmonlaringiz uchun unutilmas muhitni yaratadi.
          </p>
          <button className="btn">Zalni ko‘rish uchun yozilish</button>
        </div>
      </section>

      <section className="services-section container" style={{paddingTop: '2rem'}}>
        <div className="text-center" style={{marginBottom: '3rem'}}>
          <h2 className="section-title">Nafislik va Sifat</h2>
        </div>
        <div className="services-grid" style={{alignItems: 'start'}}>
          <div className="service-card" style={{boxShadow: 'none', border: 'none', padding: '1rem', background: 'transparent'}}>
            <img src={images.feat1} alt="Nafis interyer" className="service-img" style={{height: '300px', borderRadius: '4px'}}/>
            <h3 style={{fontSize: '1.4rem'}}>Nafis interyer</h3>
            <p style={{color: 'var(--color-text)', fontSize: '0.95rem', opacity: 0.8}}>
              Zallar dizayni va texnik jihozlanishiga doimiy ravishda sarmoya kirtilib boriladi. Har bir detal axamiyatga ega — yorug‘lik va ovoz jihozlaridan tortib bezaklargacha. Maqsadimiz — har qanday formatdagi bayram uchun qulay va shinam muhit taqdim etish.
            </p>
          </div>
          <div className="service-card" style={{boxShadow: 'none', border: 'none', padding: '1rem', background: 'transparent'}}>
            <img src={images.feat2} alt="Mualliflik oshxona" className="service-img" style={{height: '300px', borderRadius: '4px'}}/>
            <h3 style={{fontSize: '1.4rem'}}>Mualliflik oshxona</h3>
            <p style={{color: 'var(--color-text)', fontSize: '0.95rem', opacity: 0.8}}>
              SARBON oshxonasi — bu an’anaviy ta’mlar, zamonaviy gastronomiya va estetik taqdimot uyg’unligi. Har bir taom — malakali oshpazlar jamoasi tomonidan eng saralangan, sifatli mahsulotlardan tayyorlanadi.
            </p>
          </div>
          <div className="service-card" style={{boxShadow: 'none', border: 'none', padding: '1rem', background: 'transparent'}}>
            <img src={images.feat3} alt="Xizmat san’ati" className="service-img" style={{height: '300px', borderRadius: '4px'}}/>
            <h3 style={{fontSize: '1.4rem'}}>Xizmat san’ati</h3>
            <p style={{color: 'var(--color-text)', fontSize: '0.95rem', opacity: 0.8}}>
              Xizmat ko‘rsatish bu shunchaki ovqat uzatish emas — bu mehmoningizni qadrlash madaniyatidir. SARBON jamoasi bayramingizning har bir bosqichida kuzatib boradi: band qilish, rejalashtirish, va muvaffaqiyatli o’tqazish.
            </p>
          </div>
        </div>
        <div className="text-center" style={{marginTop: '2rem'}}>
          <button className="btn btn--solid">Menyuni so‘rash</button>
        </div>
      </section>

      <section id="services" className="packages-section" style={{marginTop: '4rem'}}>
        <div className="container">
          <div className="text-center" style={{marginBottom: '3rem'}}>
            <span className="section-subtitle" style={{color: 'white'}}>Наши услуги</span>
            <h2 className="section-title">Xizmatlarimiz</h2>
          </div>
          <div className="packages-grid">
            <div className="package-card" style={{background: 'var(--color-primary-dark)'}}>
              <h3 style={{fontSize: '1.5rem', marginBottom: '1.5rem'}}>Banquet hall</h3>
              <p style={{opacity: 0.8, fontSize: '1rem', lineHeight: '1.8', marginBottom: '2rem'}}>
                SARBON banquet hall – keng ko‘lamli to‘ylar, yirik marosimlar uchun katta zal va oilaviy bazmlar, uchrashuvlar va boshqa tadbirlar uchun kichik zal. Zallar zamonaviy interyer, ilg‘or texnik jihozlar va yuqori darajadagi servis bilan ta’minlangan.
              </p>
              <button className="btn" style={{borderColor: 'white', color: 'white'}}>Batafsil</button>
            </div>
            <div className="package-card">
              <h3 style={{fontSize: '1.5rem', marginBottom: '1.5rem'}}>Catering</h3>
              <p style={{opacity: 0.8, fontSize: '1rem', lineHeight: '1.8', marginBottom: '2rem'}}>
                Catering by SARBON – har qanday tadbiringizni istalgan manzilda tashkil qilish uchun keytering xizmati. Taomlar, menyu va servis — barchasi sizning talablaringizga mos holda tashkil etiladi.
              </p>
              <button className="btn btn--solid" style={{background: 'white', color: 'var(--color-primary)'}}>Batafsil</button>
            </div>
            <div className="package-card">
              <h3 style={{fontSize: '1.5rem', marginBottom: '1.5rem'}}>Yetkazib berish</h3>
              <p style={{opacity: 0.8, fontSize: '1rem', lineHeight: '1.8', marginBottom: '2rem'}}>
                Cuisine by SARBON – sizga tayyor taomlarni dasturxonga tortish uchun qulay formatda va chiroyli qadoqda yetkazib berish xizmati. Uy, ofis yoki dam olish uchun ideal yechim- istalgan joyda restoran ta’mini his qiling.
              </p>
              <button className="btn btn--solid" style={{background: 'white', color: 'var(--color-primary)'}}>Batafsil</button>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section container" style={{paddingTop: '6rem', paddingBottom: '3rem'}}>
        <div className="about-text" style={{paddingRight: '3rem'}}>
          <span className="section-subtitle">Организация мероприятий</span>
          <h2 className="section-title">Tadbirlarni tashkillashtirish</h2>
          <p style={{marginBottom: '1rem'}}>
            Biz har qanday formatdagi tadbirlarni tashkil etish bo'yicha to'liq xizmatlar majmuasini taklif etamiz — oilaviy tantanalardan tortib, yirik korporativ va to'ylargacha.
          </p>
          <p style={{marginBottom: '1rem'}}>
            SARBON jamoasi tashkiliy qismning barcha etaplarini o'z zimmasiga oladi: ssenariy tuzish, boshlovchi va san’atkorlarni tanlash, dekoratsiya va texnik jihozlash, hamda tadbir davomida barcha jarayonlarni boshqarish.
          </p>
          <p style={{marginBottom: '2rem'}}>
            Ko‘p yillik tajriba va professional yondashuv tufayli, biz birgalikda har bir detal puxta o‘ylangan, zavq va taasurot baxsh etuvchi bayramlarni yaratamiz.
          </p>
          <button className="btn btn--solid">Ariza qoldirish</button>
        </div>
        <div className="about-images">
          <img src={images.gallery1} alt="Event Org" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
      </section>

      <section className="container" style={{paddingTop: '3rem', paddingBottom: '6rem'}}>
        <div className="text-center" style={{maxWidth: '800px', margin: '0 auto'}}>
          <h2 className="section-title">Mualliflik taomlar</h2>
          <p style={{fontSize: '1.1rem', opacity: 0.8}}>
            Tadbir turi va mijoz istaklarini inobatga olgan holda to’liq muvozanatlashtirligan banket menyulari tuzilgan. Barra salatlar, ishtahani ochuvchi sovuq va issiq gazaklar, asosiy taomlar va nafis desertlar - barchasi eng sifatli va qat’iy nazoratdan o’tgan mahsulotlardan tayyorlanadi.
          </p>
        </div>
      </section>

      <section id="halls" className="banner-section" style={{background: 'var(--color-bg)', color: 'var(--color-text)', padding: '4rem 0'}}>
        <div className="container">
          <div className="text-center" style={{marginBottom: '4rem'}}>
            <h2 className="section-title">Nafis interyer</h2>
            <p style={{maxWidth: '700px', margin: '0 auto', opacity: 0.8}}>
              SARBON zallari klassik uslubdagi arxitektura va zamonaviy dizayn elementlarining o‘zaro birlashmasidir. Har bir zal funksionallik va estetikani o‘zida mujassam etgan holda, mehmonlar uchun shinam muhit yaratadi.
            </p>
          </div>
          
          <div style={{display: 'flex', gap: '3rem', flexWrap: 'wrap'}}>
            <div style={{flex: '1 1 400px'}}>
              <h3 style={{fontSize: '1.8rem', marginBottom: '1rem'}}>Asosiy banket zali</h3>
              <p style={{opacity: 0.8, marginBottom: '1.5rem'}}>
                300 kishiga mo‘ljallangan asosiy zal — yirik to‘y, nahor oshlar va boshqa tadbirlar uchun ideal tanlovdir. Interyerdagi och ranglar gammasi va zamonaviy texnik jihozlanish har qanday dekor g‘oyasini erkin amalga oshirish imkonini beradi.
              </p>
            </div>
            <div style={{flex: '1 1 400px'}}>
              <h3 style={{fontSize: '1.8rem', marginBottom: '1rem'}}>Kichik banket zali</h3>
              <p style={{opacity: 0.8, marginBottom: '1.5rem'}}>
                100 kishilik banket zali – yaqinlar davrasidagi bayramlar uchun shinam makon. Muhit kichik to’ylar, tug’ilgan kunlar, oilaviy tadbirlar o’tkazish imkonini beradi. Zal barcha zarur texnik jihozlar bilan ta’minlangan.
              </p>
            </div>
          </div>
          <div className="text-center" style={{marginTop: '3rem'}}>
            <button className="btn btn--solid">Sanani band qilish</button>
          </div>
        </div>
      </section>

      <section className="stats-section" style={{background: 'var(--color-primary-dark)', color: 'white'}}>
        <div className="container">
          <div className="text-center" style={{marginBottom: '3rem'}}>
            <h2 className="section-title" style={{color: 'white'}}>Nega aynan biz</h2>
            <p style={{maxWidth: '800px', margin: '0 auto', opacity: 0.8}}>
              SARBON tantanalar zali - har qanday bayram uchun o’zgacha shinam muhit, mualliflik menyusi va yuqori xizmatni taqdim etadi. 2013-yil asos solinganidan boshlab nufuzli to’y va tadbirlar uchun markazga aylandik.
            </p>
          </div>
          <div className="stats-grid">
            <div className="stat-item">
              <h3 style={{color: 'var(--color-accent)'}}>5000</h3>
              <p>muvaffaqiyatli tadbirlar</p>
            </div>
            <div className="stat-item">
              <h3 style={{color: 'var(--color-accent)'}}>2500</h3>
              <p>baxtli to'ylar</p>
            </div>
            <div className="stat-item">
              <h3 style={{color: 'var(--color-accent)'}}>1000</h3>
              <p>yubileylar / korporativ</p>
            </div>
            <div className="stat-item">
              <h3 style={{color: 'var(--color-accent)'}}>13 yil</h3>
              <p>muvaffaqiyatli faoliyat</p>
            </div>
          </div>
          <div className="text-center" style={{marginTop: '3rem'}}>
            <button className="btn" style={{borderColor: 'white', color: 'white'}}>Shaxsiy hisob-kitobni olish</button>
          </div>
        </div>
      </section>

      <section className="container" style={{padding: '6rem 0'}}>
        <div className="text-center" style={{marginBottom: '3rem'}}>
          <span className="section-subtitle">Maksimal qulaylik</span>
          <h2 className="section-title">Stollar joylashuvi</h2>
          <p style={{maxWidth: '600px', margin: '0 auto', opacity: 0.8}}>
            SARBON zallarida mehmonlar uchun qulaylik va muloqot erkinligini ta’minlashga xizmat qiladigan stollar joylashuvi puxta rejalashtirilgan.
          </p>
        </div>
        <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem'}}>
          {[156, 204, 216, 228, 240, 252, 264, 276, 288, 300].map(num => (
             <div key={num} style={{padding: '0.8rem 1.5rem', border: '1px solid var(--color-primary)', borderRadius: '30px', cursor: 'pointer', fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--color-primary)'}}>
               {num}
             </div>
          ))}
        </div>
        <div className="text-center">
          <button className="btn btn--solid">Zal rejasini olish</button>
        </div>
      </section>

      <section className="gallery-section container">
        <div className="text-center">
          <span className="section-subtitle">Interyerlar galereyasi</span>
          <h2 className="section-title">Fotogalereya</h2>
        </div>
        <div className="gallery-grid">
          <img src={images.gallery1} alt="Tadbirlar 1" className="gallery-item gallery-item-tall" />
          <img src={images.gallery2} alt="Tadbirlar 2" className="gallery-item" />
          <img src={images.gallery3} alt="Tadbirlar 3" className="gallery-item gallery-item-wide" />
          <img src={images.gallery4} alt="Tadbirlar 4" className="gallery-item" />
        </div>
      </section>

      <section className="newsletter-section" style={{padding: '4rem 2rem', marginTop: '4rem'}}>
        <h2 className="section-title" style={{fontSize: '2.5rem'}}>Ariza qoldirish</h2>
        <p style={{color: 'var(--color-gray)', marginBottom: '2rem'}}>Iltimos, ma'lumotlaringizni qoldiring va yaqin vaqt ichida biz siz bilan bog'lanamiz.</p>
        <form className="newsletter-form" style={{flexDirection: 'column', alignItems: 'center', gap: '1.5rem'}}>
          <input type="text" placeholder="F.I.SH." required style={{width: '100%', maxWidth: '400px', background: 'transparent'}}/>
          <input type="tel" placeholder="Telefon raqam" required style={{width: '100%', maxWidth: '400px', background: 'transparent'}}/>
          <textarea placeholder="Xabar / Izoh" rows="4" style={{width: '100%', maxWidth: '400px', padding: '1rem', border: '1px solid #eee', fontFamily: 'var(--font-sans)', background: 'transparent'}}></textarea>
          <button type="button" className="btn btn--solid" onClick={() => setCalcOpen(true)}>Tadbirni hisoblash</button>
          <button type="submit" className="btn btn--solid" style={{width: '100%', maxWidth: '400px'}}>Yuborish</button>
        </form>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-logo" style={{display: 'flex', justifyContent: 'center'}}>
            <img src="https://sarbon-restaurant.uz/wp-content/themes/sarbon-restaurant/assets/images/logo.svg" alt="Sarbon Logo" style={{height: '80px', filter: 'brightness(0) invert(1)', marginBottom: '2rem'}} />
          </div>
          <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-around', textAlign: 'left', marginBottom: '3rem'}}>
            <div>
              <h4 style={{fontFamily: 'var(--font-sans)', fontSize: '1.1rem', marginBottom: '1rem', opacity: 0.8}}>Menyu</h4>
              <ul style={{listStyle: 'none', lineHeight: '2'}}>
                <li><a href="#halls">Banket-xoll</a></li>
                <li><a href="#catering">Keytering</a></li>
                <li><a href="#delivery">Yetkazib berish</a></li>
              </ul>
            </div>
            <div style={{maxWidth: '300px'}}>
              <h4 style={{fontFamily: 'var(--font-sans)', fontSize: '1.1rem', marginBottom: '1rem', opacity: 0.8}}>Manzil</h4>
              <p style={{lineHeight: '1.8', opacity: 0.9}}>Toshkent, Mirzo Ulug'bek tumani, Buyuk Ipak yo'li ko'chasi, 368B</p>
            </div>
            <div>
              <h4 style={{fontFamily: 'var(--font-sans)', fontSize: '1.1rem', marginBottom: '1rem', opacity: 0.8}}>Aloqa uchun</h4>
              <ul style={{listStyle: 'none', lineHeight: '2', opacity: 0.9}}>
                <li>+998 (77) 141-11-33</li>
                <li>+998 (55) 515-35-35</li>
                <li>sarbonbanquethall@gmail.com</li>
              </ul>
            </div>
          </div>
          <p className="footer-copy">&copy; 2026 Sarbon Banquet Hall Wedding. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>

      {/* --- Elegant Event Calculator Modal --- */}
      <div className={`calc-overlay ${calcOpen ? 'open' : ''}`}>
        <div className="calc-modal">
          <button className="calc-close" onClick={() => { setCalcOpen(false); setCalcStep(1); setCalcType(''); setCalcMenu(null); }}>&times;</button>
          
          <div className="calc-video">
            <video src="https://sarbon-restaurant.uz/wp-content/themes/sarbon-restaurant/assets/images/why_us.mp4" autoPlay loop muted playsInline />
          </div>
          
          <div className="calc-content">
            <span className="section-subtitle">Kalkulyator</span>
            <h2 className="section-title" style={{fontSize: '2rem', marginBottom: '2rem'}}>Tadbirni Hisoblash</h2>
            
            <div className="calc-steps">
              {[1, 2, 3, 4].map(s => <div key={s} className={`calc-step-dot ${calcStep >= s ? 'active' : ''}`} />)}
            </div>

            {calcStep === 1 && (
              <div style={{animation: 'float 1s ease-out forwards'}}>
                <h3 style={{marginBottom: '1rem', fontSize: '1.2rem'}}>Tadbir turini tanlang:</h3>
                <div className="calc-options">
                  {['To\'y maraosimi', 'Tug\'ilgan kun', 'Korporativ', 'Boshqa'].map(t => (
                    <div key={t} className={`calc-option ${calcType === t ? 'selected' : ''}`} onClick={() => setCalcType(t)}>
                      {t}
                    </div>
                  ))}
                </div>
                <div style={{marginTop: '2rem', textAlign: 'right'}}>
                  <button className="btn btn--solid" disabled={!calcType} onClick={() => setCalcStep(2)}>Keyingi qadam</button>
                </div>
              </div>
            )}

            {calcStep === 2 && (
              <div style={{animation: 'float 1s ease-out forwards'}}>
                <h3 style={{marginBottom: '1rem', fontSize: '1.2rem'}}>Mehmonlar soni: <span style={{color: 'var(--color-accent)'}}>{calcGuests}</span> kishi</h3>
                <input type="range" min="50" max="350" step="10" value={calcGuests} onChange={(e) => setCalcGuests(e.target.value)} className="calc-slider" />
                <div style={{display: 'flex', justifyContent: 'space-between', opacity: 0.6, fontSize: '0.9rem'}}><span>50 kishi</span><span>350 kishi</span></div>
                <div style={{marginTop: '2rem', display: 'flex', justifyContent: 'space-between'}}>
                  <button className="btn" onClick={() => setCalcStep(1)}>Orqaga</button>
                  <button className="btn btn--solid" onClick={() => setCalcStep(3)}>Keyingi qadam</button>
                </div>
              </div>
            )}

            {calcStep === 3 && (
              <div style={{animation: 'float 1s ease-out forwards'}}>
                <h3 style={{marginBottom: '1rem', fontSize: '1.2rem'}}>Menyu toifasini tanlang:</h3>
                <div className="calc-options" style={{gridTemplateColumns: '1fr'}}>
                  {menus.map((m, i) => (
                    <div key={i} className={`calc-option ${calcMenu === i ? 'selected' : ''}`} onClick={() => setCalcMenu(i)} style={{textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                      <div>
                        <h4 style={{fontSize: '1.2rem'}}>{m.name}</h4>
                        <p style={{fontSize: '0.9rem', opacity: 0.8}}>{m.desc}</p>
                      </div>
                      <div style={{fontFamily: 'var(--font-serif)', fontSize: '1.2rem'}}>{m.price.toLocaleString('uz-UZ')} UZS</div>
                    </div>
                  ))}
                </div>
                <div style={{marginTop: '2rem', display: 'flex', justifyContent: 'space-between'}}>
                  <button className="btn" onClick={() => setCalcStep(2)}>Orqaga</button>
                  <button className="btn btn--solid" disabled={calcMenu === null} onClick={() => setCalcStep(4)}>Hisoblash</button>
                </div>
              </div>
            )}

            {calcStep === 4 && (
              <div style={{animation: 'float 1s ease-out forwards'}}>
                <h3 style={{marginBottom: '1rem', fontSize: '1.2rem'}}>Dastlabki hisob-kitob</h3>
                <div style={{background: 'var(--color-bg)', padding: '1.5rem', borderRadius: '12px'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem'}}><span>Tadbir turi:</span> <strong>{calcType}</strong></div>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem'}}><span>Mehmonlar:</span> <strong>{calcGuests} kishi</strong></div>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem'}}><span>Tanlangan menyu:</span> <strong>{menus[calcMenu]?.name}</strong></div>
                </div>
                <div className="calc-result-box">
                  <span style={{textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', opacity: 0.8}}>Taxminiy summa (UZS)</span>
                  <div style={{fontFamily: 'var(--font-serif)', fontSize: '3rem', color: 'var(--color-primary)'}}>{total}</div>
                </div>
                <div style={{marginTop: '2rem', display: 'flex', justifyContent: 'space-between'}}>
                  <button className="btn" onClick={() => { setCalcStep(1); setCalcType(''); setCalcMenu(null); }}>Qayta hisoblash</button>
                  <a href="#contact" className="btn btn--solid" onClick={() => setCalcOpen(false)}>Band qilish</a>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
}

export default App;
