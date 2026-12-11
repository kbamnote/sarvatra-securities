import { MetadataRoute } from 'next';
import {company} from '../lib/content';
export default function robots():MetadataRoute.Robots {return {rules:{userAgent:'*',allow:'/'},...(company.domain?{sitemap:company.domain.replace(/\/$/,'')+'/sitemap.xml'}:{})};}
