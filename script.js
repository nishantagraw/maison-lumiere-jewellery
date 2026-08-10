/* ============================================
   MAISON LUMIÈRE — Premium Jewellery Website
   Interactive Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800);
    });
    // Fallback
    setTimeout(() => preloader.classList.add('hidden'), 2500);

    // --- Header scroll effect ---
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // --- Hamburger Menu ---
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // --- Filter Functionality ---
    const filterTabs = document.querySelectorAll('.filter-tab');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const categoryCards = document.querySelectorAll('.category-card');
    const productCards = document.querySelectorAll('.product-card');
    const productsGrid = document.getElementById('productsGrid');

    function filterProducts(category) {
        // Update active tab
        filterTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.filter === category);
        });

        // Filter products with animation
        productCards.forEach((card, index) => {
            const cardCategory = card.dataset.category;
            const shouldShow = category === 'all' || cardCategory === category;

            if (shouldShow) {
                card.classList.remove('hidden');
                card.classList.add('visible');
                card.style.display = '';
                card.style.transitionDelay = `${index * 0.05}s`;
                // Trigger reflow for animation
                requestAnimationFrame(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                });
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.classList.add('hidden');
                    card.classList.remove('visible');
                    card.style.display = 'none';
                }, 300);
            }
        });

        // Scroll to collection
        const collectionSection = document.getElementById('collection');
        if (collectionSection) {
            collectionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Filter tab clicks
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => filterProducts(tab.dataset.filter));
    });

    // Nav link filter clicks
    navLinks.forEach(link => {
        link.addEventListener('click', () => filterProducts(link.dataset.filter));
    });

    // Mobile link filter clicks
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => filterProducts(link.dataset.filter));
    });

    // Category card clicks
    categoryCards.forEach(card => {
        card.addEventListener('click', () => filterProducts(card.dataset.filter));
    });

    // --- Quick View Modal ---
    const modal = document.getElementById('quickViewModal');
    const modalClose = document.getElementById('modalClose');
    const modalImage = document.getElementById('modalImage');
    const modalCategory = document.getElementById('modalCategory');
    const modalName = document.getElementById('modalName');
    const modalDetail = document.getElementById('modalDetail');
    const modalPrice = document.getElementById('modalPrice');

    // Open modal on quick view button click
    document.querySelectorAll('.product-action[aria-label="Quick View"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.product-card');
            const img = card.querySelector('.product-image-wrap img');
            const category = card.querySelector('.product-category');
            const name = card.querySelector('.product-name');
            const detail = card.querySelector('.product-detail');
            const price = card.querySelector('.product-price');

            modalImage.src = img.src;
            modalImage.alt = img.alt;
            modalCategory.textContent = category.textContent;
            modalName.textContent = name.textContent;
            modalDetail.textContent = detail.textContent;
            modalPrice.textContent = price.textContent;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    document.querySelector('.modal-overlay').addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // --- Wishlist Toggle ---
    document.querySelectorAll('.product-action[aria-label="Add to Wishlist"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            btn.classList.toggle('wishlisted');
            if (btn.classList.contains('wishlisted')) {
                btn.style.background = 'var(--color-gold)';
                btn.style.color = '#fff';
                btn.querySelector('svg path').setAttribute('fill', 'currentColor');
            } else {
                btn.style.background = '';
                btn.style.color = '';
                btn.querySelector('svg path').setAttribute('fill', 'none');
            }
        });
    });

    // --- Add to Cart ---
    const cartCount = document.querySelector('.cart-count');
    let cartItems = 0;

    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            cartItems++;
            cartCount.textContent = cartItems;

            // Button animation
            btn.style.transform = 'scale(1.3)';
            btn.style.background = 'var(--color-gold)';
            btn.style.borderColor = 'var(--color-gold)';
            btn.style.color = '#fff';

            setTimeout(() => {
                btn.style.transform = '';
            }, 300);

            // Cart count bounce
            cartCount.style.transform = 'scale(1.4)';
            setTimeout(() => {
                cartCount.style.transform = '';
            }, 300);
        });
    });

    // Modal add to cart
    const modalAddBtn = document.querySelector('.modal-add-btn');
    if (modalAddBtn) {
        modalAddBtn.addEventListener('click', () => {
            cartItems++;
            cartCount.textContent = cartItems;
            cartCount.style.transform = 'scale(1.4)';
            setTimeout(() => cartCount.style.transform = '', 300);

            modalAddBtn.textContent = 'Added to Cart ✓';
            modalAddBtn.style.background = 'var(--color-gold)';
            modalAddBtn.style.borderColor = 'var(--color-gold)';

            setTimeout(() => {
                modalAddBtn.textContent = 'Add to Cart';
                modalAddBtn.style.background = '';
                modalAddBtn.style.borderColor = '';
            }, 2000);
        });
    }

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll(
        '.category-card, .product-card, .promise-item, .section-header, .lifestyle-text-side, .newsletter-inner'
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        revealObserver.observe(el);
    });

    // --- Newsletter Form ---
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('emailInput');
            const btn = newsletterForm.querySelector('button');
            
            btn.textContent = 'Subscribed ✓';
            btn.style.background = 'var(--color-gold)';
            btn.style.borderColor = 'var(--color-gold)';
            input.value = '';
            input.disabled = true;
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'Subscribe';
                btn.style.background = '';
                btn.style.borderColor = '';
                input.disabled = false;
                btn.disabled = false;
            }, 3000);
        });
    }

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});
