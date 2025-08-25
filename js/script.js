// MENÚ HAMBURGUESA
const menuBtn = document.querySelectorAll('#menu-btn');
menuBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        const nav = btn.nextElementSibling;
        nav.classList.toggle('show');
    });
});
// DARK/LIGHT MODE
const themeBtn = document.querySelectorAll('#theme-toggle');
themeBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });
});
if(localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
// FORMULARIO
const form = document.getElementById('contact-form');
const feedback = document.getElementById('feedback');
if(form){
    form.addEventListener('input', e => {
        const field = e.target;
        if(field.type === 'email' && !/\S+@\S+\.\S+/.test(field.value)) field.style.borderColor = 'red';
        else field.style.borderColor = 'green';
    });
    form.addEventListener('submit', async e => {
        e.preventDefault();
        feedback.textContent = 'Enviando...';
        feedback.style.color = 'blue';
        await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: new FormData(form)
        });
        feedback.textContent = 'Formulario enviado!';
        feedback.style.color = 'green';
        form.reset();
    });
}