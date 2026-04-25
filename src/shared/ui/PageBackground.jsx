import React, { useMemo } from 'react';

export default function PageBackground() {
  // Generate FEWER stars - 30 instead of 80
  const stars = useMemo(() => 
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: Math.random() * 1 + 0.3,
      opacity: Math.random() * 0.5 + 0.2,
      duration: Math.random() * 3 + 2,
    })), 
  []);

  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
      {/* Space Background */}
      <div className="absolute inset-0 bg-black"></div>
      
      {/* Animated Nebula Clouds */}
      <div className="absolute inset-0 overflow-hidden">
        <style>{`
          @keyframes nebula-flow-1 {
            0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.2; }
            50% { transform: translateY(-10px) translateX(5px); opacity: 0.35; }
          }
          
          @keyframes nebula-flow-2 {
            0%, 100% { transform: translateX(0px) scale(1); opacity: 0.15; }
            50% { transform: translateX(10px) scale(1.02); opacity: 0.25; }
          }
          
          @keyframes nebula-flow-3 {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.1; }
            50% { transform: translateY(8px) rotate(1deg); opacity: 0.2; }
          }
          
          @keyframes twinkle {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 0.8; }
          }
          
          @keyframes float-icon {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
            50% { transform: translateY(-20px) rotate(5deg); opacity: 0.6; }
          }
          
          @keyframes float-icon-2 {
            0%, 100% { transform: translateX(0px) translateY(0px); opacity: 0.2; }
            50% { transform: translateX(15px) translateY(-15px); opacity: 0.5; }
          }
          
          @keyframes pulse-circle {
            0%, 100% { r: 60px; opacity: 0.1; }
            50% { r: 80px; opacity: 0.2; }
          }
          
          @keyframes orbit-1 {
            0%, 100% { transform: rotate(0deg) translateX(120px) rotate(0deg); }
            100% { transform: rotate(360deg) translateX(120px) rotate(-360deg); }
          }
          
          @keyframes orbit-2 {
            0%, 100% { transform: rotate(0deg) translateX(150px) rotate(0deg); }
            100% { transform: rotate(-360deg) translateX(150px) rotate(360deg); }
          }
          
          @keyframes orbit-3 {
            0%, 100% { transform: rotate(0deg) translateX(100px) rotate(0deg); }
            100% { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
          }
          
          @keyframes float-asteroid {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(180deg); }
          }
          
          @keyframes wave {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
          }
          
          .nebula-1 { animation: nebula-flow-1 15s ease-in-out infinite; }
          .nebula-2 { animation: nebula-flow-2 20s ease-in-out infinite; }
          .nebula-3 { animation: nebula-flow-3 18s ease-in-out infinite; }
          .star-point { animation: twinkle var(--duration, 3s) ease-in-out infinite; }
        `}</style>
        
        {/* Nebula Clouds - Simplified */}
        <div className="nebula-1 absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl" 
          style={{ background: 'radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, rgba(168, 85, 247, 0.1) 50%, transparent 70%)' }}></div>
        <div className="nebula-2 absolute top-20 right-0 w-80 h-80 rounded-full blur-3xl" 
          style={{ background: 'radial-gradient(circle, rgba(147, 51, 234, 0.15) 0%, rgba(59, 130, 246, 0.08) 50%, transparent 70%)' }}></div>
        <div className="nebula-3 absolute bottom-10 left-1/4 w-72 h-72 rounded-full blur-3xl" 
          style={{ background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, rgba(168, 85, 247, 0.05) 50%, transparent 70%)' }}></div>

        {/* Floating Musical Notes - Disabled for performance */}
        {/* Orbiting Elements - Disabled for performance */}
        {/* Floating Asteroids - Disabled for performance */}
      </div>
      
      {/* Starfield - Static background instead of SVG for performance */}
      <div className="absolute inset-0 w-full h-full opacity-50 z-5" style={{ 
        background: `radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)),
                     radial-gradient(2px 2px at 60px 70px, #fff, rgba(0,0,0,0)),
                     radial-gradient(1px 1px at 50px 50px, #ddd, rgba(0,0,0,0)),
                     radial-gradient(1px 1px at 130px 80px, #fff, rgba(0,0,0,0)),
                     radial-gradient(2px 2px at 90px 10px, #fff, rgba(0,0,0,0))`,
        backgroundSize: '200px 200px',
        backgroundPosition: '0 0, 40px 60px, 130px 270px, 70px 100px, 100px 50px'
      }}></div>

      {/* Soundwave at Bottom - Disabled for performance */}
    </div>
  );
}
