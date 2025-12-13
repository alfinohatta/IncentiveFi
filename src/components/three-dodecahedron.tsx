'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useThree } from '@/hooks/use-three';

const ThreeDodecahedron = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { renderer } = useThree();


  useEffect(() => {
    if (!mountRef.current || !renderer) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 3.5;

    // Geometry
    const geometry = new THREE.DodecahedronGeometry(1.2, 0);
    
    // Materials
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color('hsl(var(--primary))').getHex(),
      metalness: 0.8,
      roughness: 0.2,
      flatShading: false,
    });

    const wireframeMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color('hsl(var(--primary))').getHex(),
      transparent: true,
      opacity: 0.1,
    });

    // Mesh
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const wireframe = new THREE.LineSegments(new THREE.WireframeGeometry(geometry), wireframeMaterial);
    mesh.add(wireframe);
    scene.add(mesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(new THREE.Color('hsl(var(--accent))').getHex(), 150, 100);
    pointLight1.position.set(4, 5, 6);
    pointLight1.castShadow = true;
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(new THREE.Color('hsl(var(--primary))').getHex(), 100, 100);
    pointLight2.position.set(-5, -4, -3);
    scene.add(pointLight2);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(0, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    scene.add(directionalLight);

    // Animation
    const clock = new THREE.Clock();
    let animationFrameId: number;
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      mesh.rotation.y = elapsedTime * 0.1;
      mesh.rotation.x = elapsedTime * 0.15;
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

export default ThreeDodecahedron;
