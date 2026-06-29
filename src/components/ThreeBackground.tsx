'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    /* Particle field */
    const N = 2000;
    const positions = new Float32Array(N * 3);
    const colors = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 130;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 130;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 90;
      const t = Math.random();
      if (t < 0.4) { colors[i*3]=0.23; colors[i*3+1]=0.51; colors[i*3+2]=1; }
      else if (t < 0.7) { colors[i*3]=0.55; colors[i*3+1]=0.36; colors[i*3+2]=0.96; }
      else { colors[i*3]=0.02; colors[i*3+1]=0.71; colors[i*3+2]=0.83; }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({ size: 0.22, vertexColors: true, transparent: true, opacity: 0.65 });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    /* Wireframe shapes */
    const shapes: THREE.Mesh[] = [];
    const geoPool = [
      new THREE.OctahedronGeometry(1.5, 0),
      new THREE.TetrahedronGeometry(1.5, 0),
      new THREE.IcosahedronGeometry(1.2, 0),
    ];
    const accentColors = [0x3b82f6, 0x8b5cf6, 0x06b6d4];
    for (let i = 0; i < 14; i++) {
      const mesh = new THREE.Mesh(
        geoPool[i % 3],
        new THREE.MeshBasicMaterial({
          color: accentColors[i % 3],
          wireframe: true,
          transparent: true,
          opacity: 0.05 + Math.random() * 0.07,
        })
      );
      mesh.position.set((Math.random()-0.5)*70, (Math.random()-0.5)*55, (Math.random()-0.5)*35-5);
      mesh.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, 0);
      mesh.scale.setScalar(0.8 + Math.random() * 2.2);
      (mesh as any).userData = {
        rx: (Math.random()-0.5)*0.005,
        ry: (Math.random()-0.5)*0.005,
        origY: mesh.position.y,
        t: Math.random() * Math.PI * 2,
      };
      scene.add(mesh);
      shapes.push(mesh);
    }

    /* Grid */
    const grid = new THREE.GridHelper(200, 40, 0x1a2540, 0x1a2540);
    grid.position.y = -25;
    (grid.material as THREE.Material).opacity = 0.25;
    (grid.material as THREE.Material).transparent = true;
    scene.add(grid);

    /* Mouse parallax */
    let mx = 0, my = 0;
    const onMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let tt = 0;
    let rafId: number;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      tt += 0.008;
      points.rotation.y = tt * 0.04;
      points.rotation.x = tt * 0.02;
      camera.position.x += (mx * 3 - camera.position.x) * 0.025;
      camera.position.y += (-my * 2 - camera.position.y) * 0.025;
      shapes.forEach((s) => {
        const d = s.userData as any;
        s.rotation.x += d.rx;
        s.rotation.y += d.ry;
        d.t += 0.01;
        s.position.y = d.origY + Math.sin(d.t) * 1.6;
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}
    />
  );
}
