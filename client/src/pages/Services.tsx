import { useRef } from 'react';
import { Seo } from '../components/Seo';
import { Split } from '../components/Split';
import { Btn } from '../components/TLink';
import { Icon } from '../components/Icon';
import { Cta, Faq, PageHero } from '../components/Sections';
import { MODES, SERVICES } from '../data/content';
import { usePageMotion } from '../hooks/usePageMotion';
import { heroTruck, modes, routeHero } from '../animations/scenes';

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  usePageMotion(ref, routeHero, heroTruck, modes);

  return (
    <div ref={ref}>
      <Seo title="Services — Blueroute Logistics" description="Transportation, express distribution, warehousing, supply chain, value-added and e-commerce logistics from Blueroute Logistics." />
      <PageHero
        truck
        crumb="Services"
        title={<>Global <span className="accent">supply chain</span> network</>}
        text="Built for businesses that keep moving — efficient transportation, freight forwarding and logistics coordination that reduce delays and improve shipment visibility across India and global markets."
        action={<Btn solid to="/enquiry">Get a quote</Btn>}
      />

      <section className="section on-light">
        <div className="container">
          <div className="sec-head" style={{ marginBottom: 30 }}>
            <div><div className="label">Our services</div><Split className="h-xl">Connected logistics <span className="muted-word">for demanding supply chains</span></Split></div>
          </div>
          <div className="svc-rows">
            {SERVICES.map((s) => (
              <article key={s.id} className="svc-row" id={s.id}>
                <div className="svc-row__n">{s.num}</div>
                <div className="svc-row__body">
                  <Split className="h-lg">{s.title}</Split>
                  <p className="lead" style={{ color: 'var(--text)', marginBottom: 16 }} data-fade="">{s.short}</p>
                  <p data-fade="">{s.long}</p>
                  <div className="svc-row__tags">{s.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                  <Btn solid to="/enquiry">Start your shipment</Btn>
                </div>
                {s.image ? (
                  <div className="svc-row__media" data-parallax=""><img src={s.image.src} alt={s.image.alt} /></div>
                ) : (
                  <div className="svc-row__media svc-panel">
                    <div className="svc-panel__dots" />
                    <Icon name={s.icon} className="svc-panel__ic" />
                    <span className="svc-panel__code">BR—{s.num} · {s.title}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="modes on-dark">
        <div className="modes__pin">
          <div className="modes__track">
            <div className="mode mode--intro">
              <div className="label">Every mode</div>
              <h2 className="h-xl" style={{ marginTop: 22 }}>Road. Rail. <span className="accent">Air.</span> Sea.</h2>
              <p>Multimodal routes planned around your cargo, timeline and budget — and one team accountable for every leg.</p>
            </div>
            {MODES.map((m) => (
              <div key={m.title} className="mode"><img src={m.img} alt={m.alt} /><div className="mode__meta"><div className="label">{m.label}</div><h3 className="h-lg">{m.title}</h3></div></div>
            ))}
          </div>
        </div>
      </section>

      <Faq />
      <Cta />
    </div>
  );
}
