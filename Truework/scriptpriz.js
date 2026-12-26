document.body.style.maxWidth = '100%';
document.body.style.maxHeight = 'none';
document.body.style.width = '100%';
document.body.style.minHeight = '100vh';
document.body.style.height = '100vh';
document.body.style.margin = '0';

document.querySelectorAll('.container').forEach(c => {
    c.style.maxWidth = '100%';
});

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

document.querySelectorAll('.footer-nav a').forEach(link => {
    link.classList.remove('btn');
    link.style.width = 'auto';
    link.style.padding = '0';
    link.style.border = 'none';
    link.style.background = 'none';
    link.style.margin = '0';
    link.style.fontSize = '16px';

    const text = link.textContent.trim().toLowerCase();
    if (text === 'пройти тест') link.textContent = 'тест';
    if (text === 'результат') link.style.display = 'none';

    link.addEventListener('click', function(e) {
        e.preventDefault();
        const key = link.textContent.trim().toLowerCase();
        if (routes[key]) {
            window.location.href = routes[key];
        }
    });
});

document.querySelectorAll('.feature-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', function(e) {
        e.preventDefault();
        const btn = card.querySelector('.btn');
        const text = btn ? btn.textContent.trim().toLowerCase() : '';
        if (routes[text]) {
            window.location.href = routes[text];
        }
    });
});

const inputs = document.querySelectorAll('input[type="checkbox"], input[type="radio"]');
if (inputs.length > 0) {
    inputs.forEach(box => {
        box.addEventListener('change', function() {
            if (this.checked && this.name) {
                document.querySelectorAll(`input[name="${this.name}"]`).forEach(other => {
                    if (other !== box) other.checked = false;
                });
            }
        });
    });

    const submitBtn = document.querySelector('button, .res-btn, .submit-btn, form a, main a');
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            let a = 0, b = 0, c = 0;
            const checked = document.querySelectorAll('input:checked');

            if (checked.length < 5) {
                alert('Пожалуйста, ответь на все 5 вопросов!');
                return;
            }

            checked.forEach(item => {
                const labelText = item.parentElement.textContent.trim();
                if (labelText.startsWith('А')) a++;
                else if (labelText.startsWith('Б')) b++;
                else if (labelText.startsWith('В')) c++;
            });

            let win = 'A';
            if (b >= a && b >= c) win = 'B';
            if (c > a && c > b) win = 'C';

            localStorage.setItem('truework_res', win);
            window.location.href = 'result.html';
        });
    }
}

const dots = Array.from(document.querySelectorAll('*')).filter(el => el.children.length === 0 && el.textContent.trim() === '...');
if (dots.length >= 2) {
    const win = localStorage.getItem('truework_res') || 'A';
    const results = {
        'A': [
            'AI-инженер, Аналитик данных, Кибербезопасник. Ты готов долго сидеть за компьютером и решать сложные задачи.',
            'Турагент, Оператор колл-центра. Тебе не подойдет постоянное общение с недовольными клиентами.'
        ],
        'B': [
            'Инженер-робототехник, Специалист по цифровой этике. Тебе важны баланс, структура и системный анализ.',
            'Копирайтер, Оператор колл-центра. Монотонное общение по шаблону быстро вымотает.'
        ],
        'C': [
            'Специалист по клиентскому опыту (CX), Управленец проектами. Тебе нужна живая коммуникация и динамика.',
            'Программист, Тестировщик. Сидеть 12 часов за компьютером в рутине — не для тебя.'
        ]
    };

    dots[0].textContent = results[win][0];
    dots[1].textContent = results[win][1];
}
