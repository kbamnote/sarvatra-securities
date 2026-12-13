import type { Metadata } from 'next';
import './globals.css';
import {company} from '../lib/content';
export const metadata:Metadata={title:{default:'Security Guards in Nagpur & Pune | Sarvatra Security Services',template:'%s | Sarvatra Security Services'},description:'Sarvatra Security Services provides security guards, bouncers and event security, housekeeping and manpower supply in Nagpur and Pune. 27 years of security-field experience.',...(company.domain?{metadataBase:new URL(company.domain)}:{}),openGraph:{type:'website',siteName:company.name,title:'Sarvatra Security Services',description:'Your safety. Our responsibility. Security guards and facility manpower services in Nagpur and Pune.'},twitter:{card:'summary_large_image'},robots:{index:true,follow:true},icons:{icon:'/assets/sarvatra-crest.png'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
