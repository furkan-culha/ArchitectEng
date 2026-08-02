import './style.css'

const navbar = document.querySelector('#navbar');
const contactForm = document.querySelector("form")
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        // Kaydırıldığında: Arka plan koyulaşır, padding azalır
        navbar.classList.add('bg-primary/95', 'backdrop-blur-md', 'py-4', 'shadow-xl');
        navbar.classList.remove('py-6');
    } else {
        // En üstteyken: Şeffaf ve geniş
        navbar.classList.remove('bg-primary/95', 'backdrop-blur-md', 'py-4', 'shadow-xl');
        navbar.classList.add('py-6');
    }
});
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const btn = contactForm.querySelector("button")
    const originalText = btn.innerText
    btn.innerText = "SENT SUCCESSFULLY!"
    btn.classList.replace("bg-primary", "bg-green-600")

    setTimeout(() => {
      btn.innerText = originalText
      btn.classList.replace("bg-green-600", "bg-primary")
      contactForm.reset()
    }, 3000)
  })
}
// 1. Menüyü Açma Fonksiyonu
if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full'); // Menüyü ekrana getir
    });
}

// 2. Menüyü Kapatma Fonksiyonu
const hideMenu = () => {
    mobileMenu.classList.add('translate-x-full'); // Menüyü sağa gizle
};

// Kapatma butonuna basınca kapat
if (closeMenu) {
    closeMenu.addEventListener('click', hideMenu);
}

// 3. LİNKE TIKLAYINCA KAPATMA VE GİTME
// Menü içindeki her bir linke tıklandığında menüyü kapatıyoruz
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hideMenu(); // Menüyü kapat
        // HTML'deki scroll-smooth özelliği sayesinde otomatik olarak section'a kayacaktır.
    });
});
