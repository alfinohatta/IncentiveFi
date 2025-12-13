
'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  useCallback,
} from 'react';
import * as THREE from 'three';

interface ThreeContextType {
  renderer: THREE.WebGLRenderer | null;
  setMount: (mount: HTMLDivElement) => void;
}

const ThreeContext = createContext<ThreeContextType | null>(null);

export const ThreeProvider = ({ children }: { children: React.ReactNode }) => {
  const [renderer, setRenderer] = useState<THREE.WebGLRenderer | null>(null);
  const [mount, setMount] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (mount && !renderer) {
      const newRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      newRenderer.setSize(mount.clientWidth, mount.clientHeight);
      newRenderer.setPixelRatio(window.devicePixelRatio);
      newRenderer.shadowMap.enabled = true;
      newRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
      mount.appendChild(newRenderer.domElement);
      setRenderer(newRenderer);

      const handleResize = () => {
        if (mount) {
          newRenderer.setSize(mount.clientWidth, mount.clientHeight);
        }
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(mount);

      return () => {
        resizeObserver.disconnect();
        if (mount) {
            try {
                mount.removeChild(newRenderer.domElement);
            } catch (e) {
                // ignore, it might be already gone
            }
        }
        newRenderer.dispose();
      };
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
