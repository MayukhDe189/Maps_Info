export function createInfoControl() {
    const info = L.control({ position: 'topright' });

    info.onAdd = function () {
        this._div = L.DomUtil.create('div', 'info-box');
        this.update();
        return this._div;
    };

    info.update = function (props, isCity = false) {
        if (props) {
            this._div.classList.add('visible');

            if (isCity) {
                const cityName = props.city || "Unknown City";
                const countryName = props.country || "";
                const label =
                    props.capital === 1
                        ? `Capital of ${countryName}`
                        : `City in ${countryName}`;

                this._div.innerHTML = `
                    <b>${cityName}</b>
                    <span style="font-size:0.85rem; color:#64748b;">
                        ${label}
                    </span>
                `;
            } else {
                const name =
                    props.name ||
                    props.ADMIN ||
                    props.NAME ||
                    props.admin ||
                    "Unknown";

                let rawIso =
                    props["ISO3166-1-Alpha-2"] ||
                    props.iso_a2 ||
                    props.ISO_A2 ||
                    props.iso_code ||
                    "";

                const isoCode = rawIso ? rawIso.toLowerCase() : "";

                let flagImg = "";

                if (isoCode && isoCode !== "-99") {
                    flagImg = `
                        <br/>
                        <img
                            src="https://flagcdn.com/w160/${isoCode}.png"
                            onerror="this.style.display='none'"
                            alt="Flag"
                        >
                    `;
                }

                this._div.innerHTML = `<b>${name}</b>${flagImg}`;
            }
        } else {
            this._div.classList.remove('visible');
        }
    };

    return info;
}