'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useThree } from '@/hooks/use-three';

const ThreeBackground = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { renderer } = useThree();

  useEffect(() => {
    if (!mountRef.current || !renderer) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(new THREE.Color('hsl(var(--background))').getHex(), 0.05);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 2;
    camera.position.y = 1;
    
    // Plane Geometry
    const planeGeometry = new THREE.PlaneGeometry(50, 500, 200, 200);
    const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('hsl(var(--primary))').getHex(),
        metalness: 0.6,
        roughness: 0.4,
        side: THREE.DoubleSide,
    });
    const plane = new THREE.Mesh(planeGeometry, material);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -2;
    plane.receiveShadow = true;
    scene.add(plane);
    
    const vertices = plane.geometry.attributes.position.array;
    const originalVertices = Float32Array.from(vertices);
    
    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(new THREE.Color('hsl(var(--accent))').getHex(), 3);
    directionalLight.position.set(5, 5, -5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    directionalLight.shadow.camera.far = 50;
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(new THREE.Color('hsl(var(--primary))').getHex(), 30, 80);
    pointLight.position.set(0, 10, -10);
    scene.add(pointLight);

    const hemisphereLight = new THREE.HemisphereLight(
      new THREE.Color('hsl(var(--primary))').getHex(),
      new THREE.Color('hsl(var(--background))').getHex(),
      0.5
    );
    scene.add(hemisphereLight);


    // Animation
    const clock = new THREE.Clock();
    let animationFrameId: number;
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Animate plane vertices
      for (let i = 0; i < vertices.length; i += 3) {
        const x = originalVertices[i];
        const z = originalVertices[i+1];

        const noise = (Math.sin(x * 0.1 + elapsedTime * 0.3) + Math.cos(z * 0.05 + elapsedTime * 0.2)) * 0.8;
        (vertices as any)[i+2] = originalVertices[i+2] + noise;
      }
      plane.geometry.attributes.position.needsUpdate = true;
      plane.geometry.computeVertexNormals();

      // Move camera
      camera.position.z -= 0.03;
      if (camera.position.z < -20) {
        camera.position.z = 10;
      }
      
      animationFrameId = requestAnimationFrame(animate);

      const { top, bottom, left, width, height } = currentMount.getBoundingClientRect();
      const isVisible = top < window.innerHeight && bottom > 0;

      if (isVisible && renderer) {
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
      scene.remove(plane);
      planeGeometry.dispose();
      material.dispose();
    };
  }, [renderer]);

  return <div ref={mountRef} className="absolute inset-0 opacity-40" />;
};

export default ThreeBackground;
