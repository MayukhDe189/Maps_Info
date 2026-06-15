function shiftCoords(coords, offset) {
    if (typeof coords[0] === 'number') {
        return [coords[0] + offset, coords[1]];
    }

    return coords.map(c => shiftCoords(c, offset));
}

export function renderWater(map) {

    const waterStyle = {
        color: '#57A0D2',
        weight: 1,
        opacity: 0.8
    };

    const waterUrls = [
        'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_lakes.geojson',
        'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_rivers_lake_centerlines.geojson'
    ];

    waterUrls.forEach(url => {

        fetch(url)
            .then(res => res.json())
            .then(data => {

                [-360, 0, 360].forEach(offset => {

                    const shiftedData = structuredClone(data);

                    shiftedData.features.forEach(feature => {
                        feature.geometry.coordinates =
                            shiftCoords(
                                feature.geometry.coordinates,
                                offset
                            );
                    });

                    L.geoJSON(shiftedData, {
                        style: waterStyle
                    }).addTo(map);

                });

            })
            .catch(err =>
                console.error("Error loading water data:", err)
            );
    });
}