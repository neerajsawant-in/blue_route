import { useRef } from 'react';
import { Seo } from '../components/Seo';
import { Split } from '../components/Split';
import { Btn } from '../components/TLink';
import { Icon } from '../components/Icon';
import { Cta, Faq, PageHero } from '../components/Sections';
import { STRENGTHS, TEAM } from '../data/content';
import { usePageMotion } from '../hooks/usePageMotion';
import { routeHero } from '../animations/scenes';
import truckBridgeImg from '../assets/img/truck-bridge.jpg';
import trainImg from '../assets/img/train.jpg';

const onDarkText = { color: 'rgba(255,255,255,.66)' };

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  usePageMotion(ref, routeHero);

  return (
    <div ref={ref}>
      <Seo path="/about" />
      <PageHero
        crumb="About us"
        title={<>Your trusted partner for <span className="accent">truck transport</span> and logistics</>}
        text="A fast-growing, customer-focused logistics and supply chain company delivering reliable, efficient and flexible transport across India and beyond."
        action={<Btn solid to="/enquiry">Get a free quote</Btn>}
      />

      <section className="section on-light">
        <div className="container about-split">
          <div>
            <div className="label">About us</div>
            <Split className="h-lg" style={{ margin: '24px 0 34px' }}>Blueroute Logistics <span className="muted-word">India Pvt. Ltd.</span></Split>
            <p data-fade="">Blueroute Logistics India Private Limited is a fast-growing, customer-focused logistics and supply chain solutions company committed to delivering reliable, efficient and flexible transportation services across India and beyond.</p>
            <p data-fade="">We provide end-to-end logistics services supported by a strong network, modern infrastructure and a team of dedicated logistics professionals. From transportation and freight management to warehousing, distribution and supply chain coordination, we deliver customised solutions designed for businesses across different industries.</p>
            <p data-fade="">Our commitment to quality, safety, transparency and timely delivery helps businesses maintain smooth and uninterrupted supply chain operations.</p>
          </div>
          <div className="img-reveal" data-parallax=""><img src={truckBridgeImg} alt="Truck crossing a bridge at sunset" style={{ objectPosition: '68% 50%' }} /><span className="img-tag">On the road · Pan-India</span></div>
        </div>
      </section>

      <section className="section section--dark on-dark">
        <div className="container about-split">
          <div className="img-reveal img-reveal--wide" data-parallax=""><img src={trainImg} alt="Blueroute branded container on a freight train" loading="lazy" decoding="async" /><span className="img-tag">Multimodal · Rail</span></div>
          <div>
            <div className="label">How we work</div>
            <Split className="h-lg" style={{ margin: '24px 0 30px' }}>Built on collaboration, <span className="muted-word">visibility &amp; accountability</span></Split>
            <p style={onDarkText} data-fade="">Every shipment matters. Our team works closely with customers to provide responsive support, real-time coordination and reliable solutions that help businesses move goods with confidence.</p>
            <p style={onDarkText} data-fade="">Through continuous improvement, a growing network and a strong focus on service excellence, we aim to be the trusted logistics partner for businesses seeking dependable, scalable and cost-effective solutions.</p>
          </div>
        </div>
        <div className="container" style={{ marginTop: 'clamp(90px,10vw,150px)' }}>
          <div className="sec-head"><div><div className="label">Our strength</div><Split className="h-xl">What sets us <span className="muted-word">apart</span></Split></div></div>
          <div className="strengths" data-stagger="">
            {STRENGTHS.map((s) => <div key={s.title} className="strength"><Icon name={s.icon} className="strength__ic" /><h3 className="h-sm">{s.title}</h3><p>{s.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section on-light">
        <div className="container">
          <div className="vm" data-stagger="">
            <div className="vm__card"><div className="label">Vision</div><h2 className="h-lg">Innovate. <span className="muted-word">Exceed.</span></h2><p>To deliver innovative and cost-effective logistics solutions that exceed customer expectations through technology, teamwork and continuous improvement.</p></div>
            <div className="vm__card"><div className="label">Mission</div><h2 className="h-lg">The preferred <span className="muted-word">partner.</span></h2><p>To be the preferred logistics partner known for reliability, integrity and excellence — driving sustainable growth for our customers and communities.</p></div>
          </div>
        </div>
      </section>

      <section className="section section--white on-light" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-head">
            <div><div className="label">The people</div><Split className="h-xl">Moving us <span className="muted-word">forward</span></Split></div>
            <p className="body-sm" style={{ maxWidth: 420 }}>With deep expertise across freight forwarding, customs clearance, supply chain management, logistics technology and client service, our team is committed to reliable, customer-focused logistics.</p>
          </div>
          <div className="team" data-stagger="">
            {TEAM.map((m) => (
              <div key={m.name} className="member"><div className="member__ph"><img src={m.photo} alt={`${m.name}, ${m.role} at Blueroute Logistics`} loading="lazy" decoding="async" /></div><div className="member__meta"><div><div className="h-sm">{m.name}</div><div className="body-sm">{m.role}</div></div></div></div>
            ))}
          </div>
          <div style={{ marginTop: 40 }}><Btn to="/contact">Join our team</Btn></div>
        </div>
      </section>

      <Faq />
      <Cta />
    </div>
  );
}
