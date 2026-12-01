// Real SVG Icons and Logos for Jiji Ghana / Cedi Market

export function JijiSvgLogo({ width = 76, height = 32 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 90 38" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* j */}
      <circle cx="12" cy="7" r="4.2" fill="#00b53f" />
      <path d="M14.5 14v14c0 3.8-2.6 6-6.5 6-2 0-3.8-.6-4.8-1.5l1.6-3.2c.7.6 1.8 1 2.9 1 1.8 0 3-1 3-2.8V14h3.8z" fill="#ffffff" />
      
      {/* i */}
      <circle cx="27" cy="7" r="4.2" fill="#00b53f" />
      <path d="M25 14h3.8v16H25V14z" fill="#ffffff" />

      {/* j */}
      <circle cx="44" cy="7" r="4.2" fill="#00b53f" />
      <path d="M46.5 14v14c0 3.8-2.6 6-6.5 6-2 0-3.8-.6-4.8-1.5l1.6-3.2c.7.6 1.8 1 2.9 1 1.8 0 3-1 3-2.8V14h3.8z" fill="#ffffff" />

      {/* i */}
      <circle cx="59" cy="7" r="4.2" fill="#00b53f" />
      <path d="M57 14h3.8v16H57V14z" fill="#ffffff" />
    </svg>
  );
}

/* Category Icons */
export function CarIcon({ size = 20, color = "#2563eb" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17h14m-14 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm14 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM5 17H3v-4l2-5h12l2 5v4h-2" />
      <circle cx="7" cy="17" r="2" fill={color} />
      <circle cx="17" cy="17" r="2" fill={color} />
      <path d="M5 12h14" />
    </svg>
  );
}

export function PropertyIcon({ size = 20, color = "#059669" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

export function PhoneIcon({ size = 20, color = "#0284c7" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="3" />
      <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
    </svg>
  );
}

export function ElectronicsIcon({ size = 20, color = "#7c3aed" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  );
}

export function FurnitureIcon({ size = 20, color = "#d97706" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11V7a3 3 0 0 1 6 0v4M14 11V7a3 3 0 0 1 6 0v4" />
      <path d="M2 11h20v6H2z" />
      <path d="M4 17v4M20 17v4" />
    </svg>
  );
}

export function FashionIcon({ size = 20, color = "#e11d48" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3l6 3 6-3 3 4-3 3v11H6V10L3 7z" />
      <circle cx="12" cy="9" r="1.5" fill={color} />
      <circle cx="12" cy="14" r="1.5" fill={color} />
    </svg>
  );
}

export function BeautyIcon({ size = 20, color = "#db2777" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 11v8a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-8" />
      <rect x="9" y="4" width="6" height="7" rx="1" />
      <path d="M12 2v2" strokeWidth="2" />
    </svg>
  );
}

export function ServicesIcon({ size = 20, color = "#4b5563" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

export function ConstructionIcon({ size = 20, color = "#ea580c" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 12l-8.5 8.5a2.12 2.12 0 0 1-3-3L12 9" />
      <path d="M17.64 4.36a3 3 0 0 1 0 4.24l-2.12 2.12-4.24-4.24 2.12-2.12a3 3 0 0 1 4.24 0z" />
      <line x1="14" y1="2" x2="22" y2="10" />
    </svg>
  );
}

export function CommercialIcon({ size = 20, color = "#ca8a04" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="17" r="3" />
      <circle cx="17" cy="15" r="5" />
      <path d="M7 14h7v-4l-3-4H4v8h3" />
      <line x1="14" y1="14" x2="17" y2="14" />
    </svg>
  );
}

export function LeisureIcon({ size = 20, color = "#16a34a" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="12,6 16,9 14.5,14 9.5,14 8,9" fill={color} stroke="none" />
      <line x1="12" y1="2" x2="12" y2="6" />
      <line x1="21.5" y1="9" x2="16" y2="9" />
      <line x1="18" y1="19.5" x2="14.5" y2="14" />
      <line x1="6" y1="19.5" x2="9.5" y2="14" />
      <line x1="2.5" y1="9" x2="8" y2="9" />
    </svg>
  );
}

export function BabiesIcon({ size = 20, color = "#f43f5e" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h12a4 4 0 0 1 4 4v1H4v-5z" />
      <path d="M4 10a7 7 0 0 1 14 0" />
      <circle cx="8" cy="18" r="2" />
      <circle cx="16" cy="18" r="2" />
      <line x1="18" y1="10" x2="21" y2="5" />
    </svg>
  );
}

export function AgricultureIcon({ size = 20, color = "#65a30d" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 22l10-10" />
      <path d="M16 8a6 6 0 0 0-6-6 6 6 0 0 0 6 6z" fill={color} opacity="0.2" />
      <path d="M12 12a6 6 0 0 0-6-6 6 6 0 0 0 6 6z" />
      <path d="M20 4a6 6 0 0 0-6-6 6 6 0 0 0 6 6z" />
    </svg>
  );
}

export function AllCategoriesIcon({ size = 20, color = "#00b53f" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1.5" fill={color} />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" fill={color} />
    </svg>
  );
}

/* Quick Pills Icons */
export function CompassIcon({ size = 16, color = "#7e22ce" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill={color} />
    </svg>
  );
}

export function ShirtIcon({ size = 16, color = "#15803d" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 1 .84H6V20a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.14a1 1 0 0 0 1-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
    </svg>
  );
}

export function HandbagIcon({ size = 16, color = "#b45309" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9V6a6 6 0 0 1 12 0v3" />
      <rect x="3" y="9" width="18" height="13" rx="3" />
      <circle cx="12" cy="14" r="1.5" fill={color} />
    </svg>
  );
}

export function BackpackIcon({ size = 16, color = "#0369a1" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 6a3 3 0 0 1 6 0v1H9V6z" />
      <rect x="5" y="7" width="14" height="14" rx="4" />
      <path d="M9 13h6" />
      <path d="M12 11v4" />
    </svg>
  );
}

export function LaptopIcon({ size = 16, color = "#0f766e" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  );
}

export function SmartphoneIcon({ size = 16, color = "#be123c" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
    </svg>
  );
}

export function HeadphonesIcon({ size = 16, color = "#6d28d9" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  );
}

/* Social Media SVG Logos */
export function FacebookLogo({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function InstagramLogo({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function YoutubeLogo({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function TwitterXLogo({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/* Circular SVG Vector Country Flags */
export function FlagCircle({ country, size = 26 }) {
  const r = size / 2;
  const clipId = `flag-clip-${country.toLowerCase().replace(/\s+/g, '-')}`;

  let flagContent = null;

  switch (country) {
    case 'Ghana':
      flagContent = (
        <g>
          {/* Red, Yellow, Green bands */}
          <rect y="0" width="30" height="10" fill="#ce1126" />
          <rect y="10" width="30" height="10" fill="#fcd116" />
          <rect y="20" width="30" height="10" fill="#006b3f" />
          {/* Black Star in center */}
          <polygon points="15,11 16.2,14.5 19.8,14.5 16.9,16.7 18,20 15,17.8 12,20 13.1,16.7 10.2,14.5 13.8,14.5" fill="#000000" />
        </g>
      );
      break;

    case 'Nigeria':
      flagContent = (
        <g>
          <rect x="0" width="10" height="30" fill="#008751" />
          <rect x="10" width="10" height="30" fill="#ffffff" />
          <rect x="20" width="10" height="30" fill="#008751" />
        </g>
      );
      break;

    case 'Kenya':
      flagContent = (
        <g>
          <rect y="0" width="30" height="8.5" fill="#000000" />
          <rect y="8.5" width="30" height="1.5" fill="#ffffff" />
          <rect y="10" width="30" height="10" fill="#bb0000" />
          <rect y="20" width="30" height="1.5" fill="#ffffff" />
          <rect y="21.5" width="30" height="8.5" fill="#006600" />
          {/* Maasai shield */}
          <ellipse cx="15" cy="15" rx="3.5" ry="6.5" fill="#bb0000" stroke="#ffffff" strokeWidth="0.8" />
          <circle cx="15" cy="15" r="1.5" fill="#ffffff" />
        </g>
      );
      break;

    case 'Uganda':
      flagContent = (
        <g>
          <rect y="0" width="30" height="5" fill="#000000" />
          <rect y="5" width="30" height="5" fill="#fcdc04" />
          <rect y="10" width="30" height="5" fill="#d90000" />
          <rect y="15" width="30" height="5" fill="#000000" />
          <rect y="20" width="30" height="5" fill="#fcdc04" />
          <rect y="25" width="30" height="5" fill="#d90000" />
          <circle cx="15" cy="15" r="4.2" fill="#ffffff" />
          <circle cx="15" cy="15" r="2" fill="#d90000" />
        </g>
      );
      break;

    case 'Tanzania':
      flagContent = (
        <g>
          <polygon points="0,0 30,0 0,30" fill="#1eb53a" />
          <polygon points="30,0 30,30 0,30" fill="#00a3dd" />
          <polygon points="0,30 5,30 30,5 30,0 25,0 0,25" fill="#fcd116" />
          <polygon points="0,30 8,30 30,8 30,0 22,0 0,22" fill="#000000" />
        </g>
      );
      break;

    case 'Ethiopia':
      flagContent = (
        <g>
          <rect y="0" width="30" height="10" fill="#078930" />
          <rect y="10" width="30" height="10" fill="#fcdd09" />
          <rect y="20" width="30" height="10" fill="#da121a" />
          <circle cx="15" cy="15" r="4.5" fill="#0f47af" />
          <polygon points="15,11.5 16,14.5 18.5,14.5 16.5,16 17.5,18.5 15,17 12.5,18.5 13.5,16 11.5,14.5 14,14.5" fill="#fcdd09" />
        </g>
      );
      break;

    case 'Senegal':
      flagContent = (
        <g>
          <rect x="0" width="10" height="30" fill="#00853f" />
          <rect x="10" width="10" height="30" fill="#fdef42" />
          <rect x="20" width="10" height="30" fill="#e31b23" />
          <polygon points="15,12 16,15 18.5,15 16.5,16.5 17.5,19 15,17.5 12.5,19 13.5,16.5 11.5,15 14,15" fill="#00853f" />
        </g>
      );
      break;

    case 'Ivory Coast':
      flagContent = (
        <g>
          <rect x="0" width="10" height="30" fill="#f77f00" />
          <rect x="10" width="10" height="30" fill="#ffffff" />
          <rect x="20" width="10" height="30" fill="#009e60" />
        </g>
      );
      break;

    case 'South Africa':
      flagContent = (
        <g>
          <rect y="0" width="30" height="15" fill="#e03c31" />
          <rect y="15" width="30" height="15" fill="#001489" />
          <polygon points="0,0 15,15 0,30" fill="#000000" />
          <polygon points="0,0 3,0 16,13 30,13 30,17 16,17 3,30 0,30" stroke="#ffb81c" strokeWidth="2.5" fill="none" />
          <polygon points="0,0 2,0 15,13 30,13 30,17 15,17 2,30 0,30" stroke="#007749" strokeWidth="4" fill="none" />
        </g>
      );
      break;

    case 'Cameroon':
      flagContent = (
        <g>
          <rect x="0" width="10" height="30" fill="#007a5e" />
          <rect x="10" width="10" height="30" fill="#ce1126" />
          <rect x="20" width="10" height="30" fill="#fcd116" />
          <polygon points="15,12 16,15 18.5,15 16.5,16.5 17.5,19 15,17.5 12.5,19 13.5,16.5 11.5,15 14,15" fill="#fcd116" />
        </g>
      );
      break;

    case 'Rwanda':
      flagContent = (
        <g>
          <rect y="0" width="30" height="15" fill="#00a1de" />
          <rect y="15" width="30" height="7.5" fill="#fad201" />
          <rect y="22.5" width="30" height="7.5" fill="#20603d" />
          <circle cx="23" cy="7" r="3.2" fill="#fad201" />
        </g>
      );
      break;

    default:
      flagContent = <rect width="30" height="30" fill="#00b53f" />;
  }

  return (
    <svg width={size} height={size} viewBox="0 0 30 30" className="flag-svg-circle" title={country}>
      <defs>
        <clipPath id={clipId}>
          <circle cx="15" cy="15" r="14" />
        </clipPath>
      </defs>
      <circle cx="15" cy="15" r="14.5" fill="#e2e8f0" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
      <g clipPath={`url(#${clipId})`}>
        {flagContent}
      </g>
    </svg>
  );
}
