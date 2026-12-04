import { useEffect } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Check, ChevronRight, Clock3, Hand, HeartHandshake, MapPin, Menu, Phone, ShieldCheck, Sparkles, Stethoscope, X } from 'lucide-react';
import { useState } from 'react';

const services = [
  { icon: Stethoscope, title: 'Assessment & diagnosis', text: 'A careful assessment to understand your injury, symptoms and what matters most to you.' },
  { icon: ShieldCheck, title: 'Fracture management', text: 'Expert support for acute fractures, from protection through to a confident return to movement.' },
  { icon: HeartHandshake, title: 'Wound & suture care', text: 'Guidance with wound healing and removal of sutures to support a comfortable recovery.' },
  { icon: Sparkles, title: 'Scar management', text: 'Practical techniques to help improve scar comfort, mobility and tissue healing.' },
  { icon: Hand, title: 'Edema management', text: 'Strategies to reduce swelling and restore comfortable movement in your hand and arm.' },
  { icon: HeartHandshake, title: 'Pain management', text: 'A thoughtful, individual approach to managing pain and building confidence in movement.' },
  { icon: ShieldCheck, title: 'Custom braces & splints', text: 'Made-to-measure support designed around your injury, comfort and everyday activities.' },
  { icon: BadgeCheck, title: 'Casting', text: 'Protective casting and ongoing care tailored to your clinical needs and healing stage.' },
  { icon: ArrowUpRight, title: 'Exercise therapy', text: 'Purposeful exercises to rebuild flexibility, strength and control at your own pace.' },
  { icon: Hand, title: 'Functional rehabilitation', text: 'Hands-on rehabilitation focused on the real activities you want to get back to.' },
  { icon: ArrowRight, title: 'Specialist referrals', text: 'When needed, we connect you with hand surgeons, sports doctors and other professionals.' }
];

const steps = [
  { number: '01', title: 'Assess', text: 'We listen, understand your injury, symptoms and goals.' },
  { number: '02', title: 'Plan', text: 'Together, we shape a treatment plan that fits your life.' },
  { number: '03', title: 'Recover', text: 'We support your progress with expert care at every stage.' },
  { number: '04', title: 'Return', text: 'Build confidence to get back to everyday activities.' }
];

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  });
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const links = [['Home', '/'], ['About us', '/about'], ['Services', '/services'], ['Contact', '/contact']];
  return <header className="site-header">
    <div className="topline"><span>Specialist care for your hands, wrists & elbows</span><span className="topline-right"><span><Phone size={13} /> Contact details coming soon</span><span className="topline-dot" /> Appointments: ACC · Insurance · Private</span></div>
    <div className="nav-wrap"><Link to="/" className="brand" aria-label="Active Hand Rehab home"><span className="brand-mark"><Hand size={22} strokeWidth={1.7} /></span><span className="brand-name">active<span>hand rehab</span></span></Link>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
        {links.map(([name, to]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{name}</NavLink>)}
        <Link to="/contact#appointment" className="button button-dark nav-cta">Book an appointment <ArrowUpRight size={16} /></Link>
      </nav>
    </div>
  </header>;
}

function ButtonLink({ to, children, light = false, ...props }) {
  return <Link to={to} className={`button ${light ? 'button-light' : 'button-dark'}`} {...props}>{children}<ArrowRight size={16} /></Link>;
}

function Eyebrow({ children, light = false }) { return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span />{children}</div>; }

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  return <article className="service-card reveal" style={{ transitionDelay: `${(index % 4) * 70}ms` }}><div className="service-icon"><Icon size={21} strokeWidth={1.7} /></div><h3>{service.title}</h3><p>{service.text}</p><span className="card-arrow"><ArrowUpRight size={17} /></span></article>;
}

function ServicesGrid({ limit }) {
  return <div className="services-grid">{(limit ? services.slice(0, limit) : services).map((service, i) => <ServiceCard key={service.title} service={service} index={i} />)}</div>;
}

function Home() {
  useReveal();
  return <>
    <section className="hero"><div className="hero-copy"><Eyebrow>Expert hand therapy · Personalised care</Eyebrow><h1>Helping you move, recover &amp; get back to <em>what you love.</em></h1><p className="hero-lede">Specialist hand therapy and rehabilitation for injuries and conditions affecting the elbow, forearm, wrist and hand.</p><div className="hero-actions"><ButtonLink to="/contact#appointment">Book an appointment</ButtonLink><Link className="text-link" to="/services">Explore our services <ArrowDown size={16} /></Link></div><div className="hero-trust"><div className="avatar-stack"><span><Hand size={15} /></span><span><HeartHandshake size={15} /></span><span><BadgeCheck size={15} /></span></div><div><strong>Care that moves with you</strong><small>Registered hand therapists · All ages welcome</small></div></div></div>
      <div className="hero-visual"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85" alt="Healthcare professional providing attentive patient care"/><div className="hero-image-wash"/><div className="hero-note"><span className="note-icon"><Hand size={19} /></span><span><strong>Every step, supported.</strong><small>Care shaped around your goals</small></span><ArrowUpRight size={17} /></div><div className="hero-stamp"><span>CARE</span><span>THAT</span><span>CONNECTS</span><div className="stamp-line" /></div></div>
      <div className="hero-index"><span>01</span><span className="index-line"/><span>04</span></div>
    </section>
    <section className="intro-section section-pad"><div className="intro-image reveal"><img src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1000&q=85" alt="Therapist talking with a patient in a calm clinical setting"/><div className="image-caption"><span className="caption-mark"><Hand size={20}/></span><span><strong>Specialist hands-on care</strong><small>From first assessment to full recovery</small></span></div></div><div className="intro-copy reveal"><Eyebrow>Welcome to Active Hand Rehab</Eyebrow><h2>Specialist care.<br/><em>Personalised rehabilitation.</em></h2><p>We specialise in helping people recover from injuries and conditions affecting the elbow, forearm, wrist and hand. Whether your injury is new, post-operative or has been with you for a while, your care starts with listening.</p><p>Our registered hand therapists work alongside you—and your wider healthcare team—to help you move forward with confidence.</p><Link className="under-link" to="/about">Get to know us <ArrowRight size={16}/></Link><div className="signature-note"><span className="signature-symbol">a.</span><span><strong>Here for every stage of your recovery</strong><small>One-to-one care, made for you</small></span></div></div></section>
    <section className="services-section section-pad"><div className="section-heading reveal"><div><Eyebrow>What we can help with</Eyebrow><h2>Expert care for the<br/><em>way you use your hands.</em></h2></div><div className="heading-aside"><p>From an accurate diagnosis to the small milestones along the way, we bring specialist support to every stage of your recovery.</p><Link className="under-link" to="/services">View all services <ArrowRight size={16}/></Link></div></div><ServicesGrid limit={4}/></section>
    <section className="why-section"><div className="why-image"><img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85" alt="A clinician offering thoughtful care to a patient"/><div className="why-image-label"><span>01 / 04</span><span>People-first, always</span></div></div><div className="why-content"><Eyebrow light>Why Active Hand Rehab</Eyebrow><h2>Expertise you can feel.<br/><em>Care that sees you.</em></h2><p className="why-lede">Getting better is personal. So is the care we provide—grounded in specialist knowledge, shaped around your goals, and connected to the people who support your health.</p><ul className="check-list"><li><Check/>Registered hand therapists with specialist upper limb expertise</li><li><Check/>Personalised treatment for acute, non-operative &amp; post-operative care</li><li><Check/>Collaborative care with hand surgeons and other specialists</li><li><Check/>Welcoming support for people of every age</li><li><Check/>ACC, insurance and private appointments available</li></ul><ButtonLink to="/about" light>More about our approach</ButtonLink></div></section>
    <section className="approach-section section-pad"><div className="section-heading reveal"><div><Eyebrow>A clear path forward</Eyebrow><h2>Your recovery,<br/><em>step by step.</em></h2></div><p className="approach-intro">We’ll meet you where you are and work together on what comes next. Every recovery is different—your plan should be too.</p></div><div className="steps-grid">{steps.map((step, i) => <div className="step-card reveal" key={step.number} style={{transitionDelay:`${i*90}ms`}}><span className="step-number">{step.number}</span><div className="step-rule"/><h3>{step.title}</h3><p>{step.text}</p><ChevronRight className="step-chevron" size={17}/></div>)}</div></section>
    <section className="funding-band"><div className="funding-copy"><Eyebrow>Care that works for you</Eyebrow><h2>Good care.<br/><em>Clear options.</em></h2><p>Appointments can be funded through ACC, insurance or private payment. Get in touch and we can talk through the next step for you.</p><ButtonLink to="/contact#appointment">Talk to our team</ButtonLink></div><div className="funding-options"><div className="funding-option"><span>01</span><div><strong>ACC</strong><small>ACC-funded appointments</small></div><ArrowUpRight/></div><div className="funding-option"><span>02</span><div><strong>Insurance</strong><small>Insurance-funded care</small></div><ArrowUpRight/></div><div className="funding-option"><span>03</span><div><strong>Private</strong><small>Self-funded appointments</small></div><ArrowUpRight/></div><div className="funding-footnote"><ShieldCheck size={17}/> We'll help clarify your options when you get in touch.</div></div></section>
    <section className="cta-section"><div className="cta-orb orb-one"/><div className="cta-orb orb-two"/><Eyebrow light>Your next step starts here</Eyebrow><h2>Ready to start<br/>your <em>recovery?</em></h2><p>Get in touch with our team to discuss how we can help you move forward.</p><ButtonLink to="/contact#appointment" light>Book an appointment</ButtonLink><span className="cta-small">Personalised care · Every step of the way</span></section>
  </>;
}

function PageHero({ eyebrow, title, emphasis, text }) {
  return <section className="page-hero"><div className="page-hero-copy"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}<br/><em>{emphasis}</em></h1><p>{text}</p></div><div className="page-hero-art"><div className="art-circle"><Hand size={104} strokeWidth={0.75}/></div><span className="art-caption">MOVEMENT IS<br/>A JOURNEY</span></div></section>;
}

function About() {
  useReveal();
  return <><PageHero eyebrow="A little about us" title="Good hands." emphasis="Good people." text="Specialist knowledge, genuine connection and a shared commitment to helping you get back to what matters."/><section className="about-story section-pad"><div className="about-story-photo reveal"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85" alt="A healthcare professional supporting a patient"/><span className="photo-index">CARE, CONNECTED</span></div><div className="about-story-copy reveal"><Eyebrow>Our story &amp; philosophy</Eyebrow><h2>Recovery is personal.<br/><em>Your care should be too.</em></h2><p>Active Hand Rehab specialises in rehabilitating injuries and conditions affecting the elbow, forearm, wrist and hand. We’re here for people at every stage—from a new injury to a longer journey back to everyday life.</p><p>Our registered hand therapists bring specialist expertise and a thoughtful, practical approach to every appointment. We take time to understand what you’re experiencing and what you want to get back to, then build your care around you.</p><p>Because the best rehabilitation happens together, we work closely with hand surgeons and collaborate with physiotherapists, sports doctors, pain specialists and other rehabilitation professionals.</p><ButtonLink to="/contact#appointment">Start a conversation</ButtonLink></div></section><section className="values-section"><div className="values-intro"><Eyebrow light>What guides us</Eyebrow><h2>Specialist knowledge.<br/><em>Human at heart.</em></h2><p>We believe good rehabilitation is expert, collaborative and always centred on the person in front of us.</p></div><div className="values-list"><div><span>01</span><div><h3>Specialist by nature</h3><p>Focused expertise in hand and upper limb therapy through acute, non-operative and post-operative care.</p></div></div><div><span>02</span><div><h3>Personal by design</h3><p>Your goals, your routines and your experience help shape a plan that feels right for you.</p></div></div><div><span>03</span><div><h3>Better together</h3><p>We connect with your wider care team to support continuity and keep your recovery moving.</p></div></div></div></section><section className="team-section section-pad"><div className="team-heading reveal"><Eyebrow>The people behind your care</Eyebrow><h2>Meet your <em>therapy team.</em></h2><p>Our registered hand therapists are passionate about supporting people through every stage of rehabilitation.</p></div><div className="team-placeholder reveal"><div className="team-placeholder-icon"><Hand size={30}/></div><div><span>TEAM PROFILES</span><h3>Room for the people who make the difference.</h3><p>Therapist photographs, names, qualifications and biographies can be added here when they are ready to share.</p></div><div className="profile-lines"><i/><i/><i/></div></div></section><section className="about-cta"><Eyebrow>Here when you're ready</Eyebrow><h2>Let’s find your way<br/><em>forward, together.</em></h2><ButtonLink to="/contact#appointment">Get in touch</ButtonLink></section></>;
}

function Services() {
  useReveal();
  return <><PageHero eyebrow="Specialist upper limb care" title="Support for every" emphasis="stage of recovery." text="A considered combination of clinical expertise and practical care—focused on your hand, wrist, forearm and elbow."/><section className="service-intro section-pad"><div><Eyebrow>Our services</Eyebrow><h2>Expertise for the<br/><em>whole journey.</em></h2></div><p>Whether you need an accurate diagnosis, help managing a fracture or support returning to the activities you love, we’ll tailor your care to your needs and goals.</p></section><section className="all-services section-pad"><div className="service-category"><div className="category-label"><span>01</span><span>Assess &amp; manage</span><i/></div><div className="category-services"><ServicesGrid limit={6}/></div></div><div className="service-category"><div className="category-label"><span>02</span><span>Build &amp; restore</span><i/></div><div className="category-services"><div className="services-grid">{services.slice(6).map((service, i)=><ServiceCard key={service.title} service={service} index={i}/>)}</div></div></div></section><section className="services-note"><div className="note-round"><HeartHandshake size={24}/></div><div><h3>Not sure where to start?</h3><p>Tell us what’s going on. We can help you understand what kind of support might suit you.</p></div><ButtonLink to="/contact">Talk with our team</ButtonLink></section></>;
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  useReveal();
  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
    event.currentTarget.reset();
  }
  return <><PageHero eyebrow="We’re here to help" title="Let’s talk about" emphasis="what comes next." text="Have a question or want to arrange an appointment? Get in touch with our team and we’ll help you take the next step."/><section className="contact-layout section-pad" id="appointment"><div className="contact-details reveal"><Eyebrow>Contact our clinic</Eyebrow><h2>A good first step<br/><em>starts with a hello.</em></h2><p>Contact details will be added here once confirmed. In the meantime, use the enquiry form and our team will be in touch.</p><div className="contact-detail-list"><div><span className="detail-icon"><Phone size={18}/></span><span><small>Phone</small><strong>[Phone number to be confirmed]</strong></span></div><div><span className="detail-icon"><Sparkles size={18}/></span><span><small>Email</small><strong>[Email address to be confirmed]</strong></span></div><div><span className="detail-icon"><MapPin size={18}/></span><span><small>Clinic</small><strong>[Clinic address to be confirmed]</strong></span></div><div><span className="detail-icon"><Clock3 size={18}/></span><span><small>Opening hours</small><strong>[Opening hours to be confirmed]</strong></span></div></div><div className="map-placeholder"><MapPin size={22}/><div><strong>Clinic location</strong><span>Google Maps embed placeholder</span></div><span className="map-grid"/></div></div><div className="contact-form-wrap reveal"><div className="form-heading"><span>01 / ENQUIRY</span><strong>Tell us a little about how we can help.</strong></div>{submitted && <div className="success-message" role="status"><Check size={18}/> Thanks for your enquiry. This demo form is not connected to a clinic inbox yet.</div>}<form onSubmit={handleSubmit} className="contact-form"><label>Full name<input name="name" type="text" placeholder="Your name" autoComplete="name" required minLength="2"/></label><div className="form-row"><label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required/></label><label>Phone number <span className="optional">Optional</span><input name="phone" type="tel" placeholder="Your phone number" autoComplete="tel"/></label></div><label>How can we help?<textarea name="message" placeholder="Tell us a little about what you need..." rows="5" required minLength="10"/></label><label className="consent"><input type="checkbox" required/><span>I agree to be contacted about this enquiry.</span></label><button className="button button-dark form-submit" type="submit">Send enquiry <ArrowRight size={16}/></button><p className="form-disclaimer">Please don’t include sensitive medical information in this form.</p></form></div></section><section className="contact-bottom"><div><Eyebrow>Appointments &amp; funding</Eyebrow><h2>Care that fits<br/><em>your circumstances.</em></h2></div><div className="funding-tags"><span><Check/> ACC</span><span><Check/> Insurance</span><span><Check/> Private</span></div></section></>;
}

function Footer() {
  return <footer className="footer"><div className="footer-main"><div className="footer-brand-col"><Link to="/" className="brand footer-brand"><span className="brand-mark"><Hand size={22}/></span><span className="brand-name">active<span>hand rehab</span></span></Link><p>Specialist hand therapy.<br/>Personalised care, every step of the way.</p><div className="footer-social"><span>Follow along</span><a href="#social" aria-label="Instagram placeholder">IG</a><a href="#social" aria-label="Facebook placeholder">f</a></div></div><div className="footer-links"><strong>Explore</strong><Link to="/about">About us</Link><Link to="/services">Our services</Link><Link to="/contact">Contact</Link><Link to="/contact#appointment">Book an appointment</Link></div><div className="footer-links footer-contact"><strong>Get in touch</strong><span>[Phone number to be confirmed]</span><span>[Email address to be confirmed]</span><span>[Clinic address to be confirmed]</span><span className="footer-hours"><Clock3 size={14}/> [Opening hours to be confirmed]</span></div><div className="footer-cta"><span>YOUR RECOVERY, IN GOOD HANDS.</span><Link to="/contact#appointment">Take the first step <ArrowUpRight size={18}/></Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Active Hand Rehab</span><span>Thoughtful care. Confident movement.</span><a href="#top" onClick={(e)=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}}>Back to top ↑</a></div></footer>;
}

export default function App() {
  const location = useLocation();
  useEffect(() => {
    const titles = { '/': 'Active Hand Rehab | Specialist Hand Therapy', '/about': 'About Us | Active Hand Rehab', '/services': 'Hand Therapy Services | Active Hand Rehab', '/contact': 'Contact & Appointments | Active Hand Rehab' };
    document.title = titles[location.pathname] || titles['/'];
  }, [location.pathname]);
  useEffect(() => {
    if (location.hash) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 100);
  }, [location]);
  return <><ScrollToTop/><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/></>;
}
