'use client';
import {useEffect} from 'react';
import gsap from 'gsap';
import SectionNavigation from './SectionNavigation';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
export default function CinematicMotion(){useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{const ctx=gsap.context(()=>{
 const hero = document.querySelector<HTMLElement>('.handover');
 const picture = hero?.querySelector<HTMLElement>('.handover-picture');
 const book = hero?.querySelector<HTMLElement>('.logbook');
 if (hero && picture && book) {
   hero.classList.add('writing-scene');
   // Map the printed register's centre through the responsive image crop.
   function deskPoint() {
     const mobile = matchMedia('(max-width:700px)').matches;
     const width = mobile ? 1067 : 1672;
     const scale = Math.max(picture!.clientWidth / width, picture!.clientHeight / 941);
     return {
       x: picture!.offsetLeft + (picture!.clientWidth - width * scale) * (mobile ? .5 : .72) + (mobile ? 576 : 1181) * scale,
       y: picture!.offsetTop + (picture!.clientHeight - 941 * scale) * (mobile ? .47 : .5) + 802 * scale
     };
   }
   const timeline = gsap.timeline({defaults:{ease:'none'}, scrollTrigger:{
     id:'handover-story',trigger:hero,start:'top top',end:'bottom bottom',scrub:.35,invalidateOnRefresh:true
   }});
   timeline.to('.handover-copy',{autoAlpha:0,y:-18,duration:.18},0)
     .fromTo(book,{
       x:()=>deskPoint().x-book.offsetLeft-book.offsetWidth/2,
       y:()=>deskPoint().y-book.offsetTop,
       scale:()=>Math.min(.48,picture.clientWidth*.36/book.offsetWidth),
       rotationX:66,rotationZ:-6,opacity:0
     },{x:0,y:0,scale:1,rotationX:0,rotationZ:0,opacity:1,duration:.38,ease:'sine.inOut'},.10)
     .to('.handover-picture',{filter:'brightness(.35)',duration:.28},.2)
     .fromTo('.logbook-sheet',{clipPath:'inset(0 0 68% 0)'},{clipPath:'inset(0 0 0% 0)',duration:.43},.27);
   gsap.utils.toArray<SVGElement>('.pen-line').forEach((line,i)=>{
     const strokes=line.querySelectorAll('path');
     timeline.fromTo(strokes,{strokeDasharray:1,strokeDashoffset:1},{
       strokeDashoffset:0,duration:.012,stagger:{amount:.13}
     },.49+i*.145);
   });   timeline.to({}, {duration:.08});
 } gsap.utils.toArray<HTMLElement>('.cine-reveal').forEach(el=>gsap.from(el,{opacity:0,y:35,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
 gsap.utils.toArray<HTMLElement>('.cine-parallax').forEach(el=>gsap.fromTo(el,{scale:1.12,yPercent:-3},{scale:1,yPercent:4,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
 const serviceSection=document.querySelector<HTMLElement>('.cine-services');if(serviceSection){const panels=Array.from(serviceSection.querySelectorAll<HTMLElement>('.service-step'));const frames=Array.from(serviceSection.querySelectorAll<HTMLElement>('.service-scene'));const nav=Array.from(serviceSection.querySelectorAll<HTMLElement>('.service-indicator'));panels.forEach((panel,i)=>{ScrollTrigger.create({trigger:panel,start:'top 64%',end:'bottom 64%',onToggle:self=>{if(!self.isActive)return;frames.forEach((f,n)=>gsap.to(f,{opacity:n===i?1:0,duration:.38,overwrite:true,ease:'power2.inOut'}));nav.forEach((b,n)=>b.classList.toggle('active',i===n));serviceSection.dataset.active=String(i+1).padStart(2,'0');}});});}
 const why=document.querySelector<HTMLElement>('.cine-why');if(why){const items=Array.from(why.querySelectorAll<HTMLElement>('.trust-line'));const image=why.querySelector('.why-image');const tl=gsap.timeline({scrollTrigger:{trigger:why,start:'top top',end:'bottom bottom',scrub:.5}});tl.to(image,{scale:1.18,xPercent:4,duration:1},0);const backgrounds=Array.from(why.querySelectorAll<HTMLElement>('.why-environment'));backgrounds.forEach((bg,i)=>{if(i>0)tl.fromTo(bg,{opacity:0,scale:1.06},{opacity:1,scale:1.13,duration:.20,ease:'none'},i*.24);});items.forEach((item,i)=>{tl.fromTo(item,{opacity:.3,x:0},{opacity:1,x:12,duration:.09,ease:'none'},i*.145);if(i>0)tl.to(items[i-1],{opacity:.55,x:0,duration:.1},i*.145);});}
 const cta=document.querySelector<HTMLElement>('.cine-contact');if(cta){gsap.fromTo('.closing-photo',{scale:1.16,filter:'brightness(.55)'},{scale:1,filter:'brightness(1.04)',ease:'none',scrollTrigger:{trigger:cta,start:'top bottom',end:'bottom bottom',scrub:true}});}
 });return()=>{ctx.revert();document.querySelector('.handover')?.classList.remove('writing-scene');};});mm.add('(min-width:900px) and (prefers-reduced-motion: no-preference)',()=>{const track=document.querySelector<HTMLElement>('.journey-track'),outer=document.querySelector<HTMLElement>('.cine-industries');if(!track||!outer)return;const distance=()=>Math.max(0,track.scrollWidth-innerWidth);const tween=gsap.to(track,{x:()=>-distance(),ease:'none',scrollTrigger:{id:'industry-story',trigger:outer,start:'top top',end:()=>'+='+Math.max(500,distance()),pin:true,scrub:.85,invalidateOnRefresh:true}});return()=>{tween.scrollTrigger?.kill();tween.kill();};});return()=>mm.revert();},[]);return <SectionNavigation/>;}


