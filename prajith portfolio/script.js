// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Gallery Data - Replace with your own artwork
// Gallery Data - Updated with uploaded artwork
const galleryData = [
    {
        id: 1,
        title: 'Artwork 1',
        category: 'art',
        image: 'assets/images/art1.jpg',
        description: 'Original artwork.'
    },
    {
        id: 2,
        title: 'Artwork 2',
        category: 'art',
        image: 'assets/images/art2.jpg',
        description: 'Original artwork.'
    },
    {
        id: 3,
        title: 'Artwork 3',
        category: 'art',
        image: 'assets/images/art3.jpg',
        description: 'Original artwork.'
    },
    {
        id: 4,
        title: 'Artwork 4',
        category: 'art',
        image: 'assets/images/art4.jpg',
        description: 'Original artwork.'
    },
    {
        id: 5,
        title: 'Artwork 5',
        category: 'art',
        image: 'assets/images/art5.jpg',
        description: 'Original artwork.'
    },
    {
        id: 6,
        title: 'Artwork 6',
        category: 'art',
        image: 'assets/images/art6.jpg',
        description: 'Original artwork.'
    },
    {
        id: 7,
        title: 'Artwork 7',
        category: 'art',
        image: 'assets/images/art7.jpg',
        description: 'Original artwork.'
    },
    {
        id: 8,
        title: 'Artwork 8',
        category: 'art',
        image: 'assets/images/art8.jpg',
        description: 'Original artwork.'
    }
];

// Initialize when DOM is loaded
window.addEventListener('load', function () {
    // Set current year in footer
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Initialize navigation
    initNavigation();

    // Render gallery
    renderGallery();

    // Initialize animations after everything is loaded
    initAnimations();

    // Ensure ScrollTrigger calculates fresh positions
    ScrollTrigger.refresh();

    // Initialize IntersectionObserver fallback for education cards
    initEducationObserver();
});

function initEducationObserver() {
    const cards = document.querySelectorAll('.education-card');
    if (!cards || cards.length === 0) return;

    const supportsIntersection = 'IntersectionObserver' in window;
    if (!supportsIntersection) {
        cards.forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 80));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const index = Array.prototype.indexOf.call(cards, el);
                setTimeout(() => {
                    el.classList.add('in-view');
                }, index * 80);
                obs.unobserve(el);
            }
        });
    }, { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.15 });

    cards.forEach(c => observer.observe(c));
}

// Initialize contact form
initContactForm();


// Navigation Functions
function initNavigation() {
    const navigation = document.getElementById('navigation');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    const links = navLinks.querySelectorAll('a');

    // Sticky navigation on scroll
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navigation.classList.add('scrolled');
        } else {
            navigation.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', function () {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    links.forEach(link => {
        link.addEventListener('click', function () {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!navigation.contains(e.target)) {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// GSAP Animations
function initAnimations() {
    // Hero section animations
    gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.3
    });

    gsap.from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.6
    });

    gsap.from('.hero-cta', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.9
    });

    gsap.from('.scroll-indicator', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        delay: 1.2
    });

    // About section animations
    gsap.from('.about-header', {
        scrollTrigger: {
            trigger: '.about-header',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        immediateRender: false,
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.about-intro', {
        scrollTrigger: {
            trigger: '.about-intro',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        immediateRender: false,
        y: 80,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    // Education cards staggered animation
    // Animate each education card when it enters view (more reliable)
    console.log('Initializing education card animations');
    gsap.utils.toArray('.education-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
                id: `edu-${i}`
            },
            immediateRender: false,
            y: 80,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.08,
            ease: 'power3.out'
        });
    });
    // Debug: log all ScrollTrigger instances
    try {
        console.log('ScrollTrigger count =', ScrollTrigger.getAll().length);
        console.log('ScrollTriggers:', ScrollTrigger.getAll().map(st => ({ id: st.id, trigger: st.trigger ? (st.trigger.nodeName || st.trigger) : st.trigger })));
    } catch (e) {
        console.warn('Unable to enumerate ScrollTriggers', e);
    }

    // Gallery section animations
    gsap.from('.gallery-header', {
        scrollTrigger: {
            trigger: '.gallery-header',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        immediateRender: false,
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });



    // Contact section animations
    gsap.from('.contact-header', {
        scrollTrigger: {
            trigger: '.contact-header',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        immediateRender: false,
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.contact-content', {
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        immediateRender: false,
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
}

// Gallery Functions
// Gallery Functions
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';

    galleryData.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <div class="image-wrapper">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="overlay">
                    <svg class="zoom-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.35-4.35"></path>
                        <line x1="11" y1="8" x2="11" y2="14"></line>
                        <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                    <div class="item-info">
                        <h3>${item.title}</h3>
                    </div>
                </div>
            </div>
        `;

        galleryItem.addEventListener('click', () => openLightbox(item));
        galleryGrid.appendChild(galleryItem);

        // Animate gallery items
        gsap.from(galleryItem, {
            scrollTrigger: {
                trigger: galleryItem,
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            immediateRender: false,
            scale: 0.8,
            opacity: 0,
            duration: 0.6,
            delay: (index % 6) * 0.1,
            ease: 'back.out(1.2)'
        });
    });
}



// Lightbox Functions
// Lightbox Functions
function openLightbox(item) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCategory = document.getElementById('lightboxCategory');
    const lightboxDescription = document.getElementById('lightboxDescription');

    lightboxImage.src = item.image;
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.category;
    lightboxDescription.textContent = item.description;

    // Reset zoom state
    lightboxImage.classList.remove('zoomed');
    lightboxImage.style.transformOrigin = 'center center';
    lightboxImage.style.transform = 'scale(1)';

    // Zoom event listeners
    lightboxImage.onclick = function (e) {
        if (this.classList.contains('zoomed')) {
            this.classList.remove('zoomed');
            this.style.transform = 'scale(1)';
            this.style.cursor = 'zoom-in';
        } else {
            this.classList.add('zoomed');
            this.style.transform = 'scale(2.5)';
            this.style.cursor = 'zoom-out';

            // Initial pan to click position
            const rect = this.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width * 100;
            const y = (e.clientY - rect.top) / rect.height * 100;
            this.style.transformOrigin = `${x}% ${y}%`;
        }
    };

    lightboxImage.onmousemove = function (e) {
        if (this.classList.contains('zoomed')) {
            const rect = this.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width * 100;
            const y = (e.clientY - rect.top) / rect.height * 100;
            this.style.transformOrigin = `${x}% ${y}%`;
        }
    };

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close lightbox on clicking outside
document.getElementById('lightbox').addEventListener('click', function (e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// Close lightbox on escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// Contact Form
function initContactForm() {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Construct mailto link
        // Replace 'your-email@example.com' with your actual email address
        const yourEmail = 'prajith221206@gmail.com';
        // Open default email client
        const mailtoLink = `mailto:${yourEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

        const tempLink = document.createElement('a');
        tempLink.href = mailtoLink;
        tempLink.click();

        // window.location.href = mailtoLink; // Fallback

        // Optional: Reset form or show a message
        alert('Opening your email client to send the message...');
    });
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});
