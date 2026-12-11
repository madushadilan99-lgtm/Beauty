// ======================================
// BEAUTY SALON - JAVASCRIPT
// ======================================

// 1. Hamburger Menu
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');

        const isOpen = navMenu.classList.contains('open');
        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu after clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// 2. Hero Image Slideshow
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.slide-dot');

let currentSlide = 0;
let slideTimer;

function showSlide(index) {
    if (slides.length === 0) return;

    slides[currentSlide].classList.remove('active');

    if (dots.length > 0) {
        dots[currentSlide].classList.remove('active');
    }

    currentSlide = index;

    slides[currentSlide].classList.add('active');

    if (dots.length > 0) {
        dots[currentSlide].classList.add('active');
    }
}

function nextSlide() {
    if (slides.length === 0) return;

    const next = (currentSlide + 1) % slides.length;
    showSlide(next);
}

function startSlideshow() {
    if (slides.length > 1) {
        slideTimer = setInterval(nextSlide, 5000);
    }
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(slideTimer);
        showSlide(index);
        startSlideshow();
    });
});

startSlideshow();

// 3. Back To Top Button
const backToTop = document.querySelector('.back-to-top');

if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 4. Contact Form Validation
const contactForm = document.querySelector('#contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = document.querySelector('#name').value.trim();

        alert(
            'お問い合わせありがとうございます！\n\n' +
            name + ' 様\n' +
            'フォームの送信が完了しました。\n' +
            '※これはデモ送信です。実際の予約は登録されていません。'
        );

        contactForm.reset();
    });
}

