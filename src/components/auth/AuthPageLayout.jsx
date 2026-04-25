import React, { useMemo } from 'react';
import logoMain from 'src/assets/logo_main.png';

export default function AuthPageLayout({ children }) {
  // Generate stars array once and persist across page transitions
  const stars = useMemo(() => 
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.7 + 0.3,
      duration: Math.random() * 4 + 2,
    })), 
  []);

  return (
    <div className="min-h-screen w-full relative bg-black overflow-hidden">
      {/* Background - Fixed, Full Screen, Behind Everything */}
      <div className="fixed inset-0 w-full h-full z-0">
        {/* Space Background */}
        <div className="absolute inset-0 bg-black"></div>
        
        {/* Animated Nebula Clouds */}
        <div className="absolute inset-0 overflow-hidden">
          <style>{`
            @keyframes nebula-flow-1 {
              0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.3; }
              50% { transform: translateY(-20px) translateX(10px); opacity: 0.5; }
            }
            
            @keyframes nebula-flow-2 {
              0%, 100% { transform: translateX(0px) scale(1); opacity: 0.25; }
              50% { transform: translateX(20px) scale(1.05); opacity: 0.4; }
            }
            
            @keyframes nebula-flow-3 {
              0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.2; }
              50% { transform: translateY(15px) rotate(2deg); opacity: 0.35; }
            }
            
            @keyframes twinkle {
              0%, 100% { opacity: 0.3; }
              50% { opacity: 1; }
            }
            
            @keyframes text-float {
              0%, 100% { transform: translateY(0px); opacity: 1; }
              50% { transform: translateY(-8px); opacity: 0.95; }
            }
            
            @keyframes text-glow {
              0%, 100% { text-shadow: 0 0 20px rgba(232, 91, 138, 0.3); }
              50% { text-shadow: 0 0 40px rgba(232, 91, 138, 0.6), 0 0 60px rgba(168, 85, 247, 0.3); }
            }
            
            @keyframes logo-glow {
              0%, 100% { filter: drop-shadow(0 0 8px rgba(232, 91, 138, 0.3)); }
              50% { filter: drop-shadow(0 0 16px rgba(232, 91, 138, 0.6)); }
            }
            
            @keyframes wave {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-8px); }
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
            
            .nebula-1 {
              animation: nebula-flow-1 15s ease-in-out infinite;
            }
            
            .nebula-2 {
              animation: nebula-flow-2 20s ease-in-out infinite;
            }
            
            .nebula-3 {
              animation: nebula-flow-3 18s ease-in-out infinite;
            }
            
            .nebula-4 {
              animation: nebula-flow-1 22s ease-in-out infinite;
              animation-delay: 2s;
            }
            
            .nebula-5 {
              animation: nebula-flow-3 25s ease-in-out infinite;
              animation-delay: 1s;
            }
            
            .float-icon {
              animation: float-icon 5s ease-in-out infinite;
            }
            
            .float-icon-2 {
              animation: float-icon-2 6s ease-in-out infinite;
            }
            
            .star-point {
              animation: twinkle var(--duration, 3s) ease-in-out infinite;
            }
            
            .slogan-animated {
              animation: text-float 6s ease-in-out infinite, text-glow 4s ease-in-out infinite;
            }
            
            .subtitle-animated {
              animation: text-float 7s ease-in-out infinite;
              animation-delay: 0.5s;
            }
            
            .logo-animated {
              animation: logo-glow 4s ease-in-out infinite;
            }
            
            .wave-motion {
              animation: wave 5s ease-in-out infinite;
            }
          `}</style>
          
          {/* Nebula Cloud 1 - Purple Pink */}
          <div 
            className="nebula-1 absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl" 
            style={{
              background: 'radial-gradient(circle, rgba(236, 72, 153, 0.4) 0%, rgba(168, 85, 247, 0.2) 50%, transparent 70%)'
            }}
          ></div>
          
          {/* Nebula Cloud 2 - Purple Blue */}
          <div 
            className="nebula-2 absolute top-20 right-0 w-80 h-80 rounded-full blur-3xl" 
            style={{
              background: 'radial-gradient(circle, rgba(147, 51, 234, 0.3) 0%, rgba(59, 130, 246, 0.15) 50%, transparent 70%)'
            }}
          ></div>
          
          {/* Nebula Cloud 3 - Pink Purple */}
          <div 
            className="nebula-3 absolute bottom-10 left-1/4 w-72 h-72 rounded-full blur-3xl" 
            style={{
              background: 'radial-gradient(circle, rgba(236, 72, 153, 0.25) 0%, rgba(168, 85, 247, 0.1) 50%, transparent 70%)'
            }}
          ></div>

          {/* Nebula Cloud 4 - Blue Purple (Right Side) */}
          <div 
            className="nebula-4 absolute top-40 right-20 w-96 h-96 rounded-full blur-3xl" 
            style={{
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, rgba(168, 85, 247, 0.15) 50%, transparent 70%)'
            }}
          ></div>

          {/* Nebula Cloud 5 - Pink Blue (Bottom Right) */}
          <div 
            className="nebula-5 absolute bottom-20 right-10 w-80 h-80 rounded-full blur-3xl" 
            style={{
              background: 'radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, rgba(147, 51, 234, 0.15) 50%, transparent 70%)'
            }}
          ></div>

          {/* Decorative Floating Musical Notes */}
          <div className="float-icon absolute top-1/4 right-32 text-pink-400 opacity-40 text-5xl font-light">♪</div>
          <div className="float-icon-2 absolute top-1/3 right-1/3 text-purple-300 opacity-30 text-4xl font-light" style={{ animationDelay: '1s' }}>♫</div>
          <div className="float-icon absolute bottom-1/3 right-20 text-blue-300 opacity-30 text-3xl font-light" style={{ animationDelay: '2s' }}>♬</div>
          <div className="float-icon-2 absolute top-1/2 right-1/4 text-pink-300 opacity-25 text-4xl font-light" style={{ animationDelay: '3s' }}>♪</div>

          {/* Decorative Circles SVG */}
          <svg className="absolute inset-0 w-full h-full z-1 opacity-10" preserveAspectRatio="none">
            <defs>
              <style>{`
                .pulse-circle {
                  animation: pulse-circle 4s ease-in-out infinite;
                }
              `}</style>
            </defs>
            <circle cx="75%" cy="25%" r="60" fill="none" stroke="#E85B8A" strokeWidth="1" className="pulse-circle" />
            <circle cx="85%" cy="50%" r="50" fill="none" stroke="#A855F7" strokeWidth="1" className="pulse-circle" style={{ animationDelay: '1s' }} />
            <circle cx="70%" cy="70%" r="40" fill="none" stroke="#3B82F6" strokeWidth="1" className="pulse-circle" style={{ animationDelay: '2s' }} />
          </svg>

          {/* Orbiting Elements - Planets/Asteroids with Orbital Paths */}
          {/* Orbit 1 - Top Right Area */}
          <div className="absolute top-20 right-32 z-2">
            <div style={{ animation: 'orbit-1 25s linear infinite', transformOrigin: '0 0', width: '240px', height: '240px' }}>
              <div className="absolute top-0 left-0 w-4 h-4 rounded-full bg-pink-400 opacity-50 shadow-lg" style={{ boxShadow: '0 0 10px rgba(232, 91, 138, 0.6)' }}></div>
            </div>
            {/* Orbit Ring */}
            <svg className="absolute top-0 left-0" width="240" height="240" style={{ transform: 'translate(-120px, -120px)' }}>
              <circle cx="120" cy="120" r="120" fill="none" stroke="rgba(232, 91, 138, 0.1)" strokeWidth="1" strokeDasharray="5,5" />
            </svg>
          </div>

          {/* Orbit 2 - Bottom Right Area */}
          <div className="absolute bottom-40 right-20 z-2">
            <div style={{ animation: 'orbit-2 30s linear infinite', transformOrigin: '0 0', width: '300px', height: '300px' }}>
              <div className="absolute top-0 left-0 w-3 h-3 rounded-full bg-purple-400 opacity-60 shadow-lg" style={{ boxShadow: '0 0 8px rgba(168, 85, 247, 0.8)' }}></div>
            </div>
            {/* Orbit Ring */}
            <svg className="absolute top-0 left-0" width="300" height="300" style={{ transform: 'translate(-150px, -150px)' }}>
              <circle cx="150" cy="150" r="150" fill="none" stroke="rgba(168, 85, 247, 0.08)" strokeWidth="1" strokeDasharray="5,5" />
            </svg>
          </div>

          {/* Orbit 3 - Top Left Area */}
          <div className="absolute top-40 left-1/4 z-2">
            <div style={{ animation: 'orbit-3 20s linear infinite', transformOrigin: '0 0', width: '200px', height: '200px' }}>
              <div className="absolute top-0 left-0 w-3 h-3 rounded-full bg-blue-400 opacity-50 shadow-lg" style={{ boxShadow: '0 0 8px rgba(59, 130, 246, 0.6)' }}></div>
            </div>
            {/* Orbit Ring */}
            <svg className="absolute top-0 left-0" width="200" height="200" style={{ transform: 'translate(-100px, -100px)' }}>
              <circle cx="100" cy="100" r="100" fill="none" stroke="rgba(59, 130, 246, 0.1)" strokeWidth="1" strokeDasharray="5,5" />
            </svg>
          </div>

          {/* Floating Asteroids/Particles */}
          <div className="absolute top-1/4 left-20 float-asteroid" style={{ animation: 'float-asteroid 8s ease-in-out infinite', width: '8px', height: '8px', background: 'rgba(232, 91, 138, 0.4)', borderRadius: '50%', boxShadow: '0 0 4px rgba(232, 91, 138, 0.6)' }}></div>
          <div className="absolute top-1/3 right-1/4 float-asteroid" style={{ animation: 'float-asteroid 10s ease-in-out infinite', animationDelay: '2s', width: '6px', height: '6px', background: 'rgba(168, 85, 247, 0.3)', borderRadius: '50%', boxShadow: '0 0 3px rgba(168, 85, 247, 0.5)' }}></div>
          <div className="absolute top-3/4 left-1/3 float-asteroid" style={{ animation: 'float-asteroid 12s ease-in-out infinite', animationDelay: '4s', width: '5px', height: '5px', background: 'rgba(59, 130, 246, 0.35)', borderRadius: '50%', boxShadow: '0 0 3px rgba(59, 130, 246, 0.5)' }}></div>
          <div className="absolute top-1/2 right-1/3 float-asteroid" style={{ animation: 'float-asteroid 9s ease-in-out infinite', animationDelay: '3s', width: '7px', height: '7px', background: 'rgba(232, 91, 138, 0.25)', borderRadius: '50%', boxShadow: '0 0 3px rgba(232, 91, 138, 0.4)' }}></div>
        </div>
        
        {/* Starfield */}
        <svg className="absolute inset-0 w-full h-full opacity-70" preserveAspectRatio="xMidYMid slice">
          <defs>
            <style>{`
              .star-point {
                animation: twinkle var(--duration, 3s) ease-in-out infinite;
              }
            `}</style>
          </defs>
          {stars.map((star) => (
            <circle
              key={star.id}
              cx={`${star.x}%`}
              cy={`${star.y}%`}
              r={star.r}
              fill="white"
              className="star-point"
              style={{ 
                '--duration': `${star.duration}s`,
                opacity: star.opacity 
              }}
            />
          ))}
        </svg>

        {/* Subtle Animated Soundwave at Bottom - Full Width */}
        <svg className="absolute bottom-0 left-0 right-0 w-screen h-40 opacity-40 z-10" viewBox="0 0 1920 150" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E85B8A" stopOpacity="0.2"/>
              <stop offset="50%" stopColor="#E85B8A" stopOpacity="0.4"/>
              <stop offset="100%" stopColor="#E85B8A" stopOpacity="0.2"/>
            </linearGradient>
          </defs>
          <path
            className="wave-motion"
            fill="url(#waveGradient)"
            d="M0,80 Q400,40 800,80 T1600,80 L1920,80 L1920,150 L0,150 Z"
            opacity="0.6"
          />
          <path
            className="wave-motion"
            fill="none"
            stroke="#E85B8A"
            strokeWidth="2"
            d="M0,80 Q400,40 800,80 T1600,80 L1920,80"
            opacity="0.4"
            style={{ animationDelay: '0.5s' }}
          />
        </svg>

        {/* Logo - Top Left with Glow Effect (Desktop) */}
        <div className="hidden md:block absolute top-12 left-12 z-20">
          <img 
            src={logoMain} 
            alt="SMusic Logo" 
            className="h-20 w-auto logo-animated"
          />
        </div>

        {/* Centered Slogan (Desktop) - Positioned Left to Avoid Form */}
       
      </div>

      {/* Page Content Container */}
      {children}
    </div>
  );
}
