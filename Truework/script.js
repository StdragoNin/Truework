function makeFullScreen() {
    document.body.style.maxWidth = '100%';
    document.body.style.maxHeight = 'none';
    document.body.style.width = '100%';
    document.body.style.height = '100vh';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.querySelectorAll('.container').forEach(c => c.style.maxWidth = '100%');
}

makeFullScreen();

const routes = {
    'пройти тест': 'test.html',
    'тест': 'test.html',
    'найти': 'professions.html',
    'профессии': 'professions.html',
    'узнать': 'prizraki.html',
    'призраки': 'prizraki.html',
    'главная': 'index.html',
    'результат': 'result.html'
};

function openPageInFrame(url) {
    if (url === 'index.html') {
        window.location.href = 'index.html';
        return;
    }

    document.body.innerHTML = '';
    document.body.style.display = 'block';
    document.body.style.overflow = 'hidden';

    const frame = document.createElement('iframe');
    frame.src = url;
    frame.style.width = '100%';
    frame.style.height = '100vh';
    frame.style.border = 'none';
    frame.style.display = 'block';

    document.body.appendChild(frame);
}

document.querySelectorAll('.footer-nav a').forEach(link => {
    link.classList.remove('btn');
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const text = link.textContent.trim().toLowerCase();
        if (routes[text]) {
            openPageInFrame(routes[text]);
        }
    });
});

document.querySelectorAll('.feature-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', function(e) {
        e.preventDefault();
        const text = card.querySelector('.btn').textContent.trim().toLowerCase();
        if (routes[text]) {
            openPageInFrame(routes[text]);
        }
    });
});
