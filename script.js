document.documentElement.classList.add('js');

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');

function closeMenu() {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
});

links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && links.classList.contains('open')) {
        closeMenu();
        menu.focus();
    }
});

const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');

filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));

    projects.forEach(card => {
        card.hidden = button.dataset.filter !== 'all' &&
                      card.dataset.category !== button.dataset.filter;
    });
}));

document.querySelector('#year').textContent = new Date().getFullYear();