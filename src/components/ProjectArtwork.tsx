import React from 'react';
import { ProjectVisualTheme, ResearchVisualTheme } from '../data/portfolio';

interface ProjectArtworkProps {
  theme: ProjectVisualTheme;
  className?: string;
}

/**
 * 11 genuinely distinct domain-authentic visual scenes (not generic analytics charts).
 */
export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ theme, className = '' }) => {
  switch (theme) {
    case 'jobmarket':
      // 01: Glowing 3D Skill Nebula & Career Constellation Pills
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="jmNebula" cx="50%" cy="50%" r="58%">
              <stop offset="0%" stopColor="#8055E8" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#4A8DFF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#080810" stopOpacity="1" />
            </radialGradient>
          </defs>
          <rect width="480" height="280" fill="#080810" />
          <rect width="480" height="280" fill="url(#jmNebula)" />
          {/* Orbital Skill Rings */}
          <ellipse cx="240" cy="140" rx="160" ry="62" fill="none" stroke="#8055E8" strokeOpacity="0.28" transform="rotate(-14 240 140)" />
          <ellipse cx="240" cy="140" rx="125" ry="48" fill="none" stroke="#54D9E8" strokeOpacity="0.3" transform="rotate(18 240 140)" />
          {/* Connected Skill Badges */}
          {[
            [115, 92, 'Python', '#54D9E8'],
            [355, 86, 'Scikit-learn', '#8055E8'],
            [240, 140, 'Skill Map', '#F5F5FA'],
            [128, 194, 'K-Means', '#4A8DFF'],
            [348, 192, 'Apriori', '#54D9E8'],
          ].map(([x, y, label, color], idx) => (
            <g key={idx}>
              {idx !== 2 && (
                <line x1={x as number} y1={y as number} x2={240} y2={140} stroke={color as string} strokeOpacity="0.4" strokeDasharray="3 3" />
              )}
              <rect x={(x as number) - 42} y={(y as number) - 14} width="84" height="28" rx="14" fill="#101226" stroke={color as string} strokeOpacity="0.7" />
              <text x={x as number} y={y as number} textAnchor="middle" dominantBaseline="middle" fill="#F5F5FA" fontSize="10.5" fontFamily="monospace">
                {label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'ecoguard':
      // 02: Isometric Smart Eco-Orbital Globe & Clean City Radar
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="ecoGlobe" cx="50%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#54D9E8" stopOpacity="0.34" />
              <stop offset="60%" stopColor="#101226" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#080810" stopOpacity="1" />
            </radialGradient>
          </defs>
          <rect width="480" height="280" fill="#071219" />
          <rect width="480" height="280" fill="url(#ecoGlobe)" />
          {/* 3D Latitude / Longitude Wireframe Sphere */}
          <circle cx="240" cy="140" r="76" fill="#0B1B26" fillOpacity="0.65" stroke="#54D9E8" strokeOpacity="0.55" strokeWidth="1.6" />
          <ellipse cx="240" cy="140" rx="76" ry="28" fill="none" stroke="#54D9E8" strokeOpacity="0.3" />
          <ellipse cx="240" cy="140" rx="34" ry="76" fill="none" stroke="#4A8DFF" strokeOpacity="0.3" />
          {/* Eco-Route Satellite Arc */}
          <path d="M90 190 Q240 40 390 105" fill="none" stroke="#54D9E8" strokeWidth="2.2" strokeDasharray="5 4" />
          {[
            [156, 128],
            [248, 92],
            [318, 152],
            [212, 178],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="10" fill="#54D9E8" fillOpacity="0.22" />
              <circle cx={cx} cy={cy} r="4" fill="#F5F5FA" />
            </g>
          ))}
        </svg>
      );

    case 'agriconnect':
      // 03: Harvest Terraces + Direct Farmer-Buyer Exchange Bridge
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="agSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#081C18" />
              <stop offset="100%" stopColor="#121024" />
            </linearGradient>
          </defs>
          <rect width="480" height="280" fill="url(#agSky)" />
          {/* Layered Agricultural Terraces */}
          <path d="M0 205 Q130 165 250 205 T480 185 V280 H0 Z" fill="#54D9E8" fillOpacity="0.1" />
          <path d="M0 232 Q160 198 300 228 T480 218 V280 H0 Z" fill="#54D9E8" fillOpacity="0.16" />
          {/* Farmer Node <-> Buyer Node Direct Bridge */}
          <path d="M128 118 C190 66, 290 66, 352 118" fill="none" stroke="#54D9E8" strokeWidth="2.5" />
          <path d="M128 118 C190 164, 290 164, 352 118" fill="none" stroke="#8055E8" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="74" y="98" width="108" height="40" rx="20" fill="#0B191C" stroke="#54D9E8" />
          <text x="128" y="119" textAnchor="middle" dominantBaseline="middle" fill="#F5F5FA" fontSize="11" fontFamily="monospace">FARMER</text>
          <rect x="298" y="98" width="108" height="40" rx="20" fill="#121026" stroke="#8055E8" />
          <text x="352" y="119" textAnchor="middle" dominantBaseline="middle" fill="#F5F5FA" fontSize="11" fontFamily="monospace">BUYER BID</text>
          <circle cx="240" cy="84" r="14" fill="#101226" stroke="#54D9E8" />
          <text x="240" y="85" textAnchor="middle" dominantBaseline="middle" fill="#54D9E8" fontSize="11" fontWeight="bold">₹</text>
        </svg>
      );

    case 'netscope':
      // 04: 3D Multi-Hop Fiber Optic Router Mesh
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="280" fill="#080F24" />
          <radialGradient id="nsCore" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#4A8DFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#080810" stopOpacity="0" />
          </radialGradient>
          <rect width="480" height="280" fill="url(#nsCore)" />
          {[
            [86, 140, 180, 74], [86, 140, 180, 206], [180, 74, 300, 74],
            [180, 206, 300, 206], [180, 74, 240, 140], [180, 206, 240, 140],
            [240, 140, 300, 74], [240, 140, 300, 206], [300, 74, 394, 140],
            [300, 206, 394, 140],
          ].map(([x1, y1, x2, y2], idx) => (
            <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke={idx % 2 === 0 ? '#4A8DFF' : '#54D9E8'} strokeOpacity="0.6" strokeWidth="2" />
          ))}
          {[
            [86, 140, 'R1', '#54D9E8'], [180, 74, 'R2', '#4A8DFF'], [180, 206, 'R3', '#4A8DFF'],
            [240, 140, 'CORE', '#8055E8'], [300, 74, 'SW1', '#54D9E8'], [300, 206, 'SW2', '#54D9E8'],
            [394, 140, 'GW', '#F5F5FA'],
          ].map(([cx, cy, lbl, color], idx) => (
            <g key={idx}>
              <circle cx={cx as number} cy={cy as number} r="18" fill="#0B132B" stroke={color as string} strokeWidth="1.8" />
              <text x={cx as number} y={cy as number} textAnchor="middle" dominantBaseline="middle" fill="#F5F5FA" fontSize="9" fontFamily="monospace">
                {lbl}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'trust360':
      // 05: Holographic Biometric Face-Mesh & Forensic Verification Shield
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="280" fill="#110B22" />
          <circle cx="240" cy="140" r="88" fill="none" stroke="#8055E8" strokeOpacity="0.4" strokeDasharray="6 6" />
          <polygon points="240,70 296,102 296,166 240,204 184,166 184,102" fill="#8055E8" fillOpacity="0.16" stroke="#54D9E8" strokeWidth="2" />
          {/* Biometric Mesh Triangle Nodes */}
          <polygon points="240,104 268,144 212,144" fill="none" stroke="#4A8DFF" strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="150" y1="138" x2="330" y2="138" stroke="#54D9E8" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="240" cy="104" r="4" fill="#54D9E8" />
          <circle cx="268" cy="144" r="4" fill="#54D9E8" />
          <circle cx="212" cy="144" r="4" fill="#54D9E8" />
          <circle cx="240" cy="166" r="5" fill="#F5F5FA" />
        </svg>
      );

    case 'civicsense':
      // 06: Bilingual English <-> Tamil Policy Bridge
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="280" fill="#0C1324" />
          <rect x="64" y="64" width="144" height="152" rx="18" fill="#10162F" stroke="#8055E8" strokeOpacity="0.65" />
          <rect x="272" y="64" width="144" height="152" rx="18" fill="#10162F" stroke="#54D9E8" strokeOpacity="0.65" />
          <text x="136" y="100" textAnchor="middle" fill="#8055E8" fontSize="13" fontWeight="bold" fontFamily="monospace">ENGLISH</text>
          <text x="344" y="100" textAnchor="middle" fill="#54D9E8" fontSize="14" fontWeight="bold">தமிழ்</text>
          {[126, 152, 178].map((y, i) => (
            <React.Fragment key={y}>
              <rect x="84" y={y} width={i === 1 ? 82 : 104} height="8" rx="4" fill="#8055E8" fillOpacity="0.45" />
              <rect x="292" y={y} width={i === 1 ? 104 : 84} height="8" rx="4" fill="#54D9E8" fillOpacity="0.45" />
            </React.Fragment>
          ))}
          <circle cx="240" cy="140" r="18" fill="#080810" stroke="#4A8DFF" strokeWidth="2" />
          <text x="240" y="142" textAnchor="middle" dominantBaseline="middle" fill="#F5F5FA" fontSize="13">⇄</text>
        </svg>
      );

    case 'cascadeguard':
      // 07: 3D Isometric Flood & Power Grid Dependency Terrain
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="280" fill="#0A1228" />
          <polygon points="240,46 396,136 240,226 84,136" fill="#101733" stroke="#4A8DFF" strokeOpacity="0.5" strokeWidth="1.6" />
          <polygon points="240,78 348,140 240,202 132,140" fill="#54D9E8" fillOpacity="0.06" stroke="#54D9E8" strokeOpacity="0.35" />
          {/* 3D Infrastructure Pillars */}
          {[
            [192, 128, 30, '#8055E8'],
            [248, 108, 42, '#54D9E8'],
            [302, 142, 26, '#4A8DFF'],
          ].map(([x, y, h, c], idx) => (
            <g key={idx}>
              <rect x={(x as number) - 8} y={(y as number) - (h as number)} width="16" height={h as number} rx="3" fill={c as string} fillOpacity="0.75" />
              <circle cx={x as number} cy={(y as number) - (h as number)} r="4" fill="#F5F5FA" />
            </g>
          ))}
          <path d="M192 128 L248 108 L302 142" fill="none" stroke="#54D9E8" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      );

    case 'pest':
      // 08: Botanical Crop Leaf Bio-Scanner & Protection Reticle
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="280" fill="#071815" />
          <circle cx="240" cy="140" r="95" fill="none" stroke="#54D9E8" strokeOpacity="0.2" strokeDasharray="4 5" />
          <path d="M240 52 C302 82, 320 152, 240 226 C160 152, 178 82, 240 52 Z" fill="#54D9E8" fillOpacity="0.14" stroke="#54D9E8" strokeWidth="2.2" />
          <line x1="240" y1="68" x2="240" y2="212" stroke="#54D9E8" strokeOpacity="0.6" strokeWidth="1.6" />
          <path d="M240 124 L274 102 M240 152 L206 128 M240 176 L272 154" stroke="#54D9E8" strokeOpacity="0.45" strokeWidth="1.4" />
          {/* Target Reticle */}
          <circle cx="268" cy="128" r="20" fill="#8055E8" fillOpacity="0.22" stroke="#8055E8" strokeWidth="1.6" />
          <path d="M258 128 H278 M268 118 V138" stroke="#F5F5FA" strokeWidth="1.5" />
        </svg>
      );

    case 'burnout':
      // 09: Circadian Balance & Digital Wellbeing Radial Ring
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="280" fill="#130E22" />
          <circle cx="240" cy="140" r="82" fill="none" stroke="#F5F5FA" strokeOpacity="0.08" strokeWidth="14" />
          <circle cx="240" cy="140" r="82" fill="none" stroke="#54D9E8" strokeWidth="14" strokeDasharray="320 520" strokeLinecap="round" transform="rotate(-90 240 140)" />
          <circle cx="240" cy="140" r="56" fill="none" stroke="#8055E8" strokeWidth="10" strokeDasharray="210 400" strokeLinecap="round" transform="rotate(40 240 140)" />
          <text x="240" y="136" textAnchor="middle" fill="#F5F5FA" fontSize="13" fontWeight="bold" fontFamily="monospace">BALANCE</text>
          <text x="240" y="155" textAnchor="middle" fill="#54D9E8" fontSize="10" fontFamily="monospace">SCREEN · REST</text>
        </svg>
      );

    case 'smarthome':
      // 10: 3D Isometric Connected Smart Home Blueprint & IoT Lifecycle Nodes
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="280" fill="#0B1328" />
          <path d="M135 130 L240 52 L345 130 V222 H135 Z" fill="#101836" stroke="#4A8DFF" strokeWidth="2" />
          <circle cx="240" cy="152" r="42" fill="none" stroke="#54D9E8" strokeOpacity="0.35" strokeDasharray="8 4" strokeWidth="2" />
          {[
            [240, 110, 'TEMP'],
            [282, 152, 'LOCK'],
            [240, 194, 'HUB'],
            [198, 152, 'LAMP'],
          ].map(([cx, cy, lbl], i) => (
            <g key={i}>
              <circle cx={cx as number} cy={cy as number} r="14" fill="#080810" stroke="#54D9E8" strokeWidth="1.5" />
              <text x={cx as number} y={cy as number} textAnchor="middle" dominantBaseline="middle" fill="#F5F5FA" fontSize="7.5" fontFamily="monospace">
                {lbl}
              </text>
            </g>
          ))}
          <circle cx="240" cy="152" r="10" fill="#8055E8" />
        </svg>
      );

    case 'dupfinder':
      // 11: Twin Vault & Checksum Matching Crystal Interface
      return (
        <svg viewBox="0 0 480 280" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="280" fill="#100F26" />
          <rect x="68" y="62" width="132" height="156" rx="16" fill="#0A0E22" stroke="#4A8DFF" strokeOpacity="0.6" />
          <rect x="280" y="62" width="132" height="156" rx="16" fill="#0A0E22" stroke="#8055E8" strokeOpacity="0.6" />
          <text x="134" y="88" textAnchor="middle" fill="#4A8DFF" fontSize="10" fontFamily="monospace">/DOCS</text>
          <text x="346" y="88" textAnchor="middle" fill="#8055E8" fontSize="10" fontFamily="monospace">/BACKUP</text>
          {[118, 152, 186].map((y, idx) => {
            const match = idx === 1;
            return (
              <React.Fragment key={y}>
                <rect x="86" y={y - 10} width="96" height="20" rx="6" fill={match ? '#54D9E8' : '#F5F5FA'} fillOpacity={match ? 0.25 : 0.08} stroke={match ? '#54D9E8' : 'none'} />
                <rect x="298" y={y - 10} width="96" height="20" rx="6" fill={match ? '#8055E8' : '#F5F5FA'} fillOpacity={match ? 0.28 : 0.08} stroke={match ? '#8055E8' : 'none'} />
                {match && (
                  <>
                    <line x1="182" y1={y} x2="298" y2={y} stroke="#54D9E8" strokeWidth="2" strokeDasharray="4 4" />
                    <polygon points="240,140 250,152 240,164 230,152" fill="#54D9E8" />
                  </>
                )}
              </React.Fragment>
            );
          })}
        </svg>
      );
  }
};

interface ResearchArtworkProps {
  theme: ResearchVisualTheme;
  className?: string;
}

export const ResearchArtwork: React.FC<ResearchArtworkProps> = ({ theme, className = '' }) => {
  if (theme === 'epidemics') {
    return (
      <svg viewBox="0 0 480 240" className={`w-full h-full ${className}`} aria-hidden="true">
        <rect width="480" height="240" fill="#071520" />
        {[60, 100, 140, 180].map((y) => (
          <line key={y} x1="36" y1={y} x2="444" y2={y} stroke="#F5F5FA" strokeOpacity="0.07" />
        ))}
        <path d="M44 176 C100 172, 138 164, 182 142 C226 120, 256 72, 304 82 C352 92, 390 148, 438 158" fill="none" stroke="#54D9E8" strokeWidth="2.8" />
        <line x1="182" y1="42" x2="182" y2="196" stroke="#54D9E8" strokeOpacity="0.45" strokeDasharray="3 3" />
        <circle cx="182" cy="142" r="14" fill="#54D9E8" fillOpacity="0.2" stroke="#54D9E8" />
        <circle cx="182" cy="142" r="4.5" fill="#F5F5FA" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 480 240" className={`w-full h-full ${className}`} aria-hidden="true">
      <rect width="480" height="240" fill="#140D26" />
      <circle cx="240" cy="120" r="82" fill="none" stroke="#8055E8" strokeOpacity="0.35" strokeDasharray="5 5" />
      <circle cx="240" cy="120" r="56" fill="none" stroke="#54D9E8" strokeOpacity="0.45" />
      <path d="M240 72 L278 90 V126 C278 150 262 168 240 176 C218 168 202 150 202 126 V90 Z" fill="#8055E8" fillOpacity="0.22" stroke="#54D9E8" strokeWidth="2" />
      <circle cx="240" cy="122" r="7" fill="#F5F5FA" />
    </svg>
  );
};
