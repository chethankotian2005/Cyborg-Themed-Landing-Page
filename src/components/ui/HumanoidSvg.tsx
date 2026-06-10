"use client";

export function HumanoidSvg() {
  return (
    <div className="w-full h-full max-w-[500px] relative">
      {/* HUD Data Points */}
      <div className="absolute top-[20%] left-[-20px] font-data-label text-[11px] text-[#00F5FF]">NEURAL SYNC: 94%</div>
      <div className="absolute top-[40%] right-[-20px] font-data-label text-[11px] text-[#00F5FF]">CORE TEMP: 36.7°C</div>
      <div className="absolute bottom-[20%] left-[20px] font-data-label text-[11px] text-[#00F5FF]">THREAT LEVEL: 0</div>
      
      <svg fill="none" height="600" viewBox="0 0 600 600" width="600" xmlns="http://www.w3.org/2000/svg" className="relative z-10">
        <defs>
          <linearGradient id="scanline-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#00F5FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          
          <pattern height="4" id="svg-scanlines" patternUnits="userSpaceOnUse" width="100%">
            <line stroke="black" strokeOpacity="0.2" strokeWidth="1" x1="0" x2="100%" y1="0" y2="0"></line>
          </pattern>

          {/* Mask to keep scanline animation inside humanoid */}
          <clipPath id="humanoid-clip">
            <path d="M300 100C330 100 360 130 360 170C360 210 330 240 300 240C270 240 240 210 240 170C240 130 270 100 300 100ZM300 240C220 240 150 280 150 350V500H450V350C450 280 380 240 300 240Z" />
          </clipPath>
        </defs>

        {/* Humanoid Silhouette */}
        <path d="M300 100C330 100 360 130 360 170C360 210 330 240 300 240C270 240 240 210 240 170C240 130 270 100 300 100ZM300 240C220 240 150 280 150 350V500H450V350C450 280 380 240 300 240Z" fill="#0D1B2A" fillOpacity="0.5" stroke="#00F5FF" strokeDasharray="4 4" strokeWidth="1"></path>
        
        {/* Animated Sweeping Scanlines inside the silhouette */}
        <g clipPath="url(#humanoid-clip)">
          <rect width="600" height="100" fill="url(#scanline-gradient)">
            <animate attributeName="y" values="-100;600" dur="3s" repeatCount="indefinite" />
          </rect>
          <rect width="600" height="100" fill="url(#scanline-gradient)">
            <animate attributeName="y" values="-100;600" dur="3s" begin="1.5s" repeatCount="indefinite" />
          </rect>
        </g>

        {/* Inner Circuit Lines */}
        <g clipPath="url(#humanoid-clip)" stroke="#00F5FF" strokeWidth="1" strokeOpacity="0.6">
          <path d="M300 240 V 500" strokeDasharray="2 4" />
          <path d="M220 300 H 380" strokeDasharray="2 4" />
          <path d="M250 400 L 300 350 L 350 400" fill="none" />
          <path d="M280 450 V 380 L 300 360" fill="none" />
        </g>

        {/* Circuit Overlays */}
        <g stroke="#00F5FF" strokeWidth="1.5">
          {/* Rotating Outer Ring around head */}
          <circle cx="300" cy="170" fill="none" r="80" stroke="#00F5FF" strokeWidth="1" strokeDasharray="10 5" strokeOpacity="0.4">
            <animateTransform attributeName="transform" type="rotate" from="0 300 170" to="360 300 170" dur="15s" repeatCount="indefinite" />
          </circle>

          {/* Left Eye Glow */}
          <circle cx="285" cy="165" fill="#00F5FF" r="4">
            <animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="0;1;0"></animate>
          </circle>
          {/* Circuit lines on face */}
          <path d="M285 165L260 150L250 160" fill="none"></path>
          <path d="M315 165L340 180L350 170" fill="none"></path>
          
          {/* Chest Core */}
          <circle cx="300" cy="320" fill="none" r="20" stroke="#39FF14" strokeWidth="2">
            <animate attributeName="r" dur="3s" repeatCount="indefinite" values="18;22;18"></animate>
          </circle>
          {/* Hexagon Grid */}
          <path d="M300 300L317.3 310V330L300 340L282.7 330V310L300 300Z" stroke="#39FF14" strokeOpacity="0.5"></path>
        </g>
        
        {/* Static Scanlines overlay for the graphic */}
        <rect fill="url(#svg-scanlines)" height="600" pointerEvents="none" width="600"></rect>
      </svg>
    </div>
  );
}
