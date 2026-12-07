/**
 * Hero illustration. A technical cross-section and thermal contour field, not a
 * photograph and not a measured result. All numbers shown are the same
 * literature targets used elsewhere on the site.
 */
export default function ThermalField() {
  return (
    <svg viewBox="0 0 720 720" role="presentation" aria-hidden="true">
      <defs>
        <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="#dfe9e2" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
        <radialGradient id="hero-glow" cx="58%" cy="52%" r="46%">
          <stop offset="0%" stopColor="#1d5a43" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#09291f" stopOpacity="0" />
        </radialGradient>
        <marker
          id="hero-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#F2A900" />
        </marker>
        <marker
          id="hero-arrow-cool"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#dfe9e2" />
        </marker>
      </defs>

      <rect width="720" height="720" fill="url(#hero-grid)" />
      <rect width="720" height="720" fill="url(#hero-glow)" />

      {/* thermal contour field */}
      <g fill="none" stroke="#dfe9e2" strokeOpacity="0.13">
        <ellipse cx="420" cy="372" rx="250" ry="196" />
        <ellipse cx="420" cy="372" rx="208" ry="160" />
        <ellipse cx="420" cy="372" rx="166" ry="126" />
        <ellipse cx="420" cy="372" rx="124" ry="92" />
        <ellipse cx="420" cy="372" rx="82" ry="58" />
      </g>

      {/* sky + sun */}
      <text x="34" y="42" fill="#dfe9e2" fillOpacity="0.55" fontSize="10" fontWeight="600" letterSpacing="2">
        SKY
      </text>
      <line x1="34" y1="54" x2="686" y2="54" stroke="#dfe9e2" strokeOpacity="0.16" />
      <circle cx="112" cy="118" r="22" fill="#F2A900" />
      <g stroke="#F2A900" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round">
        <line x1="112" y1="82" x2="112" y2="72" />
        <line x1="112" y1="154" x2="112" y2="164" />
        <line x1="76" y1="118" x2="66" y2="118" />
        <line x1="148" y1="118" x2="158" y2="118" />
        <line x1="87" y1="93" x2="80" y2="86" />
        <line x1="137" y1="143" x2="144" y2="150" />
      </g>
      <text x="88" y="186" fill="#dfe9e2" fillOpacity="0.6" fontSize="10" letterSpacing="0.6">
        solar load
      </text>

      {/* reflected sunlight */}
      <g stroke="#F2A900" strokeWidth="2" markerEnd="url(#hero-arrow)" strokeOpacity="0.85">
        <line x1="300" y1="308" x2="214" y2="218" />
        <line x1="344" y1="308" x2="300" y2="200" />
      </g>
      <text x="206" y="320" fill="#F2A900" fontSize="10" fontWeight="600" letterSpacing="0.6">
        mostly reflected
      </text>

      {/* enclosure */}
      <rect x="264" y="330" width="322" height="170" fill="#0b2f23" stroke="#dfe9e2" strokeOpacity="0.8" strokeWidth="1.6" />
      <rect x="264" y="330" width="322" height="12" fill="#F2A900" />
      <text x="592" y="340" fill="#F2A900" fontSize="10" fontWeight="600" letterSpacing="0.8">
        AAO layer
      </text>
      <line x1="588" y1="346" x2="548" y2="346" stroke="#F2A900" strokeWidth="1" />
      <line x1="548" y1="346" x2="530" y2="356" stroke="#F2A900" strokeWidth="1" />

      {/* electronics */}
      <rect x="316" y="392" width="218" height="78" fill="#dfe9e2" fillOpacity="0.08" stroke="#dfe9e2" strokeOpacity="0.35" />
      <text x="425" y="424" fill="#f6f8f6" fontSize="12" fontWeight="600" textAnchor="middle" letterSpacing="1">
        ELECTRONICS
      </text>
      <text x="425" y="444" fill="#dfe9e2" fillOpacity="0.6" fontSize="10" textAnchor="middle">
        20 W scenario load
      </text>

      {/* internal heat */}
      <g stroke="#F2A900" strokeWidth="2" markerEnd="url(#hero-arrow)">
        <line x1="366" y1="392" x2="366" y2="354" />
        <line x1="425" y1="392" x2="425" y2="354" />
        <line x1="484" y1="392" x2="484" y2="354" />
      </g>

      {/* IR emission */}
      <rect x="264" y="236" width="322" height="34" fill="#dfe9e2" fillOpacity="0.05" stroke="#dfe9e2" strokeOpacity="0.3" strokeDasharray="4 4" />
      <text x="425" y="258" fill="#dfe9e2" fillOpacity="0.85" fontSize="10" fontWeight="600" textAnchor="middle" letterSpacing="0.8">
        8–13 µm atmospheric window
      </text>
      <g stroke="#F2A900" strokeWidth="2.4" markerEnd="url(#hero-arrow)">
        <line x1="314" y1="326" x2="314" y2="276" />
        <line x1="366" y1="326" x2="366" y2="276" />
        <line x1="418" y1="326" x2="418" y2="276" />
        <line x1="470" y1="326" x2="470" y2="276" />
        <line x1="522" y1="326" x2="522" y2="276" />
      </g>
      <g stroke="#F2A900" strokeWidth="2.4" markerEnd="url(#hero-arrow)">
        <line x1="314" y1="232" x2="314" y2="166" />
        <line x1="366" y1="232" x2="366" y2="166" />
        <line x1="418" y1="232" x2="418" y2="166" />
        <line x1="470" y1="232" x2="470" y2="166" />
        <line x1="522" y1="232" x2="522" y2="166" />
      </g>
      <text x="548" y="196" fill="#F2A900" fontSize="10" fontWeight="600" letterSpacing="0.6">
        heat radiated
      </text>
      <text x="548" y="210" fill="#F2A900" fontSize="10" fontWeight="600" letterSpacing="0.6">
        to the sky
      </text>

      {/* convection */}
      <g stroke="#dfe9e2" strokeOpacity="0.5" strokeWidth="1.4" markerEnd="url(#hero-arrow-cool)">
        <path d="M264 468 C220 468 210 500 170 500" fill="none" />
        <path d="M264 500 C214 500 206 530 160 530" fill="none" />
      </g>
    </svg>
  );
}
