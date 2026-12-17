import React from 'react';

interface ChapterSceneArtProps {
  chapterId: string;
}

export const ChapterSceneArt: React.FC<ChapterSceneArtProps> = ({ chapterId }) => {
  switch (chapterId) {
    // A1 Ch2: Uncle Azad's Warm Bakery (Stone arch, glowing oven, bread loaves, morning sky)
    case 'a1-ch2':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="a1c2-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="55%" stopColor="#dbeafe" />
              <stop offset="100%" stopColor="#ede9fe" />
            </linearGradient>
            <radialGradient id="a1c2-fire" cx="50%" cy="65%" r="55%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="45%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#9333ea" stopOpacity="0.15" />
            </radialGradient>
            <linearGradient id="a1c2-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#312e81" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#a1c2-sky)" />
          <path d="M0 120 Q200 60 400 110 T800 90 L800 450 L0 450 Z" fill="#c7d2fe" opacity="0.45" />
          {/* Bakery Stone Facade */}
          <rect x="110" y="65" width="580" height="350" rx="28" fill="url(#a1c2-wall)" />
          {/* Awning Stripes */}
          <path d="M90 85 L710 85 L730 135 L70 135 Z" fill="#2563eb" />
          <path d="M160 85 L220 85 L228 135 L152 135 Z" fill="#ffffff" opacity="0.92" />
          <path d="M290 85 L350 85 L354 135 L286 135 Z" fill="#ffffff" opacity="0.92" />
          <path d="M420 85 L480 85 L484 135 L416 135 Z" fill="#ffffff" opacity="0.92" />
          <path d="M550 85 L610 85 L618 135 L542 135 Z" fill="#ffffff" opacity="0.92" />
          {/* Glowing Stone Oven Arch */}
          <path d="M270 365 L270 235 A130 125 0 0 1 530 235 L530 365 Z" fill="#4338ca" stroke="#93c5fd" strokeWidth="4" />
          <path d="M305 365 L305 245 A95 90 0 0 1 495 245 L495 365 Z" fill="url(#a1c2-fire)" />
          {/* Bakery Counter & Warm Loaves */}
          <rect x="145" y="340" width="510" height="55" rx="14" fill="#1d4ed8" stroke="#bfdbfe" strokeWidth="2.5" />
          <ellipse cx="225" cy="336" rx="34" ry="16" fill="#fbbf24" />
          <ellipse cx="305" cy="336" rx="36" ry="17" fill="#f59e0b" />
          <ellipse cx="485" cy="336" rx="36" ry="17" fill="#fbbf24" />
          <ellipse cx="568" cy="336" rx="32" ry="15" fill="#f59e0b" />
          {/* Steam Wisps */}
          <path d="M370 295 Q355 265 375 235 T365 185" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
          <path d="M430 295 Q445 265 425 235 T435 185" fill="none" stroke="#fde68a" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          {/* Woven Basket */}
          <path d="M585 375 L645 375 L635 415 L595 415 Z" fill="#7c3aed" stroke="#e9d5ff" strokeWidth="2.5" />
        </svg>
      );

    // A1 Ch4: Fountain Square & Stone Citadel Map
    case 'a1-ch4':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="a1c4-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="55%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#ede9fe" />
            </linearGradient>
            <linearGradient id="a1c4-citadel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#312e81" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#a1c4-sky)" />
          <circle cx="640" cy="95" r="46" fill="#ffffff" opacity="0.9" />
          {/* High Stone Citadel Steps */}
          <path d="M410 325 L410 190 L445 190 L445 155 L520 155 L520 125 L620 125 L620 165 L695 165 L695 325 Z" fill="url(#a1c4-citadel)" />
          <path d="M540 325 L540 245 A32 32 0 0 1 604 245 L604 325 Z" fill="#93c5fd" />
          {/* Ground Plaza */}
          <rect y="320" width="800" height="130" fill="#eff6ff" />
          <path d="M0 365 L800 365" stroke="#bfdbfe" strokeWidth="2" />
          {/* Stone Fountain */}
          <ellipse cx="220" cy="340" rx="115" ry="24" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="3" />
          <rect x="206" y="255" width="28" height="80" rx="6" fill="#6366f1" />
          <ellipse cx="220" cy="255" rx="52" ry="12" fill="#93c5fd" />
          <path d="M220 250 Q190 195 155 245" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
          <path d="M220 250 Q250 195 285 245" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
          {/* Traveler Paper Map Card */}
          <g transform="translate(360 280) rotate(-6)">
            <rect width="120" height="78" rx="8" fill="#ffffff" stroke="#7c3aed" strokeWidth="3" />
            <path d="M18 55 Q48 25 75 42 T105 22" fill="none" stroke="#2563eb" strokeWidth="3.5" strokeDasharray="6 4" />
            <circle cx="102" cy="24" r="6" fill="#9333ea" />
          </g>
        </svg>
      );

    // A2 Ch2: Winding Mountain Valley & Rain Showers
    case 'a2-ch2':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="a2c2-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="50%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#c4b5fd" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#a2c2-sky)" />
          {/* Clouds */}
          <g fill="#ffffff" opacity="0.88">
            <ellipse cx="180" cy="105" rx="75" ry="28" />
            <ellipse cx="230" cy="92" rx="55" ry="26" />
            <ellipse cx="600" cy="85" rx="85" ry="28" />
            <ellipse cx="655" cy="96" rx="55" ry="24" />
          </g>
          {/* Mountain Layers */}
          <path d="M0 310 L185 130 L365 265 L540 110 L800 295 L800 450 L0 450 Z" fill="#312e81" />
          <path d="M0 360 L140 245 L330 335 L580 215 L800 340 L800 450 L0 450 Z" fill="#1d4ed8" />
          {/* Winding Valley River */}
          <path d="M460 275 Q370 315 445 360 T360 450 L455 450 Q535 375 495 335 T515 275 Z" fill="#93c5fd" opacity="0.92" />
          {/* Purple & White Wildflowers */}
          <circle cx="115" cy="390" r="8" fill="#c084fc" />
          <circle cx="150" cy="408" r="6" fill="#ffffff" />
          <circle cx="215" cy="382" r="9" fill="#a855f7" />
          <circle cx="645" cy="395" r="8" fill="#c084fc" />
          <circle cx="695" cy="380" r="7" fill="#ffffff" />
          {/* Silver Rain Streaks */}
          <g stroke="#e0e7ff" strokeWidth="2" opacity="0.55" strokeLinecap="round">
            <line x1="120" y1="150" x2="105" y2="195" />
            <line x1="280" y1="140" x2="265" y2="185" />
            <line x1="470" y1="130" x2="455" y2="175" />
            <line x1="650" y1="150" x2="635" y2="195" />
          </g>
        </svg>
      );

    // A2 Ch4: Village Lanterns in Purple Twilight
    case 'a2-ch4':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="a2c4-dusk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="55%" stopColor="#4338ca" />
              <stop offset="100%" stopColor="#7e22ce" />
            </linearGradient>
            <radialGradient id="a2c4-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#a2c4-dusk)" />
          {/* Stars */}
          <g fill="#ffffff" opacity="0.85">
            <circle cx="120" cy="70" r="2.5" />
            <circle cx="240" cy="48" r="2" />
            <circle cx="420" cy="65" r="3" />
            <circle cx="585" cy="42" r="2.5" />
            <circle cx="710" cy="80" r="2" />
          </g>
          {/* Mountain Village Houses */}
          <path d="M0 320 Q200 250 420 295 T800 270 L800 450 L0 450 Z" fill="#17153b" />
          <rect x="130" y="255" width="145" height="120" rx="8" fill="#312e81" />
          <polygon points="118,255 202,195 288,255" fill="#4f46e5" />
          <rect x="440" y="220" width="210" height="165" rx="10" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
          <polygon points="425,220 545,148 665,220" fill="#3730a3" />
          {/* Warm Windows & Lanterns */}
          <rect x="165" y="290" width="32" height="36" rx="4" fill="#fde68a" />
          <rect x="215" y="290" width="32" height="36" rx="4" fill="#fbbf24" />
          <rect x="480" y="260" width="42" height="48" rx="6" fill="#fde68a" />
          <rect x="565" y="260" width="42" height="48" rx="6" fill="#fbbf24" />
          {/* Hanging Lantern Glow */}
          <circle cx="385" cy="255" r="65" fill="url(#a2c4-glow)" />
          <rect x="373" y="238" width="24" height="34" rx="8" fill="#fde68a" stroke="#ffffff" strokeWidth="2" />
          {/* Plane Tree Silhouette */}
          <circle cx="320" cy="300" r="55" fill="#312e81" opacity="0.9" />
          <rect x="312" y="335" width="16" height="65" fill="#1e1b4b" />
        </svg>
      );

    // B1 Ch2: Spiral Staircase, Royal Blue Banner & Walnut Grandfather Clock
    case 'b1-ch2':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="b1c2-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="60%" stopColor="#e0e7ff" />
              <stop offset="100%" stopColor="#f3e8ff" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#b1c2-bg)" />
          {/* Royal Blue Star Banner */}
          <path d="M135 30 L265 30 L265 280 L200 245 L135 280 Z" fill="#1d4ed8" stroke="#c7d2fe" strokeWidth="3" />
          <polygon points="200,85 210,115 242,115 216,133 226,163 200,145 174,163 184,133 158,115 190,115" fill="#fde68a" />
          {/* Spiral Iron Steps */}
          <path d="M350 420 Q420 320 340 220 T420 55" fill="none" stroke="#4338ca" strokeWidth="10" strokeLinecap="round" />
          <rect x="320" y="360" width="95" height="12" rx="6" fill="#6366f1" />
          <rect x="345" y="295" width="95" height="12" rx="6" fill="#4f46e5" />
          <rect x="325" y="230" width="95" height="12" rx="6" fill="#6366f1" />
          <rect x="355" y="165" width="95" height="12" rx="6" fill="#4f46e5" />
          {/* Walnut Grandfather Clock at 5:00 */}
          <rect x="520" y="75" width="135" height="335" rx="18" fill="#312e81" stroke="#a855f7" strokeWidth="3" />
          <circle cx="587" cy="145" r="46" fill="#ffffff" stroke="#c084fc" strokeWidth="4" />
          {/* Clock Hands at 5:00 */}
          <line x1="587" y1="145" x2="587" y2="112" stroke="#1e1b4b" strokeWidth="4" strokeLinecap="round" />
          <line x1="587" y1="145" x2="608" y2="165" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" />
          <circle cx="587" cy="145" r="5" fill="#2563eb" />
          {/* Keyhole Accent Frame */}
          <rect x="545" y="220" width="84" height="150" rx="10" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <circle cx="587" cy="285" r="14" fill="#fbbf24" opacity="0.9" />
        </svg>
      );

    // B1 Ch4: Bilingual Reading Corner in Morning Light
    case 'b1-ch4':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="b1c4-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#dbeafe" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#ede9fe" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#b1c4-bg)" />
          {/* Sunlight Beams */}
          <polygon points="150,0 380,0 590,450 260,450" fill="#fde68a" opacity="0.28" />
          {/* Tall Arched Library Window */}
          <path d="M130 310 L130 135 A95 95 0 0 1 320 135 L320 310 Z" fill="#93c5fd" stroke="#1e40af" strokeWidth="5" />
          <line x1="225" y1="40" x2="225" y2="310" stroke="#1e40af" strokeWidth="4" />
          <line x1="130" y1="185" x2="320" y2="185" stroke="#1e40af" strokeWidth="4" />
          {/* Round Reading Table & Open Books */}
          <ellipse cx="470" cy="330" rx="195" ry="38" fill="#4f46e5" stroke="#ffffff" strokeWidth="3" />
          <rect x="450" y="365" width="40" height="65" rx="8" fill="#312e81" />
          {/* Open Dual Books */}
          <path d="M365 305 Q410 290 445 305 L445 335 Q410 322 365 335 Z" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
          <path d="M445 305 Q485 290 525 305 L525 335 Q485 322 445 335 Z" fill="#eff6ff" stroke="#7c3aed" strokeWidth="2.5" />
          {/* Glass Display Case with Brass Key */}
          <rect x="615" y="195" width="110" height="145" rx="14" fill="#ffffff" fillOpacity="0.65" stroke="#6366f1" strokeWidth="3" />
          <circle cx="670" cy="245" r="14" fill="none" stroke="#f59e0b" strokeWidth="5" />
          <line x1="670" y1="259" x2="670" y2="305" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
          <line x1="670" y1="292" x2="684" y2="292" stroke="#f59e0b" strokeWidth="4" />
        </svg>
      );

    // B2 Ch2: Radio Waveforms Over Mountain Ridge
    case 'b2-ch2':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="b2c2-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#b2c2-bg)" />
          {/* Radio Waves */}
          <circle cx="240" cy="180" r="65" fill="none" stroke="#60a5fa" strokeWidth="2.5" opacity="0.7" />
          <circle cx="240" cy="180" r="115" fill="none" stroke="#818cf8" strokeWidth="2" strokeDasharray="8 6" opacity="0.55" />
          <circle cx="240" cy="180" r="175" fill="none" stroke="#c084fc" strokeWidth="2" strokeDasharray="12 8" opacity="0.4" />
          {/* Observatory Antenna Spire */}
          <polygon points="240,185 215,340 265,340" fill="#3b82f6" />
          <circle cx="240" cy="180" r="10" fill="#fde68a" />
          {/* Ridge Mountains */}
          <path d="M0 360 L195 270 L390 340 L595 245 L800 355 L800 450 L0 450 Z" fill="#172554" />
          {/* Signal Oscilloscope Monitor Right */}
          <rect x="445" y="135" width="275" height="175" rx="18" fill="#090d29" stroke="#60a5fa" strokeWidth="3" />
          <path
            d="M465 225 L505 225 L522 185 L542 260 L562 200 L580 242 L598 225 L640 225 L655 170 L672 265 L690 225 L705 225"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // B2 Ch4: First Snow & Violet Dawn Over Valley
    case 'b2-ch4':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="b2c4-dawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="48%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#b2c4-dawn)" />
          <circle cx="520" cy="240" r="78" fill="#ffffff" opacity="0.88" />
          {/* Snow-Capped Peaks */}
          <path d="M0 340 L175 160 L345 315 L520 140 L705 290 L800 225 L800 450 L0 450 Z" fill="#1e1b4b" />
          <polygon points="175,160 120,218 165,205 190,225 232,212" fill="#ffffff" opacity="0.95" />
          <polygon points="520,140 460,204 510,188 540,212 582,196" fill="#ffffff" opacity="0.95" />
          {/* Valley Pines */}
          <path d="M0 390 Q240 330 480 390 T800 370 L800 450 L0 450 Z" fill="#172554" />
        </svg>
      );

    // C1 Ch2: Inverted Spiral of 64 Cobalt Chandelier Petals
    case 'c1-ch2':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="c1c2-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#581c87" />
            </linearGradient>
            <radialGradient id="c1c2-core" cx="50%" cy="35%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#93c5fd" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#c1c2-bg)" />
          <circle cx="400" cy="175" r="185" fill="url(#c1c2-core)" opacity="0.5" />
          {/* Chandelier Brass Stem */}
          <line x1="400" y1="0" x2="400" y2="85" stroke="#fbbf24" strokeWidth="6" />
          <ellipse cx="400" cy="95" rx="185" ry="28" fill="none" stroke="#fde68a" strokeWidth="4" />
          {/* Cobalt & Amethyst Blown Glass Petals */}
          <g opacity="0.92">
            <path d="M240 110 C225 170 250 225 270 235 C285 210 278 155 255 110 Z" fill="#3b82f6" stroke="#dbeafe" strokeWidth="2" />
            <path d="M300 118 C285 190 315 265 335 280 C352 250 342 180 318 118 Z" fill="#6366f1" stroke="#e0e7ff" strokeWidth="2" />
            <path d="M385 122 C370 215 392 315 400 345 C414 315 430 215 415 122 Z" fill="#ffffff" stroke="#93c5fd" strokeWidth="2.5" />
            <path d="M500 118 C515 190 485 265 465 280 C448 250 458 180 482 118 Z" fill="#7c3aed" stroke="#f3e8ff" strokeWidth="2" />
            <path d="M560 110 C575 170 550 225 530 235 C515 210 522 155 545 110 Z" fill="#9333ea" stroke="#e9d5ff" strokeWidth="2" />
          </g>
        </svg>
      );

    // C1 Ch4: Public Hall Domed Ceiling with Dancing Sapphire & Violet Light
    case 'c1-ch4':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="c1c4-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="65%" stopColor="#312e81" />
              <stop offset="100%" stopColor="#eff6ff" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#c1c4-bg)" />
          {/* Classical Marble Columns */}
          <rect x="95" y="135" width="44" height="270" fill="#e0e7ff" opacity="0.88" />
          <rect x="661" y="135" width="44" height="270" fill="#e0e7ff" opacity="0.88" />
          {/* Domed Arch */}
          <path d="M95 140 A305 145 0 0 1 705 140" fill="none" stroke="#c7d2fe" strokeWidth="6" />
          {/* Radiant Sapphire Chandelier & Violet Floor Reflections */}
          <circle cx="400" cy="145" r="46" fill="#ffffff" />
          <polygon points="400,165 180,415 310,415" fill="#60a5fa" opacity="0.35" />
          <polygon points="400,165 495,415 620,415" fill="#a855f7" opacity="0.38" />
          <rect y="390" width="800" height="60" fill="#dbeafe" />
        </svg>
      );

    // C2 Ch2: Autumn Reed Confluence & Boatman Drawing Tidal Memory
    case 'c2-ch2':
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="c2c2-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#dbeafe" />
              <stop offset="55%" stopColor="#c7d2fe" />
              <stop offset="100%" stopColor="#e9d5ff" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#c2c2-bg)" />
          {/* Two Joining River Channels */}
          <path d="M0 155 Q230 165 390 250 T800 325 L800 450 L0 450 Z" fill="#2563eb" opacity="0.85" />
          <path d="M510 0 Q450 135 390 250 L495 265 Q560 130 645 0 Z" fill="#4f46e5" opacity="0.78" />
          {/* Boat & Oar */}
          <path d="M275 305 Q365 335 455 305 L430 330 Q365 348 300 330 Z" fill="#1e1b4b" />
          <line x1="360" y1="275" x2="435" y2="355" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
          {/* River Reeds */}
          <g stroke="#312e81" strokeWidth="4" strokeLinecap="round">
            <line x1="80" y1="450" x2="65" y2="310" />
            <line x1="105" y1="450" x2="122" y2="295" />
            <line x1="705" y1="450" x2="685" y2="305" />
            <line x1="735" y1="450" x2="752" y2="290" />
          </g>
        </svg>
      );

    // C2 Ch4: Wide Dusk River Reflecting Violet Stars
    case 'c2-ch4':
    default:
      return (
        <svg viewBox="0 0 800 450" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="c2c4-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090d29" />
              <stop offset="55%" stopColor="#312e81" />
              <stop offset="100%" stopColor="#7e22ce" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#c2c4-sky)" />
          <g fill="#ffffff" opacity="0.9">
            <circle cx="155" cy="65" r="2.5" />
            <circle cx="315" cy="48" r="3" />
            <circle cx="485" cy="72" r="2.5" />
            <circle cx="655" cy="52" r="3" />
          </g>
          {/* Distant Embankment Hills */}
          <path d="M0 245 Q220 205 460 238 T800 225 L800 290 L0 290 Z" fill="#1e1b4b" />
          {/* Sweeping River Mirror */}
          <rect y="280" width="800" height="170" fill="#1d4ed8" opacity="0.82" />
          <path d="M85 330 Q260 315 440 340 T725 328" fill="none" stroke="#e9d5ff" strokeWidth="3" opacity="0.7" />
          <path d="M145 385 Q340 365 535 390 T775 375" fill="none" stroke="#93c5fd" strokeWidth="2.5" opacity="0.65" />
        </svg>
      );
  }
};
