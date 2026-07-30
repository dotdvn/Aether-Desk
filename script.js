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
        const nasaBg = document.getElementById('nasa-background');
        // High-quality space fallback image
        const fallbackUrl = 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2048&auto=format&fit=crop';
        
        const setBackground = (url) => {
            const img = new Image();
            img.onload = () => {
                nasaBg.style.backgroundImage = `url('${url}')`;
                nasaBg.classList.add('loaded');
            };
            img.onerror = () => {
                nasaBg.style.backgroundImage = `url('${fallbackUrl}')`;
                nasaBg.classList.add('loaded');
            };
            img.src = url;
        };

        try {
            const response = await fetch('https://api.nasa.gov/planetary/apod?api_key=jmxUlCjGfzPgT0gJSenV0CozrFfdZOWKc9G59SUn');
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();

            if (data.media_type === 'image') {
                let imageUrl = data.hdurl || data.url;
                if (imageUrl.startsWith('http://')) {
                    imageUrl = imageUrl.replace('http://', 'https://');
                }
                setBackground(imageUrl);
            } else {
                setBackground(fallbackUrl);
            }
        } catch (error) {
            console.error('Error fetching NASA image:', error);
            setBackground(fallbackUrl);
        }
    };

    fetchNasaBackground();

    const fetchSpaceNews = async () => {
        const newsList = document.getElementById('newsList');
        try {
            const response = await fetch('https://api.spaceflightnewsapi.net/v4/articles/?limit=3');
            const data = await response.json();

            if (data.results && data.results.length > 0) {
                newsList.innerHTML = '';
                data.results.forEach(article => {
                    const dateObj = new Date(article.published_at);
                    const date = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    const time = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

                    const newsItem = document.createElement('a');
                    newsItem.href = article.url;
                    newsItem.target = '_blank';
                    newsItem.rel = 'noopener noreferrer';
                    newsItem.className = 'news-item';

                    newsItem.innerHTML = `
                        <div class="news-title">${article.title}</div>
                        <div class="news-meta">
                            <span class="news-source">${article.news_site}</span>
                            <span class="news-date">${date} • ${time}</span>
                        </div>
                    `;
                    newsList.appendChild(newsItem);
                });
            } else {
                newsList.innerHTML = '<div class="news-error">No news available.</div>';
            }
        } catch (error) {
            console.error('Error fetching space news:', error);
            newsList.innerHTML = '<div class="news-error">Failed to connect to the news feed.</div>';
        }
    };

    fetchSpaceNews();

    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const luckyBtn = document.getElementById('luckyBtn');
    const engineDropdown = document.getElementById('engineDropdown');
    const engineCurrent = document.getElementById('engineCurrent');
    const engineOptions = document.querySelectorAll('.engine-option');

    let currentEngine = localStorage.getItem('searchEngine') || 'google';

    const engineData = {
        'google': {
            html: '<img src="google-color-icon.svg" alt="Google" style="width: 22px; height: 22px; object-fit: contain;">',
            alt: 'Google'
        },
        'duckduckgo': {
            html: '<img src="duckduckgo-icon.svg" alt="DuckDuckGo" style="width: 22px; height: 22px; object-fit: contain;">',
            alt: 'DuckDuckGo'
        },
        'brave': {
            html: '<img src="brave-browser-icon.svg" alt="Brave" style="width: 22px; height: 22px; object-fit: contain;">',
            alt: 'Brave'
        }
    };

    const updateEngineUI = (engine) => {
        engineCurrent.innerHTML = engineData[engine].html;
        engineDropdown.title = engineData[engine].alt;
    };

    updateEngineUI(currentEngine);

    engineDropdown.addEventListener('click', (e) => {
        e.stopPropagation();
        engineDropdown.classList.toggle('active');
    });

    document.addEventListener('click', () => {
        engineDropdown.classList.remove('active');
    });

    engineOptions.forEach(option => {
        const val = option.getAttribute('data-value');
        option.innerHTML = engineData[val].html;

        option.addEventListener('click', (e) => {
            const target = e.currentTarget;
            currentEngine = target.getAttribute('data-value');
            localStorage.setItem('searchEngine', currentEngine);
            updateEngineUI(currentEngine);
            searchInput.focus();
        });
    });

    const performSearch = (query) => {
        if (!query) query = searchInput.value.trim();

        if (query) {
            let url = '';

            if (currentEngine === 'google') {
                url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
            } else if (currentEngine === 'duckduckgo') {
                url = `https://duckduckgo.com/?q=${encodeURIComponent(query)}`;
            } else if (currentEngine === 'brave') {
                url = `https://search.brave.com/search?q=${encodeURIComponent(query)}`;
            }

            window.open(url, '_blank');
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
