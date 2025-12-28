
import React from 'react';

export const ProfileAvatar: React.FC = () => {
  return (
    <div className="relative w-80 h-[520px] md:w-96 md:h-[580px] group perspective-1000">
      {/* Aura de Foudre - Lightning Glow */}
      <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full scale-90 group-hover:bg-blue-400/20 transition-all duration-[2s]"></div>
      
      {/* SVG Principal : L'Avatar Ninja-Tech */}
      <svg viewBox="0 0 400 600" className="w-full h-full relative z-20 filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
        <defs>
          <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3d271d" />
            <stop offset="100%" stopColor="#281912" />
          </linearGradient>
          
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a1a1a" />
            <stop offset="100%" stopColor="#050505" />
          </linearGradient>

          <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#151515" />
            <stop offset="100%" stopColor="#2a2a2a" />
          </linearGradient>

          <filter id="lightningGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <clipPath id="ninjaMask">
            <path d="M40 0 L360 0 L400 40 L400 560 L360 600 L400 600 L40 600 L0 560 L0 40 Z" />
          </clipPath>
        </defs>

        {/* Fond : Architecture de Circuit Stylisée */}
        <g clipPath="url(#ninjaMask)">
          <rect width="400" height="600" fill="#080808" />
          <path d="M0 0 L400 600 M400 0 L0 600" stroke="#ffffff" strokeOpacity="0.02" strokeWidth="1" />
          <circle cx="200" cy="300" r="150" fill="none" stroke="#3b82f6" strokeOpacity="0.05" strokeWidth="2" />
        </g>

        {/* CORPS & VESTE (Style Sasuke/Kumo) */}
        <g className="transition-transform duration-700 group-hover:translate-y-[-10px]">
          {/* Épaules larges */}
          <path d="M50 600 Q50 450 120 420 L280 420 Q350 450 350 600 Z" fill="url(#suitGrad)" />
          
          {/* Col Haut (Sasuke Signature) */}
          <path d="M130 420 L110 330 Q110 280 160 280 L240 280 Q290 280 290 330 L270 420 Z" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
          
          {/* Détails Tech sur le col */}
          <path d="M140 290 L140 350 M260 290 L260 350" stroke="#3b82f6" strokeWidth="1" strokeOpacity="0.3" />
          
          {/* Cou */}
          <path d="M175 360 Q175 310 200 310 Q225 310 225 360" fill="url(#skinGrad)" />

          {/* VISAGE (Manga Style) */}
          <path d="M150 160 Q150 330 200 330 Q250 330 250 160 Q250 80 200 80 Q150 80 150 160" fill="url(#skinGrad)" />
          
          {/* Bandeau Protecteur AWS (Style Kumo) */}
          <rect x="150" y="115" width="100" height="35" fill="#111" />
          <rect x="175" y="118" width="50" height="28" fill="#aaa" rx="2" />
          {/* AWS Symbol on Headband */}
          <path d="M188 135 Q192 125 200 125 Q208 125 212 135 M190 138 Q200 142 210 138" fill="none" stroke="#000" strokeWidth="2" />

          {/* Cheveux (Spiky/Sasuke Style) */}
          <path d="M150 160 Q140 60 200 40 Q260 60 250 160 L280 120 Q300 180 250 200 L250 160 Q220 130 150 155 Z" fill="url(#hairGrad)" />
          <path d="M150 160 L130 220 Q120 180 150 140 Z" fill="url(#hairGrad)" />

          {/* Yeux (Intenses / Sharingan Tech) */}
          <g>
            <path d="M175 195 L190 192" stroke="#000" strokeWidth="2" />
            <path d="M175 205 L190 202" stroke="#000" strokeWidth="1" />
            <circle cx="185" cy="198" r="3" fill="#3b82f6" filter="url(#lightningGlow)" className="animate-pulse" />
            
            <path d="M225 195 L210 192" stroke="#000" strokeWidth="2" />
            <path d="M225 205 L210 202" stroke="#000" strokeWidth="1" />
            <circle cx="215" cy="198" r="3" fill="#3b82f6" filter="url(#lightningGlow)" className="animate-pulse" />
          </g>

          {/* Nez & Bouche (Sérieux Manga) */}
          <path d="M198 230 L202 230" stroke="#000" strokeWidth="1" opacity="0.3" />
          <path d="M188 275 Q200 280 212 275" fill="none" stroke="#000" strokeWidth="1.5" opacity="0.8" />
        </g>

        {/* EFFETS DE FOUDRE (Électronique GELN) */}
        <g stroke="#3b82f6" strokeWidth="2" fill="none" filter="url(#lightningGlow)" className="opacity-70">
          {/* Éclair 1 */}
          <path d="M300 100 L280 130 L310 150 L290 200" className="animate-pulse">
            <animate attributeName="d" values="M300 100 L280 130 L310 150 L290 200; M305 105 L285 135 L315 155 L295 205; M300 100 L280 130 L310 150 L290 200" dur="0.2s" repeatCount="indefinite" />
          </path>
          {/* Éclair 2 */}
          <path d="M80 300 L110 330 L90 360 L120 400" className="animate-pulse" />
        </g>

        {/* HUD Interface 2026 Overlay */}
        <g opacity="0.6">
          <