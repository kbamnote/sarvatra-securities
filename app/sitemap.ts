import { MetadataRoute } from 'next';
import {company,services} from '../lib/content';
export default function sitemap():MetadataRoute.Sitemap {if(!company.domain)return [];return ['',...services.map(s=>'/services/'+s.slug)].map(path=>({url:company.domain.replace(/\/$/,'')+path,changeFrequency:'monthly',priority:path?0.8:1}));}
