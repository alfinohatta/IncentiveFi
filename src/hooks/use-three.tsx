
'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
} from 'react';
import * as THREE from 'three';

interface ThreeContextType {
  renderer: THREE.WebGLRenderer | null;
  setMount: (mount: HTMLDivElement) => void;
}

const ThreeContext = createContext<ThreeContextType | null>(null);

// Use a module-level variable to hold the renderer instance.
// This helps prevent re-creation during React's strict mode or HMR.
let rendererInstance: THREE.WebGLRenderer | null = null;

export const ThreeProvider = ({ children }: { children: React.ReactNode }) => {
  const [renderer, setRenderer] = useState<THREE.WebGLRenderer | null>(rendererInstance);
  const [mount, setMount] = useState<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(rendererInstance);

  useEffect(() => {
    // Only create a new renderer if one doesn't already exist.
    if (mount && !rendererRef.current) {
      const newRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      newRenderer.setSize(mount.clientWidth, mount.clientHeight);
      newRenderer.setPixelRatio(window.devicePixelRatio);
      newRenderer.shadowMap.enabled = true;
      newRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
      
      // Store the instance
      rendererInstance = newRenderer;
      rendererRef.current = newRenderer;
      setRenderer(newRenderer);
      
      mount.appendChild(newRenderer.domElement);

      const handleResize = () => {
        if (mount) {
          newRenderer.setSize(mount.clientWidth, mount.clientHeight);
        }
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(mount);

      return () => {
        resizeObserver.disconnect();
        // The cleanup logic should be careful not to destroy the renderer
        // if it's still needed, especially during hot-reloads.
        // For now, we'll let it persist to avoid context loss.
      };
    } else if (mount && rendererRef.current && mount.children.length === 0) {
        // If mount is ready, and we have a renderer, but it's not in the DOM, append it.
        mount.appendChild(rendererRef.current.domElement);
        rendererRef.current.setSize(mount.clientWidth, mount.clientHeight);
    }
  }, [mount]);

  return (
    <ThreeContext.Provider value={{ renderer, setMount }}>
      {children}
    </ThreeContext.Provider>
  );
};

export const useThree = () => {
  const context = useContext(ThreeContext);
  if (!context) {
    throw new Error('useThree must be used within a ThreeProvider');
  }
  return context;
};
