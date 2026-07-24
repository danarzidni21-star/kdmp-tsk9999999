import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  lightModeOnly?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = true,
  lightModeOnly = false
}) => {
  // Dimension presets
  const dimensions = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
    xl: 'h-20'
  };

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* SVG Vector Logo matching user attachment */}
      <svg
        viewBox="0 0 380 240"
        className={`${dimensions[size]} w-auto object-contain shrink-0`}
        aria-label="KOPDES Merah Putih Logo"
      >
        <defs>
          <style>{`
            .kopdes-red { fill: #C81E2B; }
            .kopdes-dark { fill: ${lightModeOnly ? '#1E293B' : 'currentColor'}; }
          `}</style>
        </defs>

        {/* Flag Pole & Top Sphere */}
        <line x1="162" y1="48" x2="162" y2="10" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="162" cy="8" r="4" fill="#64748B" />

        {/* Waving Indonesian Flag */}
        {/* Top Red Half */}
        <path d="M 162,11 C 145,5 135,22 108,12 L 108,25 C 135,35 145,18 162,24 Z" fill="#E11D48" />
        {/* Bottom White Half */}
        <path
          d="M 162,24 C 145,18 135,35 108,25 L 108,38 C 135,48 145,31 162,37 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="0.8"
        />

        {/* House Frame (Left Wall & Roof) */}
        <path
          d="M 32,216 L 32,128 L 152,54 C 158,50 162,54 162,62 L 162,168 C 162,178 150,185 138,173 C 135,169 135,158 135,153"
          fill="none"
          stroke="#C81E2B"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Bottom Red Base Bar */}
        <path d="M 32,216 L 358,216" fill="none" stroke="#C81E2B" strokeWidth="18" strokeLinecap="round" />

        {/* 4 Windows Grid */}
        <rect x="78" y="126" width="18" height="18" rx="2" fill="#CBD5E1" />
        <rect x="101" y="126" width="18" height="18" rx="2" fill="#CBD5E1" />
        <rect x="78" y="149" width="18" height="18" rx="2" fill="#CBD5E1" />
        <rect x="101" y="149" width="18" height="18" rx="2" fill="#CBD5E1" />

        {/* Text "KOP" */}
        <text
          x="176"
          y="106"
          className="kopdes-red"
          fontSize="68"
          fontWeight="900"
          fontFamily="'Montserrat', 'Inter', 'Arial Black', sans-serif"
          letterSpacing="1"
        >
          KOP
        </text>

        {/* Text "DES" */}
        <text
          x="176"
          y="168"
          className="kopdes-red"
          fontSize="68"
          fontWeight="900"
          fontFamily="'Montserrat', 'Inter', 'Arial Black', sans-serif"
          letterSpacing="1"
        >
          DES
        </text>

        {/* Text "MERAH PUTIH" */}
        <text
          x="172"
          y="202"
          className="kopdes-dark"
          fontSize="25"
          fontWeight="800"
          fontFamily="'Montserrat', 'Inter', 'Arial Black', sans-serif"
          letterSpacing="2"
        >
          MERAH PUTIH
        </text>
      </svg>

      {showSubtitle && (
        <div className="flex flex-col text-left">
          <span className="font-bold text-slate-900 dark:text-white text-sm leading-tight">
            Desa Karangnunggal
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
            Kab. Tasikmalaya
          </span>
        </div>
      )}
    </div>
  );
};
