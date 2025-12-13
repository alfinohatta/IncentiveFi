'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeDodecahedron = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    camera.position.z = 2.5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Geometry
    const geometry = new THREE.DodecahedronGeometry(1, 0);
    const wireframeGeometry = new THREE.WireframeGeometry(geometry);
    
    // Materials
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color('hsl(var(--primary))').getHex(),
      metalness: 0.1,
      roughness: 0.4,
      transparent: true,
      opacity: 0.7,
    });

    const wireframeMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color('hsl(var(--primary))').getHex(),
      transparent: true,
      opacity: 0.8,
    });

    // Mesh
    const mesh = new THREE.Mesh(geometry, material);
    const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
    mesh.add(wireframe);
    scene.add(mesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(new THREE.Color('hsl(var(--accent))').getHex(), 50, 100);
    pointLight.position.set(3, 4, 5);
    scene.add(pointLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(-5, -3, -2);
    scene.add(directionalLight);


    // Animation
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      mesh.rotation.y = elapsedTime * 0.4;
      mesh.rotation.x = elapsedTime * 0.3;
      
      const scale = 1 + Math.cos(elapsedTime * 0.8) * 0.1;
      mesh.scale.set(scale, scale, scale);

      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
        if (mountRef.current) {
            camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
        }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (mountRef.current) {
      resizeObserver.observe(mountRef.current);
    }
    
    // Cleanup
    return () => {
      resizeObserver.disconnect();
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      wireframeGeometry.dispose();
      wireframeMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" />;
};

export default ThreeDodecahedron;
