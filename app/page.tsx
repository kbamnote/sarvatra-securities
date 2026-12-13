import PenNote from '../components/PenNote';
import HiringSection from '../components/HiringSection';
import {Header,Inquiry} from '../components/Motion';
import {Footer} from '../components/Shared';

import CinematicMotion from '../components/CinematicMotion';
import {company,faq} from '../lib/content';
import {cinematicServices,cinematicIndustries,trustFactors} from '../lib/cinematic';
export default function Home(){const schema={'@context':'https://schema.org','@type':'LocalBusiness',name:company.name,description:'Professional security guards, event security, housekeeping and manpower services in Nagpur and Pune.',telephone:company.phone,email:company.email,address:{'@type':'PostalAddress',addressLocality:'Nagpur',addressRegion:'Maharashtra',streetAddress:'Kotwal Nagar',addressCountry:'IN'},areaServed:['Nagpur','Pune'],sameAs:[company.instagram,company.facebook],...(company.domain?{url:company.domain}:{})};return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/><Header/><CinematicMotion/><main className="cinematic-home" id="home">
<section className="handover" aria-label="Shift handover">
  <div className="handover-stage">
    <picture className="handover-picture">
      <source media="(max-width: 700px)" srcSet="/assets/shift-handover-mobile.webp" />
      <img src="/assets/shift-handover.webp" alt="Two uniformed security officers reviewing a duty register at shift handover" fetchPriority="high" width="1672" height="941" />
    </picture>
    <div className="handover-copy">
      <h1>Your safety.<br/>Our <em>responsibility.</em></h1>
      <p>Professional security personnel for businesses and communities in Nagpur and Pune.</p>
      <a className="button gold" href="#quotation">Get a Quote ↗</a>
    </div>
    <section className="logbook" aria-labelledby="briefing-title">
      <div className="logbook-sheet">
        <p className="logbook-label">Sarvatra Security Services · Duty register</p>
        <h2 id="briefing-title">Shift handover</h2>
        <ul className="pen-notes" id="approach">
          <li><PenNote text="Review the site instructions."/></li>
          <li><PenNote text="Check the visitor register."/></li>
          <li><PenNote text="Pass on pending concerns."/></li>
        </ul>
        <p className="logbook-foot">Every shift begins with a briefing.</p>
      </div>
    </section>
  </div>
  <div id="about" className="logbook-anchor" aria-hidden="true"></div></section><section id="services" className="cine-services" data-active="01"><div className="cine-section-intro"><div className="section-label"><span/> 03 / OUR SECURITY SERVICES</div><h2 className="cine-reveal">Complete protection.<br/><em>Every environment.</em></h2><p>Purposeful personnel. Site-specific solutions. Explore the environments we can help protect.</p></div><div className="service-story"><div className="service-visual"><div className="service-visual-inner">{cinematicServices.map((s,i)=><img className={'service-scene service-scene-'+i} key={s.slug} src={s.image} alt="" loading="lazy"/>)}<div className="service-visual-overlay"/><div className="service-visual-meta"><span><i/> SARVATRA / SECURITY SERVICES</span><span className="active-service-number"/></div><div className="service-indicators" aria-hidden="true">{cinematicServices.map((s,i)=><i key={s.slug} className={'service-indicator'+(i===0?' active':'')}/>)}</div></div></div><div className="service-steps">{cinematicServices.map((s,i)=><article className="service-step" key={s.slug}><img className="service-mobile-image" src={s.image} alt={'Illustrative '+s.title.toLowerCase()+' scene'} loading="lazy"/><div className="service-step-copy"><p className="eyebrow"><span/> {s.tag}</p><h3>{s.title}</h3><p>{s.desc}</p><a className="button outline" href={'/services/'+s.slug}>Explore Service ↗</a><div className="service-count">0{i+1} / 0{cinematicServices.length}</div></div></article>)}</div></div><div className="support-services"><span>ADDITIONAL SERVICES</span><a href="/services/housekeeping">Housekeeping ↗</a><a href="/services/labour-manpower-supply">Labour & Manpower Supply ↗</a></div></section>
<section className="cine-why" aria-label="Why choose Sarvatra"><div className="cine-sticky why-cinematic"><div className="why-environments" aria-hidden="true">{[1,2,3,5].map((n,i)=><img key={n} className={'why-environment why-env-'+i} src={'/assets/industry-0'+n+'.webp'} alt="" loading="lazy"/>)}</div><img className="why-image" src="/assets/hero-03.webp" alt="Illustrative alert security professional" loading="lazy"/><div className="why-overlay"/><div className="why-content"><div><div className="section-label"><span/> 04 / WHY SARVATRA</div><h2>Always alert.<br/><em>Always ready.</em></h2><p>Experienced protection. A responsible presence. Service built around your requirements.</p></div><div className="trust-list">{trustFactors.map(([title,desc],i)=><div className="trust-line" key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div></div><div className="why-footer"><span>PROFESSIONALISM IS NOT AN EXTRA.</span><span>IT'S THE STANDARD.</span></div></div></section>
<section id="industries" className="cine-industries"><div className="journey-intro"><div className="section-label"><span/> 05 / INDUSTRIES WE PROTECT</div><h2>Every space deserves<br/><em>protection.</em></h2><p>Travel through the environments where an attentive security presence makes a difference. <span>Scroll / Swipe →</span></p></div><div className="journey-track">{cinematicIndustries.map((it,i)=><article key={it.title} className="journey-scene"><img src={it.img} alt={'Illustrative '+it.title+' environment'} loading="lazy"/><div className="journey-shade"/><div className="journey-info"><span>0{i+1} / PROTECTED ENVIRONMENTS</span><h3>{it.title}</h3><p>{it.desc}</p></div></article>)}</div></section>
<HiringSection/>
<section id="contact" className="cine-contact"><div className="closing-scene"><img className="closing-photo" src="/assets/hero-03.webp" alt="Illustrative uniformed security guard at a modern building" loading="lazy"/><div className="closing-shade"/><div className="closing-copy"><div className="section-label"><span/> 06 / LET'S TALK</div><h2>Your security starts<br/>with one <em>conversation.</em></h2><p>Let Sarvatra Security Services help you create a safer environment with professional security solutions.</p><div className="button-row"><a className="button gold" href="#quotation">Request a Security Consultation ↗</a><a className="button outline" href={company.whatsapp} target="_blank" rel="noreferrer">Contact Our Team ↗</a></div></div></div><div id="quotation" className="consultation"><div className="consultation-copy"><div className="section-label"><span/> REQUEST A PROPOSAL</div><h2 className="cine-reveal">A safer tomorrow.<br/><em>Starts today.</em></h2><p>Share your location, scope and duty requirements so we can prepare a suitable proposal.</p><div className="contact-links"><a href={'tel:'+company.phone}>+91 98229 32015 ↗</a><a href={'tel:'+company.phone2}>+91 73508 47816 ↗</a><a href={'mailto:'+company.email}>{company.email} ↗</a><span>Office: Kotwal Nagar, Nagpur · Serving Nagpur & Pune</span></div><a className="text-link" href={company.whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a></div><div className="form-panel"><h3>Get a Quote</h3><p>Tell us about your security requirements.</p><Inquiry email={company.email}/></div></div><div id="faq" className="cine-faq"><div><div className="section-label"><span/> CLIENT INFORMATION</div><h2>Before we <em>begin.</em></h2><p>Answers to common questions about planning your security requirements.</p></div><div>{faq.map(([q,a])=><details className="faq-item" key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section></main><Footer/><a className="floating-wa" href={company.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Sarvatra on WhatsApp"><svg viewBox="0 0 32 32" width="25" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 26l2-6a11 11 0 1 1 5 5z"/><path d="M12 10c-3 5 5 12 10 9l-4-3-2 2-4-4 2-2z"/></svg></a></>}



