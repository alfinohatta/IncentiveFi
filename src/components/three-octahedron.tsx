'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useThree } from '@/hooks/use-three';

const ThreeOctahedron = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { renderer } = useThree();

  useEffect(() => {
    if (!mountRef.current || !renderer) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 4;

    // Geometry
    const geometry = new THREE.OctahedronGeometry(1.5, 1);
    
    // Materials
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color('hsl(var(--accent))').getHex(),
      metalness: 0.9,
      roughness: 0.1,
    });
    
    const wireframeMaterial = new THREE.LineBasicMaterial({
        color: new THREE.Color('hsl(var(--accent))').getHex(),
        transparent: true,
        opacity: 0.15,
    });

    // Mesh
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    const wireframe = new THREE.LineSegments(new THREE.WireframeGeometry(geometry), wireframeMaterial);
    mesh.add(wireframe);
    scene.add(mesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const spotLight = new THREE.SpotLight(0xffffff, 100, 20, Math.PI / 8, 0.5);
    spotLight.position.set(0, 10, 10);
    spotLight.castShadow = true;
    scene.add(spotLight);

    const pointLight = new THREE.PointLight(new THREE.Color('hsl(var(--primary))').getHex(), 80, 150);
    pointLight.position.set(-6, -5, -7);
    scene.add(pointLight);

    // Animation
    const clock = new THREE.Clock();
    let animationFrameId: number;
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      mesh.rotation.y = elapsedTime * -0.05;
      mesh.rotation.z = elapsedTime * -0.08;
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

export default ThreeOctahedron;
