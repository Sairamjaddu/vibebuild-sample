'use client';

import { Suspense, lazy, useRef } from 'react';
import type { Application } from '@splinetool/runtime';
const Spline = lazy(() => import('@splinetool/react-spline'));

interface InteractiveRobotSplineProps {
  scene: string;
  className?: string;
  scale?: number;
  autoRotate?: boolean;
  enableInteraction?: boolean;
}

export function InteractiveRobotSpline({ 
  scene, 
  className,
  scale = 1,
  autoRotate = false,
  enableInteraction = true
}: InteractiveRobotSplineProps) {
  const splineRef = useRef<Application | null>(null);

  const onLoad = (spline: Application) => {
    splineRef.current = spline;
    
    // Apply scale transformation
    if (scale !== 1) {
      const obj = spline.findObjectByName('Scene');
      if (obj && obj.scale) {
        obj.scale.x = scale;
        obj.scale.y = scale;
        obj.scale.z = scale;
      }
    }

    // Auto-rotate functionality
    if (autoRotate) {
      const animate = () => {
        const obj = spline.findObjectByName('Scene');
        if (obj && obj.rotation) {
          obj.rotation.y += 0.005;
        }
        requestAnimationFrame(animate);
      };
      animate();
    }
  };

  return (
    <Suspense
      fallback={
        <div className={`w-full h-full flex items-center justify-center bg-transparent ${className}`}>
          <div className="flex flex-col items-center gap-3">
            <svg className="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l2-2.647z"></path>
            </svg>
            <p className="text-sm text-muted-foreground">Loading 3D experience...</p>
          </div>
        </div>
      }
    >
      <Spline
        scene={scene}
        onLoad={onLoad}
        className={className}
        style={{ 
          pointerEvents: enableInteraction ? 'auto' : 'none',
          touchAction: enableInteraction ? 'auto' : 'none'
        }}
      />
    </Suspense>
  );
}
