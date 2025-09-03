
document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });

        
        if (window.innerWidth <= 700) {
            menu.classList.remove('show');
        }
    });
});

const menuToggle = document.getElementById('menu-toggle');
const menu = document.querySelector('.menu');

menuToggle.addEventListener('click', () => {
    menu.classList.toggle('show');
});


document.getElementById('btn-contacto').addEventListener('click', () => {
    document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });

   
    if (window.innerWidth <= 700) {
        menu.classList.remove('show');
    }
});

document.getElementById('form-contacto').addEventListener('submit', e => {
    e.preventDefault();
    alert('Gracias por contactarnos, te responderemos pronto.');
    e.target.reset();

    if (window.innerWidth <= 700) {
        menu.classList.remove('show');
    }
});
