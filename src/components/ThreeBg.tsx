import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBg() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Architectural Grid
    const size = 100;
    const divisions = 20;
    const gridHelper = new THREE.GridHelper(size, divisions, 0xF4F6F9, 0xF4F6F9);
    gridHelper.material.opacity = 0.05;
    gridHelper.material.transparent = true;
    gridHelper.rotation.x = Math.PI / 2;
    scene.add(gridHelper);

    // Architectural Nodes
    const geometry = new THREE.BufferGeometry();
    const count = 150;
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 60;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xF4F6F9,
      size: 0.1,
      transparent: true,
      opacity: 0.3
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Floating Geometry
    const cubes: THREE.Mesh[] = [];
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const boxMat = new THREE.MeshBasicMaterial({ 
      color: 0xF4F6F9, 
      wireframe: true, 
      transparent: true, 
      opacity: 0.1 
    });

    for (let i = 0; i < 10; i++) {
      const cube = new THREE.Mesh(boxGeo, boxMat);
      cube.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 20
      );
      cube.scale.setScalar(Math.random() * 5 + 1);
      scene.add(cube);
      cubes.push(cube);
    }

    camera.position.z = 30;

    const mouse = new THREE.Vector2();
    
    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    const animate = () => {
      requestAnimationFrame(animate);

      points.rotation.y += 0.0005;
      gridHelper.rotation.z += 0.0001;

      cubes.forEach((cube, i) => {
        cube.rotation.x += 0.002;
        cube.rotation.y += 0.001;
        cube.position.y += Math.sin(Date.now() * 0.001 + i) * 0.005;
      });

      // Subtle mouse follow
      camera.position.x += (mouse.x * 3 - camera.position.x) * 0.02;
      camera.position.y += (-mouse.y * 3 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 -z-10 pointer-events-none opacity-40" id="arch-canvas" />;
}
