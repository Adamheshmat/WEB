document.querySelectorAll('a[href^="#"]').forEach(a => {
a.addEventListener('click', e => {
const id = a.getAttribute('href');
if (id.length > 1) {
e.preventDefault();
document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
});
});


document.getElementById('year').textContent = new Date().getFullYear();


const input = document.getElementById('filter');
const cards = [...document.querySelectorAll('#projectList .card')];
function apply() {
const q = input.value.trim().toLowerCase();
cards.forEach(c => {
const tags = (c.dataset.tags || '').toLowerCase();
c.style.display = q === '' || tags.includes(q) ? '' : 'none';
});
}
input.addEventListener('input', apply);