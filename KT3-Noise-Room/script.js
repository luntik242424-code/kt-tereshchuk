// Калькулятор стоимости
const calculatorForm = document.querySelector('#calculator-form');
const hoursInput = document.querySelector('#hours');
const rateSelect = document.querySelector('#rate');
const total = document.querySelector('#total');
const calculatorMessage = document.querySelector('#calculator-message');

calculatorForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const hours = Number(hoursInput.value);
    const price = Number(rateSelect.value);

    if (hoursInput.value === '' || !Number.isInteger(hours) || hours < 1 || hours > 100) {
        total.textContent = '— ₽';
        calculatorMessage.textContent = 'Введи целое число часов от 1 до 100.';
        hoursInput.setAttribute('aria-invalid', 'true');
        hoursInput.focus();
        return;
    }

    hoursInput.removeAttribute('aria-invalid');
    total.textContent = (hours * price).toLocaleString('ru-RU') + ' ₽';
    calculatorMessage.textContent = hours + ' ч × ' + price.toLocaleString('ru-RU') + ' ₽ / час';
});

calculatorForm.addEventListener('input', function () {
    total.textContent = '— ₽';
    calculatorMessage.textContent = 'Нажми «Рассчитать», чтобы обновить стоимость.';
    hoursInput.removeAttribute('aria-invalid');
});

// Аккордеон FAQ
const questions = document.querySelectorAll('.faq-question');

questions.forEach(function (question) {
    question.addEventListener('click', function () {
        const wasOpen = question.getAttribute('aria-expanded') === 'true';

        questions.forEach(function (item) {
            item.setAttribute('aria-expanded', 'false');
            item.closest('.faq-item').classList.remove('open');
            document.querySelector('#' + item.getAttribute('aria-controls')).setAttribute('aria-hidden', 'true');
        });

        if (!wasOpen) {
            question.setAttribute('aria-expanded', 'true');
            question.closest('.faq-item').classList.add('open');
            document.querySelector('#' + question.getAttribute('aria-controls')).setAttribute('aria-hidden', 'false');
        }
    });
});

// Переключение слайдов
const slides = document.querySelectorAll('.slide');
const slideCaption = document.querySelector('#slide-caption');
const slideNames = ['Комната записи', 'Микшерный пульт', 'Микрофон и оборудование'];
let currentSlide = 0;

function showSlide() {
    slides.forEach(function (slide, index) {
        slide.hidden = index !== currentSlide;
    });
    slideCaption.textContent = '0' + (currentSlide + 1) + ' / 03 — ' + slideNames[currentSlide];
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

// Переворот карточек: наведение, касание и клавиатура
const cards = document.querySelectorAll('.service-card');

cards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
        if (window.matchMedia('(hover: hover)').matches) {
            card.classList.add('flipped');
            card.setAttribute('aria-pressed', 'true');
        }
    });
    card.addEventListener('mouseleave', function () {
        if (window.matchMedia('(hover: hover)').matches) {
            card.classList.remove('flipped');
            card.setAttribute('aria-pressed', 'false');
        }
    });
    card.addEventListener('click', function () {
        card.classList.toggle('flipped');
        card.setAttribute('aria-pressed', card.classList.contains('flipped'));
    });
    card.addEventListener('blur', function () {
        card.classList.remove('flipped');
        card.setAttribute('aria-pressed', 'false');
    });
});

// Открытие меню
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');
const menuLinks = document.querySelectorAll('#menu a');

function closeMenu() {
    menu.classList.remove('open');
    menuButton.classList.remove('active');
    menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('open');
    menuButton.classList.toggle('active', isOpen);
    menuButton.setAttribute('aria-expanded', isOpen);
});

menuLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        closeMenu();
    });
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

// Проверка демонстрационной формы
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const contactMessage = document.querySelector('#contact-message');

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    nameInput.removeAttribute('aria-invalid');
    emailInput.removeAttribute('aria-invalid');

    if (nameInput.value.trim().length < 2) {
        contactMessage.textContent = 'Укажи имя: не менее двух символов, кроме пробелов.';
        nameInput.setAttribute('aria-invalid', 'true');
        nameInput.focus();
        return;
    }

    if (emailInput.value.trim() === '' || !emailInput.validity.valid) {
        contactMessage.textContent = 'Укажи корректный email, например you@example.com.';
        emailInput.setAttribute('aria-invalid', 'true');
        emailInput.focus();
        return;
    }

    contactMessage.textContent = 'Всё заполнено верно! Это демо: данные не отправлены, бронь не создана.';
});

contactForm.addEventListener('input', function () {
    contactMessage.textContent = 'Данные останутся только на этой странице.';
    nameInput.removeAttribute('aria-invalid');
    emailInput.removeAttribute('aria-invalid');
});
