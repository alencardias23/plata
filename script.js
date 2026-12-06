// Inicializar ícones Lucide
lucide.createIcons();

/* --------------------------------------------------------------------------
   0. CONFIGURAÇÃO DOS LINKS OFICIAIS (EDITE AQUI)
   -------------------------------------------------------------------------- */
const WHATSAPP_BANDA = '5519991253684'; // Ex: 55 + DDD + Número (somente números)
const INSTAGRAM_BANDA = 'https://www.instagram.com/laplatacbjr/?hl=pt'; // Link completo do Instagram

document.querySelectorAll('.js-whatsapp-booking').forEach(link => {
    const msg = encodeURIComponent('Olá, La Plata! Gostaria de falar sobre contratação / orçamento de show.');
    link.href = `https://wa.me/${WHATSAPP_BANDA}?text=${msg}`;
});

document.querySelectorAll('.js-instagram-link').forEach(link => {
    link.href = INSTAGRAM_BANDA;
});

/* --------------------------------------------------------------------------
   1. CARROSSEL EM TELA CHEIA (3 FOTOS OFICIAIS DA BANDA)
   -------------------------------------------------------------------------- */
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator-btn');
const slideCaptionEl = document.getElementById('slide-caption');
const slideNumEl = document.getElementById('slide-current-num');
let currentSlide = 0;
let slideInterval;
const slideDuration = 6000;

function goToSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
    });

    indicators.forEach((btn, i) => {
        if (i === currentSlide) {
            btn.classList.remove('w-4', 'bg-white/35');
            btn.classList.add('w-10', 'bg-blood-600');
        } else {
            btn.classList.remove('w-10', 'bg-blood-600');
            btn.classList.add('w-4', 'bg-white/35');
        }
    });

    const caption = slides[currentSlide].getAttribute('data-caption');
    if (slideCaptionEl && caption) slideCaptionEl.textContent = caption;
    if (slideNumEl) slideNumEl.textContent = String(currentSlide + 1).padStart(2, '0');
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startCarouselTimer() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, slideDuration);
}

document.getElementById('next-slide').addEventListener('click', () => {
    nextSlide();
    startCarouselTimer();
});

document.getElementById('prev-slide').addEventListener('click', () => {
    prevSlide();
    startCarouselTimer();
});

indicators.forEach(btn => {
    btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        goToSlide(idx);
        startCarouselTimer();
    });
});

// Suporte a Touch Swipe no celular
let touchStartX = 0;
const heroSection = document.getElementById('inicio');
heroSection.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

heroSection.addEventListener('touchend', e => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
        startCarouselTimer();
    }
}, { passive: true });

startCarouselTimer();

/* --------------------------------------------------------------------------
   2. NAVBAR GLASSMORPHISM & MENU MOBILE
   -------------------------------------------------------------------------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('bg-obsidian-950/85', 'backdrop-blur-xl', 'border-white/10', 'shadow-lg');
        navbar.classList.remove('border-white/0');
    } else {
        navbar.classList.remove('bg-obsidian-950/85', 'backdrop-blur-xl', 'border-white/10', 'shadow-lg');
        navbar.classList.add('border-white/0');
    }
});

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});
function closeMobileMenu() {
    mobileMenu.classList.add('hidden');
}

/* --------------------------------------------------------------------------
   3. EDIÇÃO RÁPIDA DE NOMES E BIOS DOS INTEGRANTES
   -------------------------------------------------------------------------- */
/*let isEditingMembers = false;
const editableFields = document.querySelectorAll('.editable-field');
const editBtnLabel = document.getElementById('edit-btn-label');

editableFields.forEach(field => {
    const key = 'laplata_' + field.getAttribute('data-member');
    const saved = localStorage.getItem(key);
    if (saved) field.textContent = saved;
});

function toggleEditMembers() {
    isEditingMembers = !isEditingMembers;
    editableFields.forEach(field => {
        field.setAttribute('contenteditable', isEditingMembers ? 'true' : 'false');
        if (isEditingMembers) {
            field.classList.add('ring-1', 'ring-blood-500/70', 'bg-white/5', 'rounded-lg', 'px-2', 'py-1');
        } else {
            field.classList.remove('ring-1', 'ring-blood-500/70', 'bg-white/5', 'rounded-lg', 'px-2', 'py-1');
            const key = 'laplata_' + field.getAttribute('data-member');
            localStorage.setItem(key, field.textContent.trim());
        }
    });

    if (isEditingMembers) {
        editBtnLabel.textContent = 'Salvar Alterações';
        showToast('Clique sobre qualquer nome ou história para editar.');
    } else {
        editBtnLabel.textContent = 'Editar Nomes / Bios';
        showToast('Nomes e histórias dos integrantes salvos!');
    }
}*/

/* --------------------------------------------------------------------------
   4. LIGHTBOX DA GALERIA DE FOTOS
   -------------------------------------------------------------------------- */
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightboxModal.classList.remove('hidden');
    lightboxModal.classList.add('flex');
}

function closeLightbox() {
    lightboxModal.classList.add('hidden');
    lightboxModal.classList.remove('flex');
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
});

/* --------------------------------------------------------------------------
   5. ANIMAÇÃO DE REVELAÇÃO AO ROLAR A PÁGINA
   -------------------------------------------------------------------------- */
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

/* --------------------------------------------------------------------------
   6. NOTIFICAÇÃO TOAST
   -------------------------------------------------------------------------- */
let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    toastMsg.textContent = msg;

    toast.classList.remove('translate-y-24', 'opacity-0');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-24', 'opacity-0');
    }, 4000);
}