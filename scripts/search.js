export function initSearch(items, searchInput, resultsBox, onSelect) {
    let activeIndex = -1;
    let currentMatches = [];

    function showResults(query) {
        resultsBox.innerHTML = '';
        activeIndex = -1;

        if (!query.trim()) {
            resultsBox.style.display = 'none';
            return;
        }

        currentMatches = items
            .filter(item =>
                item.name.toLowerCase().includes(query.toLowerCase())
            )
            .slice(0, 15);

        if (!currentMatches.length) {
            resultsBox.style.display = 'none';
            return;
        }

        currentMatches.forEach((item) => {
            const div = document.createElement('div');
            div.className = 'search-item';

            div.textContent = item.name;

            div.addEventListener('click', () => {
                onSelect(item);
                resultsBox.style.display = 'none';
            });

            resultsBox.appendChild(div);
        });

        resultsBox.style.display = 'block';
    }

    searchInput.addEventListener('input', e => {
        showResults(e.target.value);
    });

    searchInput.addEventListener('keydown', e => {
        const itemsDOM = [...resultsBox.querySelectorAll('.search-item')];

        if (!itemsDOM.length) return;

        if (e.key === 'ArrowDown') {
            activeIndex = (activeIndex + 1) % itemsDOM.length;
        }
        else if (e.key === 'ArrowUp') {
            activeIndex =
                (activeIndex - 1 + itemsDOM.length) % itemsDOM.length;
        }
        else if (e.key === 'Enter' && activeIndex >= 0) {
            e.preventDefault();

            const selectedItem = currentMatches[activeIndex];

            onSelect(selectedItem);
            resultsBox.style.display = 'none';
            return;
        }
        else {
            return;
        }

        itemsDOM.forEach(item =>
            item.classList.remove('active')
        );

        itemsDOM[activeIndex].classList.add('active');
    });

    document.addEventListener('click', e => {
        if (!e.target.closest('.country-search-container')) {
            resultsBox.style.display = 'none';
        }
    });
}