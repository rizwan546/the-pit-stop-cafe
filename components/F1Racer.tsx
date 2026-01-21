import React, { useState, useEffect, useRef } from 'react';

interface F1RacerProps {
  isLaunching: boolean;
}

const F1Racer: React.FC<F1RacerProps> = ({ isLaunching }) => {
  const [telemetry, setTelemetry] = useState({ speed: 0, rpm: 1200, temp: 85, gForce: 0.0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: any;
    if (isLaunching) {
      let frame = 0;
      interval = setInterval(() => {
        frame++;
        const progress = Math.min(frame / 60, 1);
        setTelemetry({
          speed: Math.floor(progress * 320),
          rpm: Math.floor(10000 + progress * 5000),
          temp: Math.floor(85 + progress * 40),
          gForce: parseFloat((progress * 4.5).toFixed(1))
        });
      }, 16);
    } else {
      interval = setInterval(() => {
        setTelemetry(prev => ({
          ...prev,
          speed: 0,
          rpm: 1200 + Math.floor(Math.random() * 80),
          temp: 85 + Math.floor(Math.random() * 2),
          gForce: 0.0
        }));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isLaunching]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current || isLaunching) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const CAR_IMAGE_URL = "https://www.pngall.com/wp-content/uploads/19/Vibrant-2D-F1-Car-Color-Scheme-PNG.png";

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full h-[400px] md:h-[600px] flex items-center justify-center transition-all duration-1000 ease-in-out perspective-2000 ${isLaunching ? 'translate-x-[400%] scale-150 blur-3xl opacity-0' : 'translate-x-0 opacity-100'}`}
    >
      
      {/* 1. ENVIRONMENT & REFLECTIONS */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Main Floor Shadow */}
        <div 
          className="absolute bottom-[24%] left-1/2 -translate-x-1/2 w-[85%] h-[40px] bg-black/95 blur-[35px] rounded-[100%] transition-transform duration-300"
          style={{ transform: `translateX(calc(-50% + ${mousePos.x * 40}px)) scaleX(${1.1 - Math.abs(mousePos.y) * 0.1})` }}
        ></div>

        {/* Tire Contact Shadows */}
        <div className="absolute bottom-[25%] left-[25%] w-32 h-4 bg-black/80 blur-md rounded-full"></div>
        <div className="absolute bottom-[25%] right-[25%] w-32 h-4 bg-black/80 blur-md rounded-full"></div>
        
        {/* Dynamic Floor Glow */}
        <div className="absolute bottom-[25%] left-1/2 -translate-x-1/2 w-[70%] h-[4px] bg-red-600/30 blur-md shadow-[0_0_50px_rgba(225,29,72,0.5)]"></div>
        
        {/* Studio Lighting */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[160%] h-full bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08)_0%,transparent_70%)]"></div>
      </div>

      {/* 2. THE CAR & REFLECTION WRAPPER */}
      <div 
        className={`relative z-20 transition-all duration-500 ease-out transform-gpu flex flex-col items-center`}
        style={{ 
          transform: `
            rotateY(${mousePos.x * 10}deg) 
            rotateX(${mousePos.y * -6}deg) 
            translateY(${mousePos.y * 8}px)
            ${isLaunching ? 'scale(1.2) skewX(12deg)' : ''}
          ` 
        }}
      >
        {/* THE MAIN CAR IMAGE */}
        <img 
          src={CAR_IMAGE_URL} 
          alt="Red Bull Racing F1 Car" 
          loading="eager"
          className={`w-[320px] sm:w-[500px] md:w-[1000px] max-w-[95vw] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] brightness-110 contrast-110`}
        />

        {/* POLISHED FLOOR REFLECTION */}
        <div className="relative mt-[-2%] opacity-20 blur-[2px] pointer-events-none scale-y-[-1] mask-gradient">
            <img 
              src={CAR_IMAGE_URL} 
              alt="Reflection" 
              className={`w-[320px] sm:w-[500px] md:w-[1000px] max-w-[95vw] object-contain [mask-image:linear-gradient(to_top,rgba(0,0,0,1),transparent)]`}
            />
        </div>

        {/* Underglow Spark */}
        <div 
          className="absolute bottom-[22%] left-1/2 -translate-x-1/2 w-[70%] h-[15px] bg-red-600/40 blur-3xl animate-pulse rounded-full"
        ></div>
      </div>

      {/* 4. LAUNCH SPARKS */}
      {isLaunching && (
        <div className="absolute inset-0 z-40 pointer-events-none">
          {[...Array(40)].map((_, i) => (
            <div 
              key={i} 
              className="absolute w-2 h-2 bg-orange-500 rounded-full blur-[1.5px] opacity-80"
              style={{ 
                left: `${20 + Math.random() * 60}%`,
                bottom: `${20 + Math.random() * 12}%`,
                animation: 'spark-flicker 0.15s infinite',
                animationDelay: `${Math.random()}s`
              }}
            ></div>
          ))}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-red-600/30 to-transparent blur-3xl"></div>
        </div>
      )}
    </div>
  );
};

export default F1Racer;