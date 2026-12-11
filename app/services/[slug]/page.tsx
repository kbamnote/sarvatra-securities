import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {services,company} from '../../../lib/content';
import {cinematicServices} from '../../../lib/cinematic';
import {Header} from '../../../components/Motion';
import {Footer,ServiceIcon} from '../../../components/Shared';
export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const service=services.find(s=>s.slug===slug);return service?{title:service.title+' in Nagpur & Pune',description:service.desc,...(company.domain?{alternates:{canonical:'/services/'+slug}}:{})}:{};}
export default async function ServicePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=services.find(s=>s.slug===slug);if(!s)notFound();const photo=cinematicServices.find(x=>x.slug===s.slug)?.image||`/service-${s.icon}.webp`;return <><Header/><main id="home" className="detail-page"><section className="detail-hero" style={{backgroundImage:`linear-gradient(90deg,#0a0b0df5 5%,#0a0b0de0 30%,#0a0b0d50 85%),url(${photo})`,backgroundSize:"cover",backgroundPosition:"center"}}><div><a href="/#services" className="text-link">← All services</a><p className="eyebrow">{s.label} / NAGPUR & PUNE</p><h1>{s.title}</h1><p>{s.desc}</p><a className="button gold" href="/#contact">Request a quotation ↗</a></div><ServiceIcon type={s.icon}/></section><section className="section detail-body"><div><div className="section-label"><span/> SERVICE OVERVIEW</div><h2>Planned for<br/><em>your premises.</em></h2><p className="lead">{s.detail}</p></div><div className="detail-list"><h3>Service considerations</h3>{s.points.map(p=><p key={p}>✓ {p}</p>)}<p>Exact coverage, schedule, availability and responsibilities are agreed through a customised quotation.</p><a className="button gold" href={company.whatsapp} target="_blank" rel="noreferrer">Discuss on WhatsApp ↗</a></div></section><section className="section related"><h2>Other services</h2><div className="service-grid">{services.filter(x=>x.slug!==s.slug).map(x=><a className="service-card" href={'/services/'+x.slug} key={x.slug}><ServiceIcon type={x.icon}/><h3>{x.title}</h3><p>{x.desc}</p><span className="text-link">Explore ↗</span></a>)}</div></section></main><Footer/></>}



