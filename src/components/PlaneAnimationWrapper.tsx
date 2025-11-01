import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

// Import plugins using proper CommonJS syntax
let MotionPathPlugin: any, DrawSVGPlugin: any;

// Register plugins when available
const initPlugins = async () => {
  if (typeof window !== 'undefined') {
    try {
      const motionPathModule = await import('gsap/MotionPathPlugin');
      const drawSVGModule = await import('gsap/DrawSVGPlugin');

      MotionPathPlugin = motionPathModule.MotionPathPlugin || motionPathModule.default;
      DrawSVGPlugin = drawSVGModule.DrawSVGPlugin || drawSVGModule.default;

      gsap.registerPlugin(MotionPathPlugin, DrawSVGPlugin);
      return true;
    } catch (error) {
      console.error('Failed to load GSAP plugins:', error);
      return false;
    }
  }
  return false;
};

interface PlaneAnimationWrapperProps {
  children: React.ReactNode;
  className?: string;
  autoPlay?: boolean;
  duration?: number;
  repeat?: number;
  debug?: boolean;
}

const PlaneAnimationWrapper: React.FC<PlaneAnimationWrapperProps> = ({
  children,
  className = '',
  autoPlay = true,
  duration = 4,
  repeat = -1,
  debug = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [debugInfo, setDebugInfo] = useState<string[]>([]);
  const [isReady, setIsReady] = useState(false);

  const log = (message: string) => {
    if (debug) {
      console.log(`[PlaneAnimation]: ${message}`);
      setDebugInfo(prev => [...prev.slice(-9), `${new Date().toLocaleTimeString()}: ${message}`]);
    }
  };

  useEffect(() => {
    const initializeAnimation = async () => {
      log('Component mounted, initializing...');

      if (!containerRef.current || !svgRef.current) {
        log('ERROR: Container or SVG ref not found');
        return;
      }

      // Initialize plugins first
      const pluginsLoaded = await initPlugins();
      log(`Plugins loaded: ${pluginsLoaded}`);

      const svg = svgRef.current;
      const plane = svg.querySelector('.plane');
      const motionPath = svg.querySelector('.mp');

      log(`SVG found: ${!!svg}`);
      log(`Plane element found: ${!!plane}`);
      log(`Motion path found: ${!!motionPath}`);

      if (!plane || !motionPath) {
        log('ERROR: Required SVG elements not found');
        return;
      }

      // Check if plugins are registered
      log(`MotionPathPlugin registered: ${!!gsap.plugins.MotionPathPlugin}`);
      log(`DrawSVGPlugin registered: ${!!gsap.plugins.DrawSVGPlugin}`);

      try {
        // Set initial states
        gsap.set(svg, { opacity: 0 });
        gsap.set(plane, { scale: 0.6 });

        if (pluginsLoaded && DrawSVGPlugin) {
          gsap.set(motionPath, { drawSVG: 0 });
        }

        log('Initial states set');

        // Create timeline
        const tl = gsap.timeline({
          repeat,
          defaults: { ease: "power2.inOut" },
          paused: !autoPlay,
          onStart: () => log('Animation started'),
          onComplete: () => log('Animation completed'),
          onRepeat: () => log('Animation repeating'),
          onUpdate: () => {
            if (debug) {
              const progress = tl.progress();
              if (Math.floor(progress * 100) % 10 === 0) {
                log(`Animation progress: ${Math.floor(progress * 100)}%`);
              }
            }
          }
        });

        log('Timeline created');

        // Animation sequence matching the original example
        if (pluginsLoaded && MotionPathPlugin) {
          // Full animation with motion path
          tl.fromTo(plane, {
              scale: 0.6
            }, {
              duration: duration,
              scale: 1.2,
              motionPath: {
                path: motionPath,
                align: motionPath,
                alignOrigin: [0.5, 0.5],
                autoRotate: true
              }
            }, 0)
            .to(svg, { duration: 0.7, opacity: 1 }, 0.25);

          if (DrawSVGPlugin) {
            tl.from(motionPath, { duration: 3.8, drawSVG: 0 }, 0.28)
              .to(motionPath, { duration: 2, drawSVG: "94% 94%", ease: "power2" }, "-=2");
          }

          tl.to(svg, { duration: 0.7, opacity: 0 }, "-=0.9");
        } else {
          // Fallback animation without plugins
          log('Using fallback animation without motion path');
          tl.fromTo(plane, {
              scale: 0.6,
              x: -100,
              y: 100
            }, {
              duration: duration,
              scale: 1.2,
              x: 800,
              y: -50,
              ease: "power2.inOut"
            }, 0)
            .to(svg, { duration: 0.7, opacity: 1 }, 0.25)
            .to(svg, { duration: 0.7, opacity: 0 }, "-=0.9");
        }

        timelineRef.current = tl;
        setIsReady(true);
        log('Animation timeline setup complete');

      } catch (error) {
        log(`ERROR: Animation setup failed - ${error}`);
        console.error('Animation setup error:', error);
      }
    };

    initializeAnimation();

    return () => {
      log('Component unmounting, cleaning up...');
      timelineRef.current?.kill();
    };
  }, [autoPlay, duration, repeat, debug]);

  const play = () => {
    log('Play button clicked');
    timelineRef.current?.play();
  };

  const pause = () => {
    log('Pause button clicked');
    timelineRef.current?.pause();
  };

  const restart = () => {
    log('Restart button clicked');
    timelineRef.current?.restart();
  };

  const clearDebug = () => {
    setDebugInfo([]);
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full flex flex-col items-center justify-center group ${className}`}
    >
      {/* Debug Panel */}
      {debug && (
        <div className="absolute top-4 left-4 z-50 bg-black/80 text-green-400 p-4 rounded-lg font-mono text-xs max-w-sm">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-white font-bold">Debug Console</h4>
            <button onClick={clearDebug} className="text-red-400 hover:text-red-300">Clear</button>
          </div>
          <div className="space-y-1 max-h-48 overflow-y-auto">
            <div>Status: {isReady ? 'Ready' : 'Loading...'}</div>
            <div>Plugins: {gsap.plugins.MotionPathPlugin && gsap.plugins.DrawSVGPlugin ? 'Loaded' : 'Missing'}</div>
            <div>Timeline: {timelineRef.current ? 'Created' : 'Pending'}</div>
            <hr className="border-gray-600 my-2" />
            {debugInfo.map((info, index) => (
              <div key={index} className="text-xs">{info}</div>
            ))}
          </div>
        </div>
      )}

      {/* SVG Animation Layer */}
      <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
        <svg
          ref={svgRef}
          className="w-4/5 max-w-3xl overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="-40 -180 1250 1100"
          opacity="0"
        >
          {/* Motion Path - exact replica from your example */}
          <path
            className="mp"
            fill="none"
            stroke="url(#grad)"
            strokeWidth="4"
            d="M-92 17.713c154.32 237.253 348.7 486.913 585.407 466.93 137.542-17.257 247.733-123.595 279.259-239.307 27.368-100.43-21.323-229.59-140.017-241.76-118.693-12.172-208.268 98.897-231.122 199.803-34.673 151.333 12.324 312.301 125.096 429.074C639.395 749.225 815.268 819.528 995 819"
          />

          {/* Plane - exact replica from your example */}
          <g className="plane">
            <path
              fill="url(#grad)"
              opacity="0.3"
              d="m82.8 35 215.9 94.6L79 92l3.8-57Z"
            />
            <path
              fill="url(#grad)"
              d="m82.8 35 52-23.5 163.9 118.1-216-94.5Z"
            />
            <path
              fill="url(#grad)"
              opacity="0.3"
              d="m76.8 107.1 214.4 19.6L74.7 131l2.1-23.9Z"
            />
            <path
              fill="url(#grad)"
              d="M298.8 130.4 1.9 103.3l54-45 242.9 72.1Z"
            />
          </g>

          {/* Gradient Definition - exact replica from your example */}
          <defs>
            <linearGradient
              id="grad"
              x1="154"
              x2="160"
              y1="49"
              y2="132"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="rgb(255, 135, 9)" />
              <stop offset="1" stopColor="rgb(247, 189, 248)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content Layer */}
      <div className="relative z-20 w-full h-full">
        {children}
      </div>

      {/* Control Buttons */}
      <div className="absolute bottom-4 right-4 z-30 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={play}
          className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition-colors"
          title="Play Animation"
        >
          ▶
        </button>
        <button
          onClick={pause}
          className="px-3 py-1 bg-yellow-500 text-white rounded text-sm hover:bg-yellow-600 transition-colors"
          title="Pause Animation"
        >
          ⏸
        </button>
        <button
          onClick={restart}
          className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors"
          title="Restart Animation"
        >
          ⟲
        </button>
      </div>

      {/* Status Indicator */}
      {debug && (
        <div className={`absolute bottom-4 left-4 z-30 px-3 py-1 rounded-full text-xs font-mono ${
          isReady ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {isReady ? 'READY' : 'LOADING'}
        </div>
      )}
    </div>
  );
};

export default PlaneAnimationWrapper;
