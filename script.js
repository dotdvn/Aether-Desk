document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const luckyBtn = document.getElementById('luckyBtn');
    const micIcon = document.querySelector('.mic-icon');
    const lensIcon = document.querySelector('.lens-icon');

    const performSearch = (query) => {
        if (!query) query = searchInput.value.trim();
        
        if (query) {
            window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        } else {
            searchInput.focus();
            const searchBar = document.querySelector('.search-bar');
            searchBar.style.transform = 'translateX(-5px)';
            setTimeout(() => searchBar.style.transform = 'translateX(5px)', 50);
            setTimeout(() => searchBar.style.transform = 'translateX(-5px)', 100);
            setTimeout(() => searchBar.style.transform = 'translateX(0)', 150);
        }
    };

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            performSearch();
        }
    });

    if (searchBtn) {
        searchBtn.addEventListener('click', () => performSearch());
    }

    if (luckyBtn) {
        luckyBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                window.location.href = `https://duckduckgo.com/?q=!ducky+${encodeURIComponent(query)}`;
            } else {
                window.location.href = 'https://doodles.google/';
            }
        });
    }

    if (micIcon) {
        micIcon.addEventListener('click', () => {
            alert('Voice search feature would activate here.');
        });
    }

    if (lensIcon) {
        lensIcon.addEventListener('click', () => {
            alert('Image search feature would activate here.');
        });
    }
});
