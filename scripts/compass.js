export function addCompass(map) {
    const compass = L.control({ position: 'topleft' });

    compass.onAdd = function () {
        const div = L.DomUtil.create('div', 'compass-control');

        div.innerHTML = `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">

        <defs>
            <radialGradient id="bg" cx="50%" cy="50%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="100%" stop-color="#e2e8f0"/>
            </radialGradient>

            <linearGradient id="northNeedle" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ef4444"/>
                <stop offset="100%" stop-color="#991b1b"/>
            </linearGradient>

            <linearGradient id="southNeedle" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#64748b"/>
                <stop offset="100%" stop-color="#1e293b"/>
            </linearGradient>
        </defs>

        <!-- Outer metallic ring -->
        <circle cx="100" cy="100" r="95"
                fill="url(#bg)"
                stroke="#475569"
                stroke-width="3"/>

        <!-- Decorative inner ring -->
        <circle cx="100" cy="100" r="82"
                fill="none"
                stroke="#cbd5e1"
                stroke-width="2"/>

        <!-- Major tick marks -->
        <g stroke="#334155" stroke-width="2">
            <line x1="100" y1="15" x2="100" y2="28"/>
            <line x1="100" y1="172" x2="100" y2="185"/>
            <line x1="15" y1="100" x2="28" y2="100"/>
            <line x1="172" y1="100" x2="185" y2="100"/>
        </g>

        <!-- Diagonal tick marks -->
        <g stroke="#94a3b8" stroke-width="1.5">
            <line x1="39" y1="39" x2="48" y2="48"/>
            <line x1="152" y1="152" x2="161" y2="161"/>
            <line x1="39" y1="161" x2="48" y2="152"/>
            <line x1="152" y1="48" x2="161" y2="39"/>
        </g>

        <!-- Compass star -->
        <g>
            <polygon points="100,30 108,92 100,85 92,92"
                     fill="url(#northNeedle)"/>

            <polygon points="100,170 108,108 100,115 92,108"
                     fill="url(#southNeedle)"/>

            <polygon points="30,100 92,108 85,100 92,92"
                     fill="#94a3b8"/>

            <polygon points="170,100 108,108 115,100 108,92"
                     fill="#94a3b8"/>
        </g>

        <!-- Needle -->
        <polygon points="100,40 112,100 100,92 88,100"
                 fill="url(#northNeedle)"/>

        <polygon points="100,160 112,100 100,108 88,100"
                 fill="url(#southNeedle)"/>

        <!-- Center cap -->
        <circle cx="100" cy="100" r="10"
                fill="#0f172a"/>

        <circle cx="100" cy="100" r="5"
                fill="#ffffff"/>

        <!-- Cardinal directions -->
        <text x="100" y="22"
              text-anchor="middle"
              font-size="18"
              font-weight="700"
              fill="#dc2626">N</text>

        <text x="100" y="192"
              text-anchor="middle"
              font-size="16"
              font-weight="600"
              fill="#475569">S</text>

        <text x="180" y="106"
              text-anchor="middle"
              font-size="16"
              font-weight="600"
              fill="#475569">E</text>

        <text x="20" y="106"
              text-anchor="middle"
              font-size="16"
              font-weight="600"
              fill="#475569">W</text>
    </svg>
    `;

        return div;
    };

    compass.addTo(map);
}