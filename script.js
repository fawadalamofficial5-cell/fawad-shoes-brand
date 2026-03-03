document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('bx-menu', 'bx-x');
            } else {
                icon.classList.replace('bx-x', 'bx-menu');
            }
        });
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active Link Highlighting
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    });

    // Scroll Reveal Animation Initialization
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-bottom');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Modal Logic for Online Delivery
    const modal = document.getElementById('orderModal');
    if (modal) {
        const closeModalBtn = document.querySelector('.close-modal');
        const orderForm = document.getElementById('orderForm');

        // Open modal when clicking on cart buttons
        const cartBtns = document.querySelectorAll('.action-btn i.bx-cart-add, .nav-icons a i.bx-cart');

        cartBtns.forEach(icon => {
            const btn = icon.closest('.action-btn') || icon.closest('a');
            if (btn) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    modal.classList.add('show');
                });
            }
        });

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                modal.classList.remove('show');
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });

        if (orderForm) {
            orderForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const name = document.getElementById('customerName').value;
                const mobile = document.getElementById('customerMobile').value;
                const address = document.getElementById('customerAddress').value;
                const pieces = document.getElementById('productPieces').value;

                const message = `*New Online Delivery Order*\n\n*Name:* ${name}\n*Mobile Number:* ${mobile}\n*Address:* ${address}\n*Number of Pieces:* ${pieces}`;

                const whatsappNumber = "923149011634";
                const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

                window.open(whatsappUrl, '_blank');

                modal.classList.remove('show');
                orderForm.reset();
            });
        }
    }
});
