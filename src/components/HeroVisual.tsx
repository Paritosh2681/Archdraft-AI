import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { MotionValue } from 'motion/react';

export default function HeroVisual({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const group = new THREE.Group();
    
    // Wireframe Building Visualization
    const towerGeo = new THREE.BoxGeometry(2, 10, 2);
    const edges = new THREE.EdgesGeometry(towerGeo);
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0xF4F6F9, transparent: true, opacity: 0.6 });
    const towerLines = new THREE.LineSegments(edges, lineMaterial);
    group.add(towerLines);

    // Architectural Floors/Slabs
    const slabs: THREE.LineSegments[] = [];
    for(let i = 0; i < 8; i++) {
        const floorGeo = new THREE.BoxGeometry(3.5 + Math.random() * 1.5, 0.1, 3.5 + Math.random() * 1.5);
        const floorEdges = new THREE.EdgesGeometry(floorGeo);
        const floorLines = new THREE.LineSegments(floorEdges, lineMaterial);
        floorLines.position.y = -4 + i * 1.25;
        floorLines.rotation.y = i * 0.15;
        slabs.push(floorLines);
        group.add(floorLines);
    }

    // Outer Exoskeleton Structure
    const outerGeo = new THREE.CylinderGeometry(4, 4, 12, 6, 1, true);
    const outerEdges = new THREE.EdgesGeometry(outerGeo);
    const outerLines = new THREE.LineSegments(outerEdges, new THREE.LineBasicMaterial({ color: 0xF4F6F9, transparent: true, opacity: 0.2 }));
    group.add(outerLines);

    scene.add(group);

    // Initial camera position relative to the structure
    camera.position.z = 15;
    camera.position.y = 0;
    camera.lookAt(0, 0, 0);

    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let scrollOffset = 0;
    const unsubscribeScroll = scrollYProgress.on('change', (latest) => {
      scrollOffset = latest;
    });

    const animate = () => {
      requestAnimationFrame(animate);

      // Scroll-based animation
      const scrollEased = scrollOffset * Math.PI * 2;
      group.position.y = scrollOffset * 5 - 2; // Move up as we scroll
      
      // Expand floors on scroll
      slabs.forEach((slab, index) => {
         const expansion = 1 + scrollOffset * (index * 0.2);
         slab.scale.set(expansion, 1, expansion);
         slab.rotation.y = index * 0.15 + scrollEased * 0.5;
      });

      // Mouse-based interaction (Hologram effect)
      targetRotationY += 0.002; // constant slow spin
      
      group.rotation.y = targetRotationY + mouseX * 0.5;
      group.rotation.x = mouseY * 0.2 - scrollOffset; // tilt based on scroll
      
      // Camera parallax
      camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if(!mountRef.current) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };
    
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      unsubscribeScroll();
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      // Cleanup geometries
      towerGeo.dispose();
      outerGeo.dispose();
      lineMaterial.dispose();
    };
  }, [scrollYProgress]);

  return (
    <div 
      ref={mountRef} 
      className="absolute inset-0 pointer-events-none z-0 opacity-80"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
