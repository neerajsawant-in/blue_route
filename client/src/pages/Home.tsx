import { useRef } from 'react';
import { Seo } from '../components/Seo';
import { Split } from '../components/Split';
import { Btn, TLink } from '../components/TLink';
import { Icon } from '../components/Icon';
import { Globe } from '../components/Globe';
import { TruckSide } from '../components/Truck';
import { Cta, Faq } from '../components/Sections';
import { COMPANY, FEATURES, MARQUEE, SERVICES, SHIP_POINTS, STATS, TESTIMONIALS } from '../data/content';
import { usePageMotion } from '../hooks/usePageMotion';
import { plane, road, ship, truckScene } from '../animations/scenes';
import truckImg from '../assets/img/truck.jpg';
import shipImg from '../assets/img/ship.webp';
import planeTop from '../assets/img/plane-photo-top.webp';
import logo from '../assets/img/logo.png';
import truckTopImg from '../assets/img/truck-top.webp';

export default function Home() {
  const ref = useRef<HTMLDivElement>(null);
  usePageMotion(ref, truckScene, road, ship, plane);

  return (
    <div ref={ref}>
      <Seo path="/" />

      <section className="hero on-dark">
        <Globe />
        <div className="hero__grain" />
        <div className="container hero__content">
          <p className="hero__kicker" data-fade="">Truck transport &amp; logistics · Navi Mumbai</p>
          <Split as="h1" className="h-display hero__title">Truck <span className="accent">logistics</span> across every route</Split>
          <p className="hero__sub" data-fade=".1">Blueroute Logistics moves your cargo by truck across India — FTL, PTL and milk runs — with freight forwarding, customs clearance and warehousing under one accountable team. <strong>Reliable | Efficient | Safe | On-time.</strong></p>
          <div className="hero__ctas" data-fade=".2"><Btn solid to="/enquiry">Get a free quote</Btn><Btn href={`tel:${COMPANY.phones[0].tel}`}>Call {COMPANY.phones[0].short}</Btn></div>
        </div>
        <div className="hero__badges" data-fade=".3"><span>HQ <b>Navi Mumbai, IN</b></span><span><b>19.02° N · 73.04° E</b></span></div>
        <div className="scroll-hint" aria-hidden="true" />
        <div className="ticker">
          <div className="ticker__label">Services</div>
          <div className="marquee">
            {[0, 1].map((k) => (
              <div key={k} className="marquee__track" aria-hidden={k === 1 || undefined}>{MARQUEE.map((m) => <span key={m}>{m}</span>)}</div>
            ))}
          </div>
        </div>
      </section>
      <div className="glow-bridge" aria-hidden="true" />

      <section className="section on-light" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="intro">
            <div>
              <div className="intro__img img-reveal"><img src={truckImg} alt="Blueroute Logistics truck outside a warehouse in Navi Mumbai" loading="lazy" decoding="async" /></div>
              <Split className="h-xl"><span className="muted-word">We move freight.</span><br />We own the outcome.</Split>
            </div>
            <div className="intro__copy" style={{ paddingTop: 12 }}>
              <div className="label" style={{ marginBottom: 26 }}>Who we are</div>
              <Split as="p" mode="scrub" className="lead reveal-words">We provide end-to-end logistics services with a strong network, modern infrastructure and a team of dedicated professionals. With every service under one roof, your supply chain moves the way your business demands: predictably, transparently and without excuses.</Split>
              <p className="body-sm" data-fade="">Our commitment to quality, safety and timely delivery helps us build lasting relationships with our customers.</p>
              <Btn to="/about">Learn more about us</Btn>
            </div>
          </div>

          <div style={{ marginTop: 'clamp(90px,11vw,160px)' }}>
            <div className="label" style={{ marginBottom: 26 }}>From countless journeys, clarity emerges</div>
            <div className="stats" data-stagger="">
              {STATS.map((s) => (
                <div key={s.label} className="stat">
                  <div className="stat__num"><span data-count={s.value}>0</span><sup>{s.suffix}</sup></div>
                  <div className="stat__label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="truck-scene">
        <div className="truck-scene__pin">
          <div className="truck-scene__sky">
            <div className="truck-scene__bigtext" aria-hidden="true">Our <span className="stroke">services</span> · Road · Rail · <span className="stroke">Air</span> · Sea</div>
            <div className="truck-scene__truck"><TruckSide /></div>
          </div>
          <div className="truck-scene__road on-dark">
            <div className="container">
              <div className="truck-scene__copy">
                <div className="label" style={{ marginBottom: 22 }}>What we do</div>
                <h2 className="h-lg">Everything your freight needs. <span className="muted-word">Under one roof.</span></h2>
                <p>Transportation, express distribution, warehousing, supply chain, value-added services and e-commerce logistics — planned, moved and tracked by one team.</p>
                <div style={{ marginTop: 30 }}><Btn solid to="/services">View our services</Btn></div>
              </div>
              <div className="truck-scene__cards">
                {SERVICES.slice(0, 4).map((s) => <div key={s.id} className="mini"><Icon name={s.icon} /><span>{s.title}</span></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark on-dark">
        <div className="container">
          <div className="sec-head">
            <div><div className="label">Services</div><Split className="h-xl">Six services. <span className="muted-word">One accountable team.</span></Split></div>
            <Btn to="/services">All services</Btn>
          </div>
          <div className="svc-grid" data-stagger="">
            {SERVICES.map((s) => (
              <TLink key={s.id} className="svc" to={`/services#${s.id}`}>
                <div className="svc__num"><span>{s.num}</span></div>
                <span className="svc__go"><Icon name="arrow" /></span>
                <Icon name={s.icon} className="svc__icon" />
                <div><h3 className="h-md">{s.title}</h3><p>{s.short}</p></div>
              </TLink>
            ))}
          </div>
        </div>
      </section>

      <section className="road-scene on-light">
        <div className="container road-scene__grid">
          <div className="road-scene__left">
            <div>
              <div className="label" style={{ marginBottom: 24 }}>Why choose Blueroute?</div>
              <Split className="h-xl"><span className="muted-word">Reliability</span> at every milestone</Split>
            </div>
            <div>
              <p>With all your logistics managed under one roof by a single responsible team, your supply chain operates the way your business needs: efficiently, transparently and reliably — without unnecessary delays or excuses.</p>
              <div style={{ marginTop: 26 }}><Btn to="/about">About Blueroute</Btn></div>
            </div>
          </div>
          <div className="road" aria-hidden="true"><div className="road__lanes" /><div className="road__truck"><img src={truckTopImg} alt="" draggable={false} loading="lazy" decoding="async" /></div></div>
          <div className="road-scene__right">
            {FEATURES.map((f) => (
              <div key={f.title} className="feature"><div className="feature__icon"><Icon name={f.icon} /></div><h3 className="h-sm">{f.title}</h3><p>{f.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="ship-scene on-dark">
        <div className="ship-scene__pin">
          <div className="ship-scene__img"><img src={shipImg} alt="Container ship at sea, seen from above" width={1285} height={720} loading="lazy" decoding="async" /></div>
          <div className="ship-scene__shade" />
          <div className="ship-scene__title"><h2 className="h-xl">Logistics that<br />works as hard<br />as you do.</h2></div>
          <div className="ship-scene__points">
            {SHIP_POINTS.map((p) => (
              <div key={p.title} className="ship-pt" style={p.pos}><Icon name={p.icon} className="ship-pt__ic" /><h3 className="h-sm">{p.title}</h3><p>{p.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="testi on-light">
        {/* Pinned stage: the plane flies left → right and uncovers the heading behind it. */}
        <div className="testi__stage">
          <div className="container testi__head">
            <div className="testi__reveal">
              <div className="label">Client testimonials</div>
              <h2 className="h-xl testi__title">Trusted by business.<br /><span className="muted-word">Valued by clients.</span></h2>
              <p className="lead testi__lead">Whether you’re importing for the first time or shipping large volumes regularly, our customers come back because we handle every shipment with the same care and responsibility as if it were our own.</p>
            </div>
          </div>
          <div className="testi__sky" aria-hidden="true">
            <div className="plane__cloud" style={{ top: '6%' }} />
            <div className="plane">
              <div className="plane__shadow"><img src={planeTop} alt="" loading="lazy" decoding="async" /></div>
              <div className="plane__main"><img src={planeTop} alt="" loading="lazy" decoding="async" /><img className="plane__logo" src={logo} alt="" loading="lazy" decoding="async" /></div>
            </div>
            <div className="plane__cloud" style={{ top: '60%' }} />
          </div>
        </div>

        <div className="container testi__body">
          <div className="testi__grid">
            {TESTIMONIALS.map((t, i) => (
              <article key={t.initials} className="tcard">
                <span className="tcard__index">{String(i + 1).padStart(2, '0')}</span>
                <p className="tcard__quote">{t.quote}</p>
                <div className="tcard__who">
                  <div className="tcard__avatar">{t.initials}</div>
                  <div><div className="tcard__name">{t.name}</div><div className="tcard__role">{t.role}</div></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Faq page="/" />
      <Cta />
    </div>
  );
}
