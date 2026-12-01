// Калькулятор стоимости
const calculator = document.querySelector('#calculator-form');
const hoursInput = document.querySelector('#hours');
const rate = document.querySelector('#rate');
const total = document.querySelector('#total');
const calculatorMessage = document.querySelector('#calculator-message');

calculator.addEventListener('submit', function (event) {
    event.preventDefault();
    const hours = Number(hoursInput.value);
    const price = Number(rate.value);

    if (hoursInput.value === '' || !Number.isInteger(hours) || hours < 1 || hours > 100) {
        total.textContent = 'не рассчитано';
        calculatorMessage.textContent = 'Введите целое число часов от 1 до 100.';
        hoursInput.setAttribute('aria-invalid', 'true');
        hoursInput.focus();
        return;
    }

    hoursInput.removeAttribute('aria-invalid');
    total.textContent = (hours * price).toLocaleString('ru-RU') + ' ₽';
    calculatorMessage.textContent = hours + ' ч по ' + price.toLocaleString('ru-RU') + ' ₽ за час.';
});

calculator.addEventListener('input', function () {
    total.textContent = 'не рассчитано';
    calculatorMessage.textContent = 'Нажмите «Рассчитать», чтобы обновить стоимость.';
    hoursInput.removeAttribute('aria-invalid');
});

// Частые вопросы
const questions = document.querySelectorAll('.faq-question');

questions.forEach(function (question) {
    question.addEventListener('click', function () {
        const wasOpen = question.getAttribute('aria-expanded') === 'true';

        questions.forEach(function (item) {
            item.setAttribute('aria-expanded', 'false');
            document.querySelector('#' + item.getAttribute('aria-controls')).hidden = true;
        });

        if (!wasOpen) {
            question.setAttribute('aria-expanded', 'true');
            document.querySelector('#' + question.getAttribute('aria-controls')).hidden = false;
        }
    });
});

// Переключение фотографий
const slides = document.querySelectorAll('.slide');
const caption = document.querySelector('#slide-caption');
let currentSlide = 0;

function showSlide() {
    slides.forEach(function (slide, index) {
        slide.hidden = index !== currentSlide;
    });
    caption.textContent = 'Фото ' + (currentSlide + 1) + ' из ' + slides.length + '. ' + slides[currentSlide].alt;
}

document.querySelector('#next').addEventListener('click', function () {
    currentSlide++;
    if (currentSlide === slides.length) {
        currentSlide = 0;
    }
    showSlide();
});

document.querySelector('#previous').addEventListener('click', function () {
    currentSlide--;
    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    showSlide();
});

// Переворот карточек по нажатию или с клавиатуры
const cards = document.querySelectorAll('.service-card');

cards.forEach(function (card) {
    card.addEventListener('click', function () {
        const flipped = card.classList.toggle('flipped');
        card.setAttribute('aria-pressed', flipped);
    });
    card.addEventListener('blur', function () {
        card.classList.remove('flipped');
        card.setAttribute('aria-pressed', 'false');
    });
});

// Раскрывающееся меню
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');

function closeMenu() {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('#menu a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
        closeMenu();
        menuButton.focus();
    }
});

document.addEventListener('click', function (event) {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
    }
});

// Демонстрационная форма
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const contactMessage = document.querySelector('#contact-message');

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    nameInput.removeAttribute('aria-invalid');
    emailInput.removeAttribute('aria-invalid');

    if (nameInput.value.trim().length < 2) {
        contactMessage.textContent = 'Введите имя: не менее двух символов, кроме пробелов.';
        nameInput.setAttribute('aria-invalid', 'true');
        nameInput.focus();
    } else if (emailInput.value.trim() === '' || !emailInput.validity.valid) {
        contactMessage.textContent = 'Введите корректный email, например you@example.com.';
        emailInput.setAttribute('aria-invalid', 'true');
        emailInput.focus();
    } else {
        contactMessage.textContent = 'Поля заполнены верно. Это демонстрационная форма: данные не отправлены.';
    }
});

contactForm.addEventListener('input', function () {
    contactMessage.textContent = 'Данные останутся только на этой странице.';
    nameInput.removeAttribute('aria-invalid');
    emailInput.removeAttribute('aria-invalid');
});
