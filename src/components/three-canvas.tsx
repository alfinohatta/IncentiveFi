
'use client';

import { cn } from '@/lib/utils';
import { useThree } from '@/hooks/use-three';
import { useRef, useEffect } from 'react';

const ThreeCanvas = ({ className }: { className?: string }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { setMount } = useThree();

  useEffect(() => {
    if (mountRef.current) {
      setMount(mountRef.current);
    }
  }, [setMount]);

  return <div ref={mountRef} className={cn("absolute inset-0 z-0", className)} />;
};

export default ThreeCanvas;
