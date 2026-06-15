export function addLegend(map) {
    const legend = L.control({
        position: 'bottomright'
    });

    legend.onAdd = function () {
        const div = L.DomUtil.create('div', 'legend-box');

        div.innerHTML = `
            <div class="legend-item">
                <span class="legend-dot capital"></span>
                Capital City
            </div>

            <div class="legend-item">
                <span class="legend-dot city"></span>
                Major City
            </div>

            <div class="legend-item">
                <span class="legend-line"></span>
                River
            </div>

            <div class="legend-item">
                <span class="legend-lake"></span>
                Lake
            </div>
        `;

        return div;
    };

    legend.addTo(map);
}