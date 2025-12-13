'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useThree } from '@/hooks/use-three';

const ThreeTetrahedron = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { renderer } = useThree();

  useEffect(() => {
    if (!mountRef.current || !renderer) return;
    
    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 2.5;

    // Geometry
    const geometry = new THREE.TetrahedronGeometry(1.2, 0);
    
    // Materials
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color('hsl(var(--primary))').getHex(),
      metalness: 0.7,
      roughness: 0.4,
    });
    
    const wireframeMaterial = new THREE.LineBasicMaterial({
        color: new THREE.Color('hsl(var(--primary))').getHex(),
        transparent: true,
        opacity: 0.1,
    });

    // Mesh
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    const wireframe = new THREE.LineSegments(new THREE.WireframeGeometry(geometry), wireframeMaterial);
    mesh.add(wireframe);
    scene.add(mesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(new THREE.Color('hsl(var(--accent))').getHex(), 80, 100);
    pointLight.position.set(5, 5, 5);
    pointLight.castShadow = true;
    scene.add(pointLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(-5, -5, -5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Animation
    const clock = new THREE.Clock();
    let animationFrameId: number;
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      mesh.rotation.y = elapsedTime * 0.2;
      mesh.rotation.x = elapsedTime * 0.2;
      
      animationFrameId = requestAnimationFrame(animate);

      const { top, bottom, left, width, height } = currentMount.getBoundingClientRect();
      const isVisible = top < window.innerHeight && bottom > 0;

      if (isVisible) {
          const positiveTop = Math.max(0, top);
          renderer.setScissor(left, window.innerHeight - (positiveTop + height), width, height);
          renderer.setScissorTest(true);
          renderer.render(scene, camera);
      }
    };
    animate();

    const handleResize = () => {
      if (currentMount) {
          camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
          camera.updateProjectionMatrix();
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(currentMount);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
      wireframeMaterial.dispose();
    };
  }, [renderer]);

  return <div ref={mountRef} className="absolute inset-0" />;
};

export default ThreeTetrahedron;
