const form = document.getElementById('searchForm');
const input = document.getElementById('query');
const resultsDiv = document.getElementById('results');

function getImageUrl(image) {
    return (image && image.medium) ? image.medium : 'https://placeholder.co/210x295?text=Not%20Found';
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const query = input.value.trim();
    if (query === '') {
        resultsDiv.innerHTML = '<p>Please enter a series name</p>';
        return;
    }

    resultsDiv.innerHTML = '<p>Loading...</p>';

    const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log('Search result:', data);

        resultsDiv.innerHTML = '';

        if (data.length === 0) {
            resultsDiv.innerHTML = '<p>Nothing found. Try another name.</p>';
            return;
        }

        for (let item of data) {
            const show = item.show;

            const name = show.name || 'No title';
            const link = show.url || '#';
            const imageUrl = getImageUrl(show.image);
            const summary = show.summary || 'No description';

            const article = document.createElement('article');

            const h2 = document.createElement('h2');
            h2.textContent = name;

            const a = document.createElement('a');
            a.href = link;
            a.textContent = 'Details on TVmaze';
            a.target = '_blank';

            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = name;

            const divSummary = document.createElement('div');
            divSummary.className = 'summary-div';
            divSummary.innerHTML = summary;

            article.appendChild(h2);
            article.appendChild(a);
            article.appendChild(document.createElement('br'));
            article.appendChild(img);
            article.appendChild(divSummary);

            resultsDiv.appendChild(article);
        }

    } catch (error) {
        console.error('Error:', error);
        resultsDiv.innerHTML = '<p>Loading error. Check connection.</p>';
    }
});