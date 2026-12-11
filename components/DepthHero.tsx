'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import { makeWorld } from './guardWorld';

export default function DepthHero() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current;
    const section = element?.closest('.cine-hero');
    if (!element || !section) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      } catch { return; }
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, .04, 60);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      const environment = new RoomEnvironment();
      const generator = new THREE.PMREMGenerator(renderer);
      const reflections = generator.fromScene(environment, .04);
      scene.environment = reflections.texture;
      scene.environmentIntensity = .48;
      generator.dispose();
      environment.dispose();
      const guard = makeWorld(scene);
      element.appendChild(renderer.domElement);
      const smooth = THREE.MathUtils.smoothstep;
      const look = new THREE.Vector3();
      let visible = true;

      function draw(p: number) {
        if (!visible) return;
        const narrow = camera.aspect < 1;
        const arrive = smooth(p, 0, .32);
        const greet = smooth(p, .16, .44);
        const leave = smooth(p, .46, .68);
        const stride = smooth(p, .6, 1);
        const phase = stride * Math.PI * 10;
        const strength = Math.min(1, stride * 18, (1 - stride) * 18);
        guard.root.position.z = -4.8 * stride;
        guard.root.rotation.y = Math.PI - 2.92 * greet + 2.92 * leave;
        guard.head.rotation.y = -.28 * (smooth(p,.1,.28) - smooth(p,.28,.46));
        guard.head.rotation.x = .12 * Math.sin(Math.PI * smooth(p,.36,.5));
        guard.hips.position.y = .99 + .027 * Math.sin(phase) ** 2 * strength;
        guard.torso.rotation.y = .08 * Math.sin(phase) * strength;
        guard.limbs.forEach((limb, index) => {
          const swing = Math.sin(phase + index * Math.PI) * strength;
          limb.hip.rotation.x = -.51 * swing;
          limb.knee.rotation.x = .56 * Math.max(0, -swing);
          limb.ankle.rotation.x = -.5 * limb.knee.rotation.x;
          limb.shoulder.rotation.x = .37 * swing;
          limb.elbow.rotation.x = -.1 - .12 * Math.max(0, swing);
        });
        guard.doors.forEach((door,i) => {
          door.position.x = (i ? 1 : -1) * (.69 + 1.34 * smooth(p,.48,.73));
        });
        camera.position.set(-.65 + .62 * arrive, 1.43 + .03 * arrive,
          (narrow ? 4.65 : 3.9) - .54 * arrive - 6.4 * stride);
        look.set((narrow ? .49 : -.27) - .13 * stride, narrow ? 1.02 : 1.12,
          -.2 - 4.8 * stride);
        camera.lookAt(look);
        renderer.render(scene,camera);
      }
      const trigger = ScrollTrigger.create({ trigger:section,start:'top top',end:'bottom bottom',
        onUpdate: self => draw(self.progress) });
      function resize() {
        const w = element!.clientWidth, h = element!.clientHeight;
        if (!w || !h) return;
        renderer.setPixelRatio(Math.min(devicePixelRatio, w < 760 ? 1.25 : 1.65));
        renderer.setSize(w,h,false);
        camera.aspect=w/h;camera.updateProjectionMatrix();
        draw(trigger.progress);
      }
      const resizeObserver=new ResizeObserver(resize);
      resizeObserver.observe(element);
      const intersection=new IntersectionObserver(([entry])=>{
        visible=entry.isIntersecting;
        if(visible) draw(trigger.progress);
      });
      intersection.observe(section);
      resize();
      element.classList.add('depth-ready');
      const lost=(event: Event)=>{event.preventDefault();element.classList.remove('depth-ready');};
      renderer.domElement.addEventListener('webglcontextlost',lost);
      return () => {
        trigger.kill();intersection.disconnect();resizeObserver.disconnect();
        renderer.domElement.removeEventListener('webglcontextlost',lost);
        const geometries=new Set<THREE.BufferGeometry>(), materials=new Set<THREE.Material>();
        scene.traverse(object=>{
          if(object instanceof THREE.Mesh){
            geometries.add(object.geometry);
            (Array.isArray(object.material)?object.material:[object.material]).forEach(m=>materials.add(m));
          }
          if(object instanceof THREE.DirectionalLight)object.shadow.dispose();
        });
        geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
        reflections.dispose();renderer.dispose();renderer.domElement.remove();element.classList.remove('depth-ready');
      };
    });
    return () => media.revert();
  },[]);
  return <div className="depth-stage" ref={host} aria-hidden="true"/>;
}
