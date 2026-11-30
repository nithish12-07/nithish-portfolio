/**
 * Crisp technical SVG illustrations tailored to each featured project.
 */
export function ProjectIllustration({ type }) {
  if (type === 'cctv-alert') {
    return (
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full"
        role="img"
        aria-label="CCTV Monkey Detection and Audible Alert architecture illustration"
      >
        <defs>
          <linearGradient id="cctvBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id="cctvAccent" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#cctvBg)" />
        {/* Grid lines */}
        <path
          d="M0 55 H400 M0 110 H400 M0 165 H400 M80 0 V220 M160 0 V220 M240 0 V220 M320 0 V220"
          stroke="#334155"
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />
        {/* Live Camera Frame */}
        <rect
          x="26"
          y="26"
          width="210"
          height="168"
          rx="12"
          fill="#090f20"
          stroke="#3b82f6"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <circle cx="44" cy="43" r="4.5" fill="#ef4444" />
        <text x="55" y="47" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
          CAM-01 • LIVE FEED
        </text>
        {/* Detection Bounding Box */}
        <rect
          x="76"
          y="72"
          width="108"
          height="92"
          rx="6"
          fill="#3b82f6"
          fillOpacity="0.12"
          stroke="#60a5fa"
          strokeWidth="2"
          strokeDasharray="6 3"
        />
        <rect x="76" y="56" width="94" height="16" rx="4" fill="url(#cctvAccent)" />
        <text x="82" y="67" fill="#ffffff" fontSize="9.5" fontWeight="600" fontFamily="monospace">
          DETECTED: MONKEY
        </text>
        {/* Stylized Silhouette inside box */}
        <circle cx="130" cy="106" r="14" fill="#93c5fd" fillOpacity="0.4" />
        <path
          d="M110 148 C110 128, 150 128, 150 148"
          fill="#93c5fd"
          fillOpacity="0.35"
        />
        {/* Signal Arrow */}
        <path
          d="M244 110 H278"
          stroke="#a855f7"
          strokeWidth="2.5"
          strokeDasharray="4 3"
        />
        <polygon points="278,105 288,110 278,115" fill="#a855f7" />
        {/* Audible Alarm Module */}
        <rect
          x="294"
          y="58"
          width="82"
          height="104"
          rx="14"
          fill="#111c3a"
          stroke="#8b5cf6"
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />
        <circle cx="335" cy="100" r="18" fill="#7c3aed" fillOpacity="0.25" stroke="#a78bfa" strokeWidth="1.5" />
        <path d="M327 95 L334 95 L342 88 V112 L334 105 H327 Z" fill="#e2e8f0" />
        <path
          d="M348 92 C354 97, 354 103, 348 108"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M354 87 C363 95, 363 105, 354 113"
          fill="none"
          stroke="#a855f7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text x="307" y="142" fill="#e2e8f0" fontSize="9.5" fontWeight="600" fontFamily="monospace">
          ALERT ACTIVE
        </text>
      </svg>
    );
  }

  if (type === 'multi-stream') {
    return (
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full"
        role="img"
        aria-label="Multi-Stream Video Intelligence with Conversational Query illustration"
      >
        <defs>
          <linearGradient id="msBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0a1024" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#msBg)" />
        {/* 2x2 CCTV Streams */}
        {[
          { x: 24, y: 26, label: 'STREAM 01', color: '#3b82f6' },
          { x: 118, y: 26, label: 'STREAM 02', color: '#6366f1' },
          { x: 24, y: 114, label: 'STREAM 03', color: '#8b5cf6' },
          { x: 118, y: 114, label: 'STREAM 04', color: '#0ea5e9' },
        ].map((cam) => (
          <g key={cam.label}>
            <rect
              x={cam.x}
              y={cam.y}
              width="86"
              height="78"
              rx="8"
              fill="#0f172a"
              stroke={cam.color}
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <circle cx={cam.x + 12} cy={cam.y + 13} r="3" fill={cam.color} />
            <text
              x={cam.x + 20}
              y={cam.y + 16}
              fill="#cbd5e1"
              fontSize="8"
              fontFamily="monospace"
            >
              {cam.label}
            </text>
            <rect
              x={cam.x + 12}
              y={cam.y + 28}
              width="62"
              height="36"
              rx="4"
              fill={cam.color}
              fillOpacity="0.14"
            />
          </g>
        ))}
        {/* Connector */}
        <path d="M214 110 H240" stroke="#60a5fa" strokeWidth="2" />
        <polygon points="240,105 248,110 240,115" fill="#60a5fa" />
        {/* Conversational Query Panel */}
        <rect
          x="252"
          y="28"
          width="124"
          height="164"
          rx="12"
          fill="#0f172a"
          stroke="#8b5cf6"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <text x="266" y="48" fill="#a78bfa" fontSize="9.5" fontWeight="700" fontFamily="monospace">
          VIDEO QUERY AI
        </text>
        <rect x="264" y="60" width="100" height="32" rx="7" fill="#1e293b" />
        <rect x="272" y="69" width="76" height="5" rx="2.5" fill="#94a3b8" />
        <rect x="272" y="79" width="54" height="5" rx="2.5" fill="#64748b" />
        <rect x="264" y="102" width="100" height="46" rx="7" fill="#3b82f6" fillOpacity="0.2" stroke="#3b82f6" strokeOpacity="0.5" />
        <rect x="272" y="112" width="82" height="5" rx="2.5" fill="#bfdbfe" />
        <rect x="272" y="122" width="68" height="5" rx="2.5" fill="#93c5fd" />
        <rect x="272" y="132" width="48" height="5" rx="2.5" fill="#60a5fa" />
        <rect x="264" y="158" width="100" height="22" rx="6" fill="#1e293b" stroke="#475569" />
        <text x="273" y="172" fill="#94a3b8" fontSize="8" fontFamily="monospace">
          Ask about streams...
        </text>
      </svg>
    );
  }

  // aura-robot
  return (
    <svg
      viewBox="0 0 400 220"
      className="h-full w-full"
      role="img"
      aria-label="Humanoid Robot AURA 12-DOF split architecture illustration"
    >
      <defs>
        <linearGradient id="auraBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#090d1f" />
          <stop offset="100%" stopColor="#1b153f" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#auraBg)" />
      {/* Jetson Nano Block */}
      <rect
        x="24"
        y="30"
        width="136"
        height="72"
        rx="10"
        fill="#101a38"
        stroke="#3b82f6"
        strokeWidth="1.5"
      />
      <text x="36" y="52" fill="#60a5fa" fontSize="10" fontWeight="700" fontFamily="monospace">
        JETSON NANO
      </text>
      <text x="36" y="70" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
        • ML Vision &amp; Camera
      </text>
      <text x="36" y="84" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
        • Speech I/O &amp; AI
      </text>

      {/* ESP32 + PCA9685 Block */}
      <rect
        x="24"
        y="120"
        width="136"
        height="72"
        rx="10"
        fill="#101a38"
        stroke="#8b5cf6"
        strokeWidth="1.5"
      />
      <text x="36" y="142" fill="#a78bfa" fontSize="10" fontWeight="700" fontFamily="monospace">
        ESP32 + PCA9685
      </text>
      <text x="36" y="160" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
        • 12x MG995 Servos
      </text>
      <text x="36" y="174" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
        • Gyroscope IMU
      </text>

      {/* Link between Jetson and ESP32 */}
      <path d="M92 102 V120" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" />
      <path d="M160 66 H212 L236 96" fill="none" stroke="#3b82f6" strokeWidth="1.8" />
      <path d="M160 156 H212 L236 126" fill="none" stroke="#8b5cf6" strokeWidth="1.8" />

      {/* Stylized 12-DOF Humanoid Frame */}
      <g transform="translate(245, 24)">
        <rect
          x="0"
          y="0"
          width="130"
          height="172"
          rx="14"
          fill="#0f172a"
          stroke="#475569"
          strokeOpacity="0.6"
        />
        {/* Head */}
        <rect x="46" y="16" width="38" height="26" rx="8" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
        <circle cx="58" cy="29" r="3.5" fill="#38bdf8" />
        <circle cx="72" cy="29" r="3.5" fill="#38bdf8" />
        {/* Torso */}
        <rect x="40" y="48" width="50" height="52" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
        <text x="48" y="77" fill="#c4b5fd" fontSize="8.5" fontWeight="700" fontFamily="monospace">
          12-DOF
        </text>
        {/* Arms */}
        <line x1="38" y1="56" x2="22" y2="86" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
        <line x1="92" y1="56" x2="108" y2="86" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
        <circle cx="38" cy="56" r="4" fill="#a855f7" />
        <circle cx="92" cy="56" r="4" fill="#a855f7" />
        {/* Legs */}
        <line x1="52" y1="102" x2="48" y2="144" stroke="#8b5cf6" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="78" y1="102" x2="82" y2="144" stroke="#8b5cf6" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="52" cy="102" r="4" fill="#3b82f6" />
        <circle cx="78" cy="102" r="4" fill="#3b82f6" />
        <circle cx="50" cy="123" r="3.5" fill="#38bdf8" />
        <circle cx="80" cy="123" r="3.5" fill="#38bdf8" />
        <text x="27" y="161" fill="#94a3b8" fontSize="8" fontFamily="monospace">
          AURA HUMANOID
        </text>
      </g>
    </svg>
  );
}
