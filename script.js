document.addEventListener('DOMContentLoaded', () => {
    const timeElement = document.getElementById('currentTime');
    const dateElement = document.getElementById('currentDate');

    const updateDateTime = () => {
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        timeElement.textContent = `${hours}:${minutes} ${ampm}`;

        const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const weekdayName = weekdays[now.getDay()];
        const day = now.getDate();
        const month = now.getMonth() + 1;
        const year = now.getFullYear();
        dateElement.textContent = `${weekdayName}, ${day}/${month}/${year}`;
    };

    updateDateTime();
    setInterval(updateDateTime, 1000);

    const fetchNasaBackground = async () => {
        try {
            const response = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
            const data = await response.json();

            if (data.media_type === 'image') {
                const nasaBg = document.getElementById('nasa-background');
                const imageUrl = data.hdurl || data.url;

                const img = new Image();
                img.onload = () => {
                    nasaBg.style.backgroundImage = `url('${imageUrl}')`;
                    nasaBg.classList.add('loaded');
                };
                img.src = imageUrl;
            }
        } catch (error) {
            console.error('Error fetching NASA image:', error);
        }
    };

    fetchNasaBackground();

    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const luckyBtn = document.getElementById('luckyBtn');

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
});
